-- AlterTable: Add columns to asset_category
ALTER TABLE "public"."asset_category" 
    ADD COLUMN IF NOT EXISTS "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ADD COLUMN IF NOT EXISTS "created_by" TEXT;

-- Step 1: Add organization_id as NULLABLE first (safe for existing rows)
ALTER TABLE "public"."assets" ADD COLUMN IF NOT EXISTS "organization_id" TEXT;

-- Step 2: Add options back to quiz_questions
ALTER TABLE "public"."quiz_questions" ADD COLUMN IF NOT EXISTS "options" JSONB;

-- CreateTable: organizations
CREATE TABLE IF NOT EXISTS "public"."organizations" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "created_by" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,
    CONSTRAINT "organizations_pkey" PRIMARY KEY ("id")
);

-- Step 3: (Optional) If you want to enforce NOT NULL on organization_id:
-- First, update existing rows with a default organization
-- UPDATE "public"."assets" SET "organization_id" = '<some-org-id>' WHERE "organization_id" IS NULL;

-- Step 4: Then enforce NOT NULL (only if step above done)
-- ALTER TABLE "public"."assets" ALTER COLUMN "organization_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."assets"
    ADD CONSTRAINT "assets_organization_id_fkey"
    FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;
