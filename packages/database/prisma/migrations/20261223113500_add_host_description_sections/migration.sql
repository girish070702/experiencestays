-- Add extended listing description sections to host_applications
ALTER TABLE "host_applications"
  ADD COLUMN IF NOT EXISTS "property_details_text" TEXT,
  ADD COLUMN IF NOT EXISTS "guest_access_text" TEXT,
  ADD COLUMN IF NOT EXISTS "guest_interaction_text" TEXT,
  ADD COLUMN IF NOT EXISTS "other_details_text" TEXT;
