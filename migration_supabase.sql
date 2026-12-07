-- Crear tabla leads en Supabase
CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(15) NOT NULL,
  business VARCHAR(200) NOT NULL,
  source VARCHAR(50) DEFAULT 'web',
  user_agent VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Crear índice en email para búsquedas rápidas
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);

-- Crear índice en created_at para verificar duplicados por fecha
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

-- Habilitar RLS (Row Level Security)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Crear política para INSERT (anónimo puede insertar)
CREATE POLICY "Allow insert from anon" ON leads
  FOR INSERT
  WITH CHECK (true);

-- Crear política para SELECT (anónimo puede leer)
CREATE POLICY "Allow select from anon" ON leads
  FOR SELECT
  USING (true);

-- Tabla de auditoría para ver cambios
CREATE TABLE IF NOT EXISTS leads_audit (
  id BIGSERIAL PRIMARY KEY,
  lead_id BIGINT REFERENCES leads(id) ON DELETE CASCADE,
  action VARCHAR(10),
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
