-- Add extended location editor fields to host_applications
ALTER TABLE "host_applications"
  ADD COLUMN IF NOT EXISTS "public_address_parts" JSONB,
  ADD COLUMN IF NOT EXISTS "neighbourhood_description" TEXT,
  ADD COLUMN IF NOT EXISTS "getting_around_text" TEXT,
  ADD COLUMN IF NOT EXISTS "scenic_views" JSONB;
