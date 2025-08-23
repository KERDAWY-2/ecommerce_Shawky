-- This is an empty migration.

-- Your partial index (unchanged)
CREATE INDEX idx_product_today_offer ON "Product" (id) WHERE "isTodayOffer" = true;