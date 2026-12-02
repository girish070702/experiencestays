-- CreateEnum
CREATE TYPE "ProfileVisibility" AS ENUM ('ANYONE', 'TRAVEL_COMPANIONS', 'ONLY_HOSTS_CONNECTIONS');

-- CreateEnum
CREATE TYPE "AppealStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- DropForeignKey
ALTER TABLE "host_applications" DROP CONSTRAINT "host_applications_user_id_fkey";

-- DropIndex
DROP INDEX "host_applications_user_id_idx";

-- AlterTable
ALTER TABLE "host_applications" DROP COLUMN "bedroom_count",
DROP COLUMN "expected_price_paise",
DROP COLUMN "property_name",
DROP COLUMN "stay_type",
ADD COLUMN     "amenity_ids" JSONB,
ADD COLUMN     "applicant_email" VARCHAR(255) NOT NULL,
ADD COLUMN     "applicant_name" VARCHAR(150) NOT NULL,
ADD COLUMN     "applicant_phone" VARCHAR(30),
ADD COLUMN     "application_number" VARCHAR(50) NOT NULL,
ADD COLUMN     "base_price_paise" BIGINT NOT NULL DEFAULT 0,
ADD COLUMN     "bathrooms" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
ADD COLUMN     "bedrooms" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "beds" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "booking_type" VARCHAR(50) NOT NULL DEFAULT 'MANUAL_REVIEW',
ADD COLUMN     "category" VARCHAR(100) NOT NULL,
ADD COLUMN     "country" VARCHAR(100) NOT NULL DEFAULT 'India',
ADD COLUMN     "discounts" JSONB,
ADD COLUMN     "formatted_address" VARCHAR(500) NOT NULL,
ADD COLUMN     "guest_capacity" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "has_weekend_surcharge" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "highlights" JSONB,
ADD COLUMN     "is_business_entity" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "is_precise_location" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "longitude" DOUBLE PRECISION,
ADD COLUMN     "photos" JSONB NOT NULL,
ADD COLUMN     "place_type" VARCHAR(50) NOT NULL,
ADD COLUMN     "postal_code" VARCHAR(20),
ADD COLUMN     "property_description" TEXT,
ADD COLUMN     "property_title" VARCHAR(255) NOT NULL,
ADD COLUMN     "residential_address" JSONB,
ADD COLUMN     "safety_disclosures" JSONB,
ADD COLUMN     "weekend_surcharge_rate" INTEGER NOT NULL DEFAULT 6,
ALTER COLUMN "user_id" DROP NOT NULL;

-- CreateTable
CREATE TABLE "user_profiles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "visibility" "ProfileVisibility" NOT NULL DEFAULT 'ANYONE',
    "has_seen_onboarding" BOOLEAN NOT NULL DEFAULT false,
    "avatar_url" VARCHAR(500),
    "about_me" TEXT,
    "work" VARCHAR(50),
    "dream_destination" VARCHAR(100),
    "useless_skill" VARCHAR(100),
    "pets" VARCHAR(100),
    "birth_decade" VARCHAR(50),
    "school" VARCHAR(100),
    "time_spent_on" VARCHAR(100),
    "fav_song" VARCHAR(100),
    "fun_fact" VARCHAR(100),
    "biography_title" VARCHAR(100),
    "languages" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "obsessed_with" VARCHAR(100),
    "location" VARCHAR(100),
    "show_travel_stamps" BOOLEAN NOT NULL DEFAULT false,
    "travel_stamps" JSONB,
    "interests" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "user_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_appeals" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "statement" TEXT NOT NULL,
    "appeal_number" INTEGER NOT NULL DEFAULT 1,
    "status" "AppealStatus" NOT NULL DEFAULT 'PENDING',
    "review_notes" TEXT,
    "reviewed_at" TIMESTAMPTZ,
    "reviewed_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "user_appeals_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_profiles_user_id_key" ON "user_profiles"("user_id");

-- CreateIndex
CREATE INDEX "user_appeals_user_id_idx" ON "user_appeals"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "host_applications_application_number_key" ON "host_applications"("application_number");

-- CreateIndex
CREATE INDEX "host_applications_applicant_email_idx" ON "host_applications"("applicant_email");

-- CreateIndex
CREATE INDEX "host_applications_created_at_idx" ON "host_applications"("created_at");

-- AddForeignKey
ALTER TABLE "host_applications" ADD CONSTRAINT "host_applications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_profiles" ADD CONSTRAINT "user_profiles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_appeals" ADD CONSTRAINT "user_appeals_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

