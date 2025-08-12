-- Enable pg_trgm extension if not exists
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create trigram index on name for fuzzy search (if not exists)
CREATE INDEX IF NOT EXISTS idx_product_name_trgm ON "Product" USING GIN (name gin_trgm_ops);

-- Create standard B-tree index on slug for exact matches (if not exists, optional)
CREATE INDEX IF NOT EXISTS idx_product_slug ON "Product" (slug);
