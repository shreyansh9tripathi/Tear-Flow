CREATE TABLE IF NOT EXISTS clients (
  id BIGSERIAL PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  contact_person VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  shop_name VARCHAR(255) NOT NULL,
  owner_name VARCHAR(255) NOT NULL,
  whatsapp VARCHAR(50) NOT NULL,
  shop_address TEXT NOT NULL,
  id_proof VARCHAR(255) NOT NULL,
  public_contact VARCHAR(255) NOT NULL,
  digital_signature TEXT NOT NULL,
  consent_privacy BOOLEAN NOT NULL,
  consent_communication BOOLEAN NOT NULL,
  information_confirmed BOOLEAN NOT NULL,
  signed_at TIMESTAMP NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  verified_by VARCHAR(255),
  verified_on DATE,
  office_signature TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS clients_created_at_idx
  ON clients (created_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS clients_email_idx
  ON clients (LOWER(email));

CREATE TABLE IF NOT EXISTS client_documents (
  id BIGSERIAL PRIMARY KEY,
  client_id BIGINT NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  document_type VARCHAR(50) NOT NULL,
  storage_key VARCHAR(255) NOT NULL UNIQUE,
  original_filename VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS client_documents_client_id_idx
  ON client_documents (client_id);
