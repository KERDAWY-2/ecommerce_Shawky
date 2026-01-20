-- Add indexes to ProductAttribute table
ALTER TABLE ProductAttribute
ADD INDEX idx_attr_value (attributeId, value),
ADD INDEX idx_product (productId),
ADD INDEX idx_attr_numeric (attributeId, numericValue),

ALTER TABLE Product
ADD INDEX idx_subcat_id (subcategoryId);
