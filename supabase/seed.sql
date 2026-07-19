-- Seed data for fresh Supabase installation

INSERT INTO stores (id, owner_id, name, slug, currency, niche, theme_id, razorpay_account_id, kyc_status, status)
VALUES
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', '00000000-0000-0000-0000-000000000001', 'Glam Jewels IG', 'glam-jewels', 'INR', 'jewelry', 'jewelry', 'acc_glam_jewels_123', 'verified', 'active'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', '00000000-0000-0000-0000-000000000002', 'Pixel Art Vault', 'pixel-vault', 'USD', 'digital', 'digital', 'acc_pixel_vault_456', 'verified', 'active')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (id, store_id, type, title, description, price, stock, tags, images, featured)
VALUES
  ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a21', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'physical', '18k Emerald Royalty Choker', 'Handcrafted emerald choker necklace with 18k gold polish.', 4999.00, 12, ARRAY['necklace', 'emerald'], ARRAY['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80'], true),
  ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'physical', 'Solitaire Pearl Drop Earrings', 'Freshwater cultured pearl earrings designed for elegant evening wear.', 1899.00, 25, ARRAY['earrings', 'pearl'], ARRAY['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80'], true)
ON CONFLICT (id) DO NOTHING;
