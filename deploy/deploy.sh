#!/bin/bash
set -euo pipefail

# ============================================================
# SoulSync — One-click Deploy Script
# Ubuntu/Debian + systemd + Nginx
# Usage: bash deploy.sh
# ============================================================

APP_NAME="soulsync"
APP_DIR="/opt/${APP_NAME}"
REPO_URL="https://github.com/confusedstardust/ReflectFlow.git"
NODE_MAJOR="20"

SRC_DIR="${APP_DIR}/src"
ENV_FILE="${SRC_DIR}/.env.local"
SYSTEMD_SRC="${SRC_DIR}/deploy/${APP_NAME}.service"
SYSTEMD_DST="/etc/systemd/system/${APP_NAME}.service"
NGINX_SRC="${SRC_DIR}/deploy/${APP_NAME}.nginx"
NGINX_DST="/etc/nginx/sites-available/${APP_NAME}"
NGINX_LINK="/etc/nginx/sites-enabled/${APP_NAME}"
DEFAULT_NGINX_LINK="/etc/nginx/sites-enabled/default"

RED='\033[0;31m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
NC='\033[0m'

log()  { echo -e "${CYAN}[soulsync]${NC} $*"; }
ok()   { echo -e "${GREEN}[✓]${NC} $*"; }
err()  { echo -e "${RED}[✗]${NC} $*" >&2; exit 1; }

# ---- 1. System prerequisites ----
log "Checking system prerequisites..."

if [[ "$(id -u)" -ne 0 ]]; then
  err "This script must be run as root (sudo bash deploy.sh)"
fi

if ! command -v node &>/dev/null; then
  log "Installing Node.js ${NODE_MAJOR}..."
  curl -fsSL https://deb.nodesource.com/setup_${NODE_MAJOR}.x | bash -
  apt-get install -y nodejs
fi
ok "Node.js $(node -v)"

if ! command -v nginx &>/dev/null; then
  log "Installing Nginx..."
  apt-get update && apt-get install -y nginx
fi
ok "Nginx $(nginx -v 2>&1)"

# ---- 2. Clone or pull repo ----
log "Syncing repository..."
if [[ -d "${SRC_DIR}/.git" ]]; then
  cd "${SRC_DIR}"
  git pull origin master
else
  mkdir -p "${APP_DIR}"
  git clone "${REPO_URL}" "${SRC_DIR}"
fi
ok "Repository up to date"

# ---- 3. Environment file ----
log "Setting up environment..."
cd "${SRC_DIR}"

if [[ ! -f "${ENV_FILE}" ]]; then
  echo ""
  echo "  First-time setup: please enter your environment variables."
  echo "  Press Enter to keep the default value (shown in brackets)."
  echo ""

  read -r -p "  DEEPSEEK_API_KEY:                       " DEEPSEEK_API_KEY
  read -r -p "  MYSQL_HOST          [localhost]:        " MYSQL_HOST
  read -r -p "  MYSQL_PORT          [3306]:             " MYSQL_PORT
  read -r -p "  MYSQL_USER          [root]:             " MYSQL_USER
  read -r -s -p "  MYSQL_PASSWORD:                        " MYSQL_PASSWORD
  echo ""
  read -r -p "  MYSQL_DATABASE      [soulsync]:          " MYSQL_DATABASE
  echo ""
  echo "  Site URL — the full address users visit, e.g.:"
  echo "    https://1.2.3.4/soulsync  (with subpath)"
  echo "    http://1.2.3.4:3000       (root path)"
  read -r -p "  SITE_URL:                               " SITE_URL

  MYSQL_HOST="${MYSQL_HOST:-localhost}"
  MYSQL_PORT="${MYSQL_PORT:-3306}"
  MYSQL_USER="${MYSQL_USER:-root}"
  MYSQL_DATABASE="${MYSQL_DATABASE:-soulsync}"

  # Parse SITE_URL to extract host + optional path prefix
  # e.g. https://1.2.3.4/soulsync → HOST=1.2.3.4, BASE_PATH=/soulsync
  if [[ -z "${SITE_URL}" ]]; then
    SITE_URL="http://localhost:3000"
  fi
  HOST_PORT="$(echo "${SITE_URL}" | sed -E 's|^[a-z]+://||' | sed 's|/.*||')"
  RAW_PATH="$(echo "${SITE_URL}" | sed -E 's|^[a-z]+://[^/]+||')"
  RAW_PATH="${RAW_PATH%%/}"
  if [[ -n "${RAW_PATH}" ]]; then
    BASE_PATH="${RAW_PATH}"
  else
    BASE_PATH=""
  fi

  cat > "${ENV_FILE}" <<ENVEOF
# SoulSync — Environment
DEEPSEEK_API_KEY=${DEEPSEEK_API_KEY}
MYSQL_HOST=${MYSQL_HOST}
MYSQL_PORT=${MYSQL_PORT}
MYSQL_USER=${MYSQL_USER}
MYSQL_PASSWORD=${MYSQL_PASSWORD}
MYSQL_DATABASE=${MYSQL_DATABASE}
NEXT_PUBLIC_SITE_URL=${SITE_URL}
NEXT_PUBLIC_BASE_PATH=${BASE_PATH}
ENVEOF
  ok ".env.local created"
else
  ok ".env.local exists"
fi

# ---- 4. Install dependencies & build ----
log "Installing dependencies..."
npm ci --omit=dev 2>/dev/null || npm install --production

log "Building application..."
npm run build
ok "Build complete"

# ---- 5. Database migrations ----
log "Running database migrations..."
source_env() {
  set -a; source "${ENV_FILE}"; set +a
}
source_env

mysql -u"${MYSQL_USER}" -p"${MYSQL_PASSWORD}" -h"${MYSQL_HOST}" -P"${MYSQL_PORT}" \
  < mysql/schema.sql 2>/dev/null && ok "Schema applied" || log "Schema already exists (this is fine)"

mysql -u"${MYSQL_USER}" -p"${MYSQL_PASSWORD}" -h"${MYSQL_HOST}" -P"${MYSQL_PORT}" \
  < mysql/migrations/00002_auth.sql 2>/dev/null && ok "Auth migration applied" || log "Auth migration already applied (this is fine)"

# ---- 6. systemd service ----
log "Setting up systemd service..."

cat > "${SYSTEMD_SRC}" <<UNITFILE
[Unit]
Description=SoulSync — AI-assisted Self-reflection Platform
After=network.target mysql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=${SRC_DIR}
ExecStart=$(which node) ${SRC_DIR}/node_modules/.bin/next start -p 3000
Restart=always
RestartSec=3
EnvironmentFile=${ENV_FILE}
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
UNITFILE

cp "${SYSTEMD_SRC}" "${SYSTEMD_DST}"
systemctl daemon-reload
systemctl enable "${APP_NAME}"
systemctl restart "${APP_NAME}"
ok "systemd service started"

# ---- 7. Nginx ----
log "Setting up Nginx..."

if [[ -n "${BASE_PATH}" ]]; then
  # Subpath deployment — e.g. /soulsync
  NGINX_LOCATION="location ${BASE_PATH}/"
  NGINX_PROXY_PASS="http://127.0.0.1:3000${BASE_PATH}/"
  NGINX_STATIC_LOCATION="location ${BASE_PATH}/_next/static"
  NGINX_STATIC_PROXY="http://127.0.0.1:3000${BASE_PATH}/_next/static"
  cat > "${NGINX_SRC}" <<NGINXCONF
server {
    listen 80;
    server_name ${HOST_PORT};

    client_max_body_size 10m;

    # Redirect /soulsync → /soulsync/
    location = ${BASE_PATH} {
        return 301 ${BASE_PATH}/;
    }

    ${NGINX_LOCATION} {
        proxy_pass ${NGINX_PROXY_PASS};
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 120s;
    }

    ${NGINX_STATIC_LOCATION} {
        proxy_pass ${NGINX_STATIC_PROXY};
        proxy_cache_valid 200 7d;
        add_header Cache-Control "public, max-age=604800, immutable";
    }
}
NGINXCONF
else
  # Root-path deployment
  cat > "${NGINX_SRC}" <<NGINXCONF
server {
    listen 80;
    server_name ${HOST_PORT};

    client_max_body_size 10m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 120s;
    }

    location /_next/static {
        proxy_pass http://127.0.0.1:3000;
        proxy_cache_valid 200 7d;
        add_header Cache-Control "public, max-age=604800, immutable";
    }
}
NGINXCONF
fi

# Remove default site if present
rm -f "${DEFAULT_NGINX_LINK}"

ln -sf "${NGINX_SRC}" "${NGINX_LINK}" 2>/dev/null || true
cp "${NGINX_SRC}" "${NGINX_DST}"

nginx -t && systemctl reload nginx
ok "Nginx configured"

# ---- Done ----
echo ""
echo "  =========================================="
echo "    SoulSync deploy complete!"
echo "    ${SITE_URL}"
echo "  =========================================="
echo ""
echo "  Useful commands:"
echo "    systemctl status ${APP_NAME}     # check service status"
echo "    journalctl -u ${APP_NAME} -f     # tail logs"
echo "    systemctl restart ${APP_NAME}    # restart app"
echo "    bash ${SRC_DIR}/deploy/deploy.sh # redeploy"
echo ""
