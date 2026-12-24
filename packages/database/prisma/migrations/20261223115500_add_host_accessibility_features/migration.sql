-- Add accessibility_features JSON column to host_applications
ALTER TABLE "host_applications"
  ADD COLUMN IF NOT EXISTS "accessibility_features" JSONB;
