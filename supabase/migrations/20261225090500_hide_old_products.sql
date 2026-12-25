-- Takes the 12 first products (no price, generic photo) off the Shop page.
--
-- They are hidden, not deleted: show them again in Admin › Produits.
-- Safe to run more than once.

update public.content_items
set visible = false
where collection = 'products'
  and id in (
    'revitalize-hair-serum',
    'braid-sheen-edge-kit',
    'gentleman-beard-ritual',
    'botanical-body-scrub-serum',
    'color-lock-gloss-care',
    'cuticle-velvet-nail-care',
    'makeup-foundations',
    'makeup-eyeshadow-palettes',
    'makeup-dior-backstage',
    'makeup-setting-powders',
    'makeup-mascara-lips',
    'makeup-lashes-brushes'
  );
