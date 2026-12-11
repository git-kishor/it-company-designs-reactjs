-- 001_create_contact_submissions.sql
-- Stores submissions from both website contact forms:
--   quote -> project quote request (company, service interest, project brief)
--   call  -> discovery call booking (preferred slot)

CREATE TABLE IF NOT EXISTS contact_submissions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  type ENUM('quote', 'call') NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  company VARCHAR(160) NULL,
  service_interest VARCHAR(120) NULL,
  project_brief TEXT NULL,
  call_slot VARCHAR(80) NULL,
  status ENUM('new', 'contacted', 'qualified', 'archived') NOT NULL DEFAULT 'new',
  source VARCHAR(40) NOT NULL DEFAULT 'website',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_contact_submissions_type_created (type, created_at),
  KEY idx_contact_submissions_status (status),
  KEY idx_contact_submissions_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
