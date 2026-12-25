-- Add cancellation policy columns to host_applications
ALTER TABLE "host_applications"
  ADD COLUMN IF NOT EXISTS "short_term_cancellation_policy" VARCHAR(30) NOT NULL DEFAULT 'MODERATE',
  ADD COLUMN IF NOT EXISTS "long_term_cancellation_policy" VARCHAR(30) NOT NULL DEFAULT 'FIRM_LONG_TERM',
  ADD COLUMN IF NOT EXISTS "non_refundable_option" BOOLEAN NOT NULL DEFAULT false;
