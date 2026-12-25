-- CreateEnum
CREATE TYPE "HelpCategory" AS ENUM ('GUEST', 'HOME_HOST', 'EXPERIENCE_HOST', 'SERVICE_HOST', 'TRAVEL_ADMIN');

-- CreateEnum
CREATE TYPE "QueryStatus" AS ENUM ('UNREAD', 'READ', 'RESOLVED', 'ARCHIVED');

-- AlterTable
ALTER TABLE "host_applications" ADD COLUMN     "auto_block_reason" TEXT,
ADD COLUMN     "auto_blocked_at" TIMESTAMPTZ,
ADD COLUMN     "has_bedroom_lock" BOOLEAN DEFAULT false,
ADD COLUMN     "moderation_tier" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "photo_tour" JSONB,
ADD COLUMN     "pre_block_status" "ApplicationStatus",
ADD COLUMN     "seo_keywords" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "sleeping_arrangements" JSONB,
ADD COLUMN     "sub_admin_id" UUID,
ADD COLUMN     "sub_admin_reason" TEXT,
ADD COLUMN     "sub_admin_reviewed_at" TIMESTAMPTZ,
ADD COLUMN     "sub_admin_status" VARCHAR(40),
ADD COLUMN     "submitted_ip" VARCHAR(64),
ADD COLUMN     "system_checked_at" TIMESTAMPTZ,
ADD COLUMN     "system_status" VARCHAR(40),
ADD COLUMN     "tier2_approved_at" TIMESTAMPTZ,
ADD COLUMN     "tier2_approved_by" UUID,
ADD COLUMN     "tier3_approved_at" TIMESTAMPTZ,
ADD COLUMN     "tier3_approved_by" UUID;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "admin_permissions" JSONB,
ADD COLUMN     "is_identity_verified" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "help_articles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "title" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "category" "HelpCategory" NOT NULL DEFAULT 'GUEST',
    "cover_image" VARCHAR(500) NOT NULL,
    "excerpt" VARCHAR(500) NOT NULL,
    "content" TEXT NOT NULL,
    "reading_time" INTEGER NOT NULL DEFAULT 3,
    "is_published" BOOLEAN NOT NULL DEFAULT true,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "views_count" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "help_articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "help_queries" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "reference_number" VARCHAR(50) NOT NULL,
    "user_id" UUID,
    "name" VARCHAR(150) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "phone" VARCHAR(50),
    "category" "HelpCategory" NOT NULL DEFAULT 'GUEST',
    "subject" VARCHAR(255) NOT NULL,
    "message" TEXT NOT NULL,
    "status" "QueryStatus" NOT NULL DEFAULT 'UNREAD',
    "internal_notes" TEXT,
    "resolved_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "help_queries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "listing_image_fingerprints" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "application_id" UUID NOT NULL,
    "user_id" UUID,
    "image_url" TEXT NOT NULL,
    "sha256_hash" VARCHAR(64) NOT NULL,
    "perceptual_hash" VARCHAR(64) NOT NULL,
    "is_ai_generated" BOOLEAN NOT NULL DEFAULT false,
    "is_broken" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "listing_image_fingerprints_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "host_fraud_strikes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "strike_count" INTEGER NOT NULL DEFAULT 0,
    "last_warning_type" VARCHAR(50),
    "is_banned" BOOLEAN NOT NULL DEFAULT false,
    "banned_at" TIMESTAMPTZ,
    "ban_reason" TEXT,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "host_fraud_strikes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "listing_moderation_logs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "application_id" UUID NOT NULL,
    "user_id" UUID,
    "client_ip" VARCHAR(64),
    "tier" INTEGER NOT NULL DEFAULT 1,
    "action" VARCHAR(60) NOT NULL,
    "reason" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "listing_moderation_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "blocked_ips" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "ip_address" VARCHAR(64) NOT NULL,
    "reason" TEXT NOT NULL,
    "is_permanent" BOOLEAN NOT NULL DEFAULT false,
    "expires_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "blocked_ips_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_notifications" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "type" VARCHAR(50) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "subtitle" VARCHAR(500) NOT NULL,
    "href" VARCHAR(255) NOT NULL,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "admin_notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_verifications" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "doc_type" VARCHAR(60) NOT NULL,
    "aadhaar_number" VARCHAR(20),
    "legal_first_name" VARCHAR(100),
    "legal_last_name" VARCHAR(100),
    "preferred_name" VARCHAR(100),
    "date_of_birth" VARCHAR(30),
    "front_image" TEXT,
    "back_image" TEXT,
    "status" VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    "rejection_reason" TEXT,
    "reviewed_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "user_verifications_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "help_articles_slug_key" ON "help_articles"("slug");

-- CreateIndex
CREATE INDEX "help_articles_category_is_published_idx" ON "help_articles"("category", "is_published");

-- CreateIndex
CREATE INDEX "help_articles_slug_idx" ON "help_articles"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "help_queries_reference_number_key" ON "help_queries"("reference_number");

-- CreateIndex
CREATE INDEX "help_queries_status_idx" ON "help_queries"("status");

-- CreateIndex
CREATE INDEX "help_queries_category_idx" ON "help_queries"("category");

-- CreateIndex
CREATE INDEX "help_queries_created_at_idx" ON "help_queries"("created_at");

-- CreateIndex
CREATE INDEX "listing_image_fingerprints_sha256_hash_idx" ON "listing_image_fingerprints"("sha256_hash");

-- CreateIndex
CREATE INDEX "listing_image_fingerprints_perceptual_hash_idx" ON "listing_image_fingerprints"("perceptual_hash");

-- CreateIndex
CREATE INDEX "listing_image_fingerprints_application_id_idx" ON "listing_image_fingerprints"("application_id");

-- CreateIndex
CREATE UNIQUE INDEX "host_fraud_strikes_user_id_key" ON "host_fraud_strikes"("user_id");

-- CreateIndex
CREATE INDEX "listing_moderation_logs_client_ip_created_at_idx" ON "listing_moderation_logs"("client_ip", "created_at");

-- CreateIndex
CREATE INDEX "listing_moderation_logs_application_id_idx" ON "listing_moderation_logs"("application_id");

-- CreateIndex
CREATE UNIQUE INDEX "blocked_ips_ip_address_key" ON "blocked_ips"("ip_address");

-- CreateIndex
CREATE INDEX "blocked_ips_ip_address_idx" ON "blocked_ips"("ip_address");

-- CreateIndex
CREATE INDEX "admin_notifications_is_read_created_at_idx" ON "admin_notifications"("is_read", "created_at" DESC);

-- CreateIndex
CREATE INDEX "user_verifications_user_id_status_idx" ON "user_verifications"("user_id", "status");

-- CreateIndex
CREATE INDEX "user_verifications_status_created_at_idx" ON "user_verifications"("status", "created_at" DESC);

-- AddForeignKey
ALTER TABLE "help_queries" ADD CONSTRAINT "help_queries_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_verifications" ADD CONSTRAINT "user_verifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

