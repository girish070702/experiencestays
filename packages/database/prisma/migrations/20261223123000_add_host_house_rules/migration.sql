-- Add house_rules JSON column to host_applications
ALTER TABLE "host_applications"
  ADD COLUMN IF NOT EXISTS "house_rules" JSONB;
