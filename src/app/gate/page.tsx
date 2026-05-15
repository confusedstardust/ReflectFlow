"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { LangToggle } from "@/components/shared/lang-toggle";
import { useT } from "@/lib/i18n/LanguageProvider";
import { apiPath } from "@/lib/utils";

type Tab = "login" | "register" | "guest";

export default function GatePage() {
  const [tab, setTab] = useState<Tab>("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { t } = useT();
  const usernameRef = useRef<HTMLInputElement>(null);

  function switchTab(newTab: Tab) {
    setTab(newTab);
    setError("");
    setUsername("");
    setPassword("");
    setConfirm("");
    setTimeout(() => usernameRef.current?.focus(), 50);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!username || !password) return;
    setLoading(true);
    setError("");

    const res = await fetch(apiPath("/api/auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (res.ok) {
      router.push("/workspace");
    } else if (res.status === 401) {
      setError(t("gate.loginError"));
    } else {
      setError(t("gate.registerError"));
    }
    setLoading(false);
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError(t("gate.passwordTooShort"));
      return;
    }
    if (password !== confirm) {
      setError(t("gate.passwordsNoMatch"));
      return;
    }
    setLoading(true);

    const res = await fetch(apiPath("/api/auth/register"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (res.ok) {
      router.push("/workspace");
    } else if (res.status === 409) {
      setError(t("gate.usernameTaken"));
    } else {
      setError(t("gate.registerError"));
    }
    setLoading(false);
  }

  async function handleGuest() {
    setLoading(true);
    setError("");

    const res = await fetch(apiPath("/api/auth/guest"), { method: "POST" });
    if (res.ok) {
      router.push("/workspace");
    } else {
      setError(t("gate.registerError"));
    }
    setLoading(false);
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "login", label: t("gate.loginTab") },
    { key: "register", label: t("gate.registerTab") },
    { key: "guest", label: t("gate.guestTab") },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-calm-bg px-4">
      <div className="absolute top-4 right-4 z-10">
        <LangToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-sm"
      >
        <h1 className="text-2xl font-semibold tracking-tight text-calm-text text-center mb-6">
          {t("gate.title")}
        </h1>

        {/* Tab switcher */}
        <div className="flex border-b border-calm-border mb-6">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => switchTab(t.key)}
              className={`flex-1 pb-2.5 text-sm font-medium transition-colors border-b-2 -mb-[1px] ${
                tab === t.key
                  ? "border-calm-accent text-calm-accent"
                  : "border-transparent text-calm-muted hover:text-calm-text"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Guest mode */}
        {tab === "guest" && (
          <div className="space-y-4">
            <p className="text-sm text-calm-muted text-center leading-relaxed">
              {t("gate.guestDesc")}
            </p>
            <button
              onClick={handleGuest}
              disabled={loading}
              className="w-full py-3 rounded-lg bg-calm-accent text-white font-medium text-sm hover:bg-calm-accent/90 disabled:opacity-50 transition-all"
            >
              {loading ? t("gate.checking") : t("gate.guestButton")}
            </button>
          </div>
        )}

        {/* Login / Register forms */}
        <AnimatePresence mode="wait">
          {(tab === "login" || tab === "register") && (
            <motion.form
              key={tab}
              initial={{ opacity: 0, x: tab === "login" ? -10 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: tab === "login" ? 10 : -10 }}
              transition={{ duration: 0.2 }}
              onSubmit={tab === "login" ? handleLogin : handleRegister}
              className="space-y-4"
            >
              <input
                ref={usernameRef}
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t("gate.username")}
                className="w-full px-4 py-3 rounded-lg border border-calm-border bg-calm-surface text-calm-text placeholder:text-calm-muted/60 focus:outline-none focus:ring-2 focus:ring-calm-accent/30 focus:border-calm-accent/50 transition-all text-sm"
                autoFocus
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("gate.password")}
                className="w-full px-4 py-3 rounded-lg border border-calm-border bg-calm-surface text-calm-text placeholder:text-calm-muted/60 focus:outline-none focus:ring-2 focus:ring-calm-accent/30 focus:border-calm-accent/50 transition-all text-sm"
              />
              {tab === "register" && (
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder={t("gate.confirmPassword")}
                  className="w-full px-4 py-3 rounded-lg border border-calm-border bg-calm-surface text-calm-text placeholder:text-calm-muted/60 focus:outline-none focus:ring-2 focus:ring-calm-accent/30 focus:border-calm-accent/50 transition-all text-sm"
                />
              )}
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-red-500"
                >
                  {error}
                </motion.p>
              )}
              <button
                type="submit"
                disabled={loading || !username || !password}
                className="w-full py-3 rounded-lg bg-calm-accent text-white font-medium text-sm hover:bg-calm-accent/90 disabled:opacity-50 transition-all"
              >
                {loading
                  ? t("gate.checking")
                  : tab === "login"
                  ? t("gate.loginButton")
                  : t("gate.registerButton")}
              </button>

              {/* Switch tab link */}
              <p className="text-center text-xs text-calm-muted">
                <button
                  type="button"
                  onClick={() =>
                    switchTab(tab === "login" ? "register" : "login")
                  }
                  className="hover:text-calm-accent transition-colors"
                >
                  {tab === "login"
                    ? t("gate.switchToRegister")
                    : t("gate.switchToLogin")}
                </button>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
