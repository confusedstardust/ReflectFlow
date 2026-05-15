-- ReflectFlow — Auth migration
-- Run: mysql -u root -p < mysql/migrations/00002_auth.sql

USE reflectflow;

CREATE TABLE users (
  id            CHAR(36) PRIMARY KEY,
  username      VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('user', 'guest') NOT NULL DEFAULT 'user',
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE reflections      ADD COLUMN user_id CHAR(36) NOT NULL DEFAULT '';
ALTER TABLE ai_insights      ADD COLUMN user_id CHAR(36) NOT NULL DEFAULT '';
ALTER TABLE interpretations  ADD COLUMN user_id CHAR(36) NOT NULL DEFAULT '';
ALTER TABLE tracked_themes   ADD COLUMN user_id CHAR(36) NOT NULL DEFAULT '';
ALTER TABLE emotional_states ADD COLUMN user_id CHAR(36) NOT NULL DEFAULT '';

ALTER TABLE reflections      ADD INDEX idx_reflections_user (user_id);
ALTER TABLE ai_insights      ADD INDEX idx_ai_insights_user (user_id);
ALTER TABLE tracked_themes   ADD INDEX idx_tracked_themes_user (user_id);
ALTER TABLE emotional_states ADD INDEX idx_emotional_states_user (user_id);
