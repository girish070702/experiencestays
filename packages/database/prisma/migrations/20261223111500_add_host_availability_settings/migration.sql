-- Add host availability settings to host_applications
ALTER TABLE "host_applications"
  ADD COLUMN IF NOT EXISTS "min_nights" INTEGER NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS "max_nights" INTEGER NOT NULL DEFAULT 365,
  ADD COLUMN IF NOT EXISTS "allow_longer_stays" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "advance_notice" VARCHAR(20) NOT NULL DEFAULT 'SAME_DAY',
  ADD COLUMN IF NOT EXISTS "allow_same_day_requests" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "same_day_cutoff_time" VARCHAR(20) NOT NULL DEFAULT '12:00 am',
  ADD COLUMN IF NOT EXISTS "custom_min_nights_by_day" JSONB;
