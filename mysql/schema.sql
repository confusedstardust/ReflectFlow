-- ReflectFlow — MySQL Schema (MySQL 5.7 compatible)
-- Run: mysql -u root -p < mysql/schema.sql

CREATE DATABASE IF NOT EXISTS reflectflow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE reflectflow;

-- ============================================================
-- TABLE 1: reflections
-- ============================================================
CREATE TABLE reflections (
  id          CHAR(36) PRIMARY KEY,
  content     TEXT NOT NULL,
  entry_date  DATE NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_entry_date (entry_date DESC)
) ENGINE=InnoDB;

-- ============================================================
-- TABLE 2: ai_insights
-- ============================================================
CREATE TABLE ai_insights (
  id              CHAR(36) PRIMARY KEY,
  reflection_id   CHAR(36) NOT NULL UNIQUE,
  patterns        JSON NOT NULL,
  themes          JSON NOT NULL,
  emotional_vocab JSON NOT NULL,
  prompts         JSON NOT NULL,
  summary         TEXT,
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reflection_id) REFERENCES reflections(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- TABLE 3: interpretations
-- ============================================================
CREATE TABLE interpretations (
  id              CHAR(36) PRIMARY KEY,
  reflection_id   CHAR(36) NOT NULL UNIQUE,
  content         TEXT NOT NULL,
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (reflection_id) REFERENCES reflections(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- TABLE 4: tracked_themes
-- ============================================================
CREATE TABLE tracked_themes (
  id               CHAR(36) PRIMARY KEY,
  name             VARCHAR(255) NOT NULL UNIQUE,
  category         VARCHAR(255),
  first_seen       DATE NOT NULL,
  last_seen        DATE NOT NULL,
  occurrence_count INT NOT NULL DEFAULT 1,
  related_themes   JSON,
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_occurrence (occurrence_count DESC)
) ENGINE=InnoDB;

-- ============================================================
-- TABLE 5: emotional_states
-- ============================================================
CREATE TABLE emotional_states (
  id              CHAR(36) PRIMARY KEY,
  reflection_id   CHAR(36) NOT NULL,
  primary_emotion VARCHAR(255) NOT NULL,
  intensity       INT,
  valence         VARCHAR(20),
  entry_date      DATE NOT NULL,
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reflection_id) REFERENCES reflections(id) ON DELETE CASCADE,
  INDEX idx_es_entry_date (entry_date),
  INDEX idx_es_reflection (reflection_id)
) ENGINE=InnoDB;
