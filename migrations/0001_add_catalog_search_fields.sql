ALTER TABLE "outfits"
  ADD COLUMN IF NOT EXISTS "occasions" text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS "vibe_tags" text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS "color_palette" text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "fabric" text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "designer_house" text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "daily_rate" integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "security_deposit" integer NOT NULL DEFAULT 0;

UPDATE "outfits"
SET "daily_rate" = "pricePerDay"
WHERE "daily_rate" = 0;
