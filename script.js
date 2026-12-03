/* =========================================================
   Maggie Maggie Fashion & Beauty Store — 2026 collection
   Frontend catalogue, search, filters, product views and cart.
   No payments are processed and no orders are saved.
   ========================================================= */

'use strict';

/* ---------- Helpers ---------- */
const img = (name) => `images/products/${name}.jpg`;
const photoFallback = "this.onerror=null;this.src='images/placeholder.svg';";

/* ---------- Sample product catalogue (91 items) ---------- */
const products = [
  /* ---------------- Fashion ---------------- */
  { id: 'fa01', group: 'fashion', category: 'african-print', name: 'Aso Rock Print Midi Dress',
    description: 'A beautifully tailored African print midi with a flattering waist and rich evening colours.',
    price: 26500, oldPrice: 31000, badge: 'New 2026', badgeClass: 'new', image: img('african-print-midi-dress') },
  { id: 'fa02', group: 'fashion', category: 'african-print', name: 'Zaria Print Maxi Dress',
    description: 'A graceful floor-length print dress that moves beautifully from daytime events to dinner.',
    price: 32000, badge: 'Bestseller', badgeClass: 'bestseller', image: img('african-print-maxi-dress') },
  { id: 'fa03', group: 'fashion', category: 'african-print', name: 'Sunset Print Wrap Dress',
    description: 'Warm sunset tones and a soft wrap shape make this an easy favourite for any occasion.',
    price: 24500, badge: '', badgeClass: '', image: img('african-print-sunset-dress') },
  { id: 'fa04', group: 'fashion', category: 'african-print', name: 'Afro Luxe Party Dress',
    description: 'A bold printed statement dress with a modern silhouette, made for celebrations.',
    price: 29500, badge: 'New 2026', badgeClass: 'new', image: img('afro-print-party-dress') },

  { id: 'fa05', group: 'fashion', category: 'ankara', name: 'Adaeze Ankara Gown',
    description: 'A show-stopping Ankara gown with a clean neckline and elegant floor-sweeping finish.',
    price: 38500, badge: 'Limited', badgeClass: 'limited', image: img('ankara-statement-gown') },
  { id: 'fa06', group: 'fashion', category: 'ankara', name: 'Ngozi Ankara & Gold Set',
    description: 'Vibrant Ankara styling paired with gold jewellery for a confident, celebratory look.',
    price: 34500, oldPrice: 39000, badge: 'Sale', badgeClass: 'sale', image: img('ankara-dress-gold-jewellery') },
  { id: 'fa07', group: 'fashion', category: 'ankara', name: 'Royal Ankara Midi Dress',
    description: 'A flattering midi in a rich Ankara print, finished with a softly structured bodice.',
    price: 27500, badge: '', badgeClass: '', image: img('royal-ankara-gown') },
  { id: 'fa08', group: 'fashion', category: 'ankara', name: 'Colour Story Ankara Dress',
    description: 'Bright, joyful colour in a comfortable Ankara dress you can dress up or down.',
    price: 25500, badge: '', badgeClass: '', image: img('colorful-ankara-dress') },

  { id: 'fa09', group: 'fashion', category: 'modern', name: 'Modern Heritage Set',
    description: 'Traditional details meet a modern cut in this elegant heritage-inspired outfit.',
    price: 31500, badge: 'New 2026', badgeClass: 'new', image: img('modern-african-outfit') },
  { id: 'fa10', group: 'fashion', category: 'modern', name: 'Juba Blue Traditional Look',
    description: 'A refined blue traditional dress with a statement headwrap, perfect for special days.',
    price: 33500, badge: '', badgeClass: '', image: img('royal-blue-african-outfit') },

  { id: 'fa11', group: 'fashion', category: 'evening', name: 'Metallic Hour Evening Gown',
    description: 'A shimmering metallic gown with a dramatic beaded bodice for nights you want to remember.',
    price: 46000, badge: 'New 2026', badgeClass: 'new', image: img('sequin-evening-gown') },
  { id: 'fa12', group: 'fashion', category: 'evening', name: 'Sparkle Night Party Dress',
    description: 'A glamorous party dress with subtle shimmer and a flattering, confident shape.',
    price: 39500, badge: '', badgeClass: '', image: img('sparkle-party-dress') },
  { id: 'fa13', group: 'fashion', category: 'evening', name: 'Midnight Elegance Gown',
    description: 'A black off-the-shoulder gown with puff sleeves and a graceful, feminine drape.',
    price: 42000, badge: 'Bestseller', badgeClass: 'bestseller', image: img('black-evening-gown') },
  { id: 'fa14', group: 'fashion', category: 'evening', name: 'Satin Column Evening Dress',
    description: 'A sleek satin-look column dress that feels effortless, polished and modern.',
    price: 37500, oldPrice: 43000, badge: 'Sale', badgeClass: 'sale', image: img('satin-evening-dress') },

  { id: 'fa15', group: 'fashion', category: 'wedding', name: 'Garden Wedding Guest Gown',
    description: 'A black lace-sleeved gown with a headwrap finish — elegant and ready for the ceremony.',
    price: 28500, badge: '', badgeClass: '', image: img('wedding-guest-dress') },
  { id: 'fa16', group: 'fashion', category: 'wedding', name: 'Pink Wedding Guest Dress',
    description: 'A bright pink long-sleeve dress with a white headwrap for joyful celebrations.',
    price: 30500, badge: 'New 2026', badgeClass: 'new', image: img('wedding-guest-pink-dress') },

  { id: 'fa17', group: 'fashion', category: 'casual', name: 'City Weekend Dress',
    description: 'Easy, polished and comfortable — the dress you reach for on a Juba weekend.',
    price: 18500, badge: '', badgeClass: '', image: img('casual-summer-dress') },
  { id: 'fa18', group: 'fashion', category: 'casual', name: 'Chic Black Casual Dress',
    description: 'A modern black casual dress that works beautifully with trainers or sandals.',
    price: 21500, badge: '', badgeClass: '', image: img('city-chic-casual-dress') },
  { id: 'fa19', group: 'fashion', category: 'casual', name: 'Breezy Everyday Dress',
    description: 'Light, comfortable and easy to style for warm days and busy plans.',
    price: 19500, oldPrice: 23000, badge: 'Sale', badgeClass: 'sale', image: img('breezy-casual-dress') },

  { id: 'fa20', group: 'fashion', category: 'sets', name: 'Print Story Two-Piece Set',
    description: 'A matching printed set with a relaxed, fashion-forward fit you can mix and match.',
    price: 32500, badge: 'New 2026', badgeClass: 'new', image: img('printed-two-piece-set') },
  { id: 'fa21', group: 'fashion', category: 'sets', name: 'Monochrome Power Set',
    description: 'Clean monochrome tailoring for a confident look that works day or night.',
    price: 29500, badge: '', badgeClass: '', image: img('monochrome-two-piece-set') },
  { id: 'fa22', group: 'fashion', category: 'sets', name: 'Patterned Co-ord Set',
    description: 'A statement co-ord with a modern print and an effortlessly put-together finish.',
    price: 27500, badge: '', badgeClass: '', image: img('patterned-coord-set') },

  { id: 'fa23', group: 'fashion', category: 'tops', name: 'Pleated White Blouse',
    description: 'A crisp pleated blouse that pairs easily with skirts, trousers and layered jewellery.',
    price: 24500, badge: '', badgeClass: '', image: img('satin-skirt-blouse') },
  { id: 'fa24', group: 'fashion', category: 'tops', name: 'Crisp White Shirt',
    description: 'A clean white collared shirt for workdays, weekends and everything in between.',
    price: 22500, badge: '', badgeClass: '', image: img('smart-casual-blouse') },

  { id: 'fa25', group: 'fashion', category: 'jumpsuits', name: 'Midnight Halter Jumpsuit',
    description: 'A sleek halterneck jumpsuit with a fluid leg — made for evenings in the city.',
    price: 34500, badge: 'New 2026', badgeClass: 'new', image: img('black-tailored-jumpsuit') },
  { id: 'fa26', group: 'fashion', category: 'jumpsuits', name: 'Studio Statement Jumpsuit',
    description: 'A sleek studio-ready jumpsuit with a modern neckline and confident silhouette.',
    price: 31500, badge: '', badgeClass: '', image: img('studio-jumpsuit') },
  { id: 'fa27', group: 'fashion', category: 'jumpsuits', name: 'Denim Utility Jumpsuit',
    description: 'Relaxed denim styling with a utility feel — easy, cool and made for the weekend.',
    price: 28500, badge: '', badgeClass: '', image: img('denim-jumpsuit') },
  { id: 'fa28', group: 'fashion', category: 'jumpsuits', name: 'Studio Confidence Jumpsuit',
    description: 'A sleek black jumpsuit with a confident, full-length line — studio polish for evenings out.',
    price: 33500, badge: '', badgeClass: '', image: img('black-jumpsuit') },

  { id: 'fa29', group: 'fashion', category: 'shoes', name: 'Chain Detail Block Heels',
    description: 'Glamorous block heels with a gold-tone chain detail and a comfortable walkable heel.',
    price: 23000, badge: '', badgeClass: '', image: img('chain-detail-heels') },
  { id: 'fa30', group: 'fashion', category: 'shoes', name: 'Classic Black Stilettos',
    description: 'Sleek pointed-toe stilettos that lift every evening and occasion look.',
    price: 26500, badge: 'New 2026', badgeClass: 'new', image: img('elegant-heel-sandals') },
  { id: 'fa31', group: 'fashion', category: 'shoes', name: 'Woven Flat Sandals',
    description: 'Easy woven sandals with a comfortable sole for warm Juba days.',
    price: 17500, badge: '', badgeClass: '', image: img('woven-flat-sandals') },

  /* ---------------- Handbags & purses ---------------- */
  { id: 'hb01', group: 'handbags', category: 'luxury', name: 'Milano Leather Handbag',
    description: 'A structured luxury handbag with a timeless shape and beautiful leather finish.',
    price: 48000, badge: 'Bestseller', badgeClass: 'bestseller', image: img('luxury-leather-handbag') },
  { id: 'hb02', group: 'handbags', category: 'luxury', name: 'Croc-Effect Luxe Bag',
    description: 'A sophisticated croc-effect bag that instantly elevates any outfit.',
    price: 42000, oldPrice: 48000, badge: 'Sale', badgeClass: 'sale', image: img('croc-leather-shoulder-bag') },
  { id: 'hb03', group: 'handbags', category: 'shoulder', name: 'Soft Leather Shoulder Bag',
    description: 'A soft, roomy shoulder bag with an easy everyday feel and elegant detailing.',
    price: 36500, badge: '', badgeClass: '', image: img('leather-shoulder-bag') },
  { id: 'hb04', group: 'handbags', category: 'crossbody', name: 'Mustard Crossbody Bag',
    description: 'A cheerful crossbody bag with just enough room for your daily essentials.',
    price: 24500, badge: '', badgeClass: '', image: img('mustard-crossbody-bag') },
  { id: 'hb05', group: 'handbags', category: 'tote', name: 'Classic Leather Tote',
    description: 'A clean leather tote with generous space for work, shopping and travel days.',
    price: 39500, badge: '', badgeClass: '', image: img('classic-leather-tote') },
  { id: 'hb06', group: 'handbags', category: 'tote', name: 'Everyday Market Tote',
    description: 'A relaxed everyday tote that carries everything you need with style.',
    price: 27500, badge: '', badgeClass: '', image: img('everyday-leather-tote') },
  { id: 'hb07', group: 'handbags', category: 'mini', name: 'Tangerine Mini Bag',
    description: 'A bright mini bag with a modern shape — small, playful and full of personality.',
    price: 19500, badge: 'New 2026', badgeClass: 'new', image: img('orange-mini-bag') },
  { id: 'hb08', group: 'handbags', category: 'evening', name: 'Pearl Beaded Clutch',
    description: 'An intricately beaded evening clutch that adds a beautiful finishing touch.',
    price: 28500, badge: '', badgeClass: '', image: img('beaded-evening-clutch') },
  { id: 'hb09', group: 'handbags', category: 'evening', name: 'Gold Statement Clutch',
    description: 'A glamorous gold clutch for weddings, parties and unforgettable evenings.',
    price: 26500, badge: 'Limited', badgeClass: 'limited', image: img('gold-party-clutch') },
  { id: 'hb10', group: 'handbags', category: 'african', name: 'African Embroidery Handbag',
    description: 'A distinctive handbag with African-inspired embroidery and artisan character.',
    price: 32500, badge: 'New 2026', badgeClass: 'new', image: img('african-embroidered-bag') },
  { id: 'hb11', group: 'handbags', category: 'wallets', name: 'Leather Purse & Card Holder',
    description: 'A neat leather purse with space for cards, cash and everyday essentials.',
    price: 15500, badge: '', badgeClass: '', image: img('leather-purse-wallet') },
  { id: 'hb12', group: 'handbags', category: 'shoulder', name: 'Quilted Chain Handbag',
    description: 'A quilted shoulder bag with a gold chain strap and an elegant evening-ready finish.',
    price: 34500, badge: '', badgeClass: '', image: img('quilted-chain-handbag') },

  /* ---------------- Accessories ---------------- */
  { id: 'ac01', group: 'accessories', category: 'jewellery', name: 'Gold Square Drop Earrings',
    description: 'Gold-tone square drop earrings with a clean, heritage-inspired finish.',
    price: 12500, badge: '', badgeClass: '', image: img('gold-jhumka-earrings') },
  { id: 'ac02', group: 'accessories', category: 'jewellery', name: 'Gold Spiral Hoops',
    description: 'Sculpted spiral hoops that catch the light and dress up any everyday look.',
    price: 9500, badge: 'Bestseller', badgeClass: 'bestseller', image: img('gold-hoop-earrings') },
  { id: 'ac03', group: 'accessories', category: 'jewellery', name: 'Heritage Beaded Necklace',
    description: 'A statement beaded necklace inspired by African craft and celebration.',
    price: 18500, badge: 'New 2026', badgeClass: 'new', image: img('beaded-necklace-set') },
  { id: 'ac04', group: 'accessories', category: 'jewellery', name: 'Gold Bangle Trio',
    description: 'A set of three gold-tone bangles designed to be stacked and styled your way.',
    price: 15500, badge: '', badgeClass: '', image: img('gold-bangle-set') },
  { id: 'ac05', group: 'accessories', category: 'jewellery', name: 'Gold Cuff & Bangle Stack',
    description: 'A layered mix of cuffs and bangles for a polished wrist stack.',
    price: 13500, badge: '', badgeClass: '', image: img('bracelet-stack') },
  { id: 'ac06', group: 'accessories', category: 'watches', name: 'Classic Gold Watch',
    description: 'An elegant gold-tone watch with a clean face and a timeless everyday finish.',
    price: 24500, badge: '', badgeClass: '', image: img('classic-gold-watch') },
  { id: 'ac07', group: 'accessories', category: 'watches', name: 'Watch Gift Trio',
    description: 'Three elegant watches in one gift-ready set, for mixing with every outfit.',
    price: 22500, oldPrice: 26000, badge: 'Sale', badgeClass: 'sale', image: img('minimalist-watch') },
  { id: 'ac08', group: 'accessories', category: 'sunglasses', name: 'City Sunglasses Duo',
    description: 'Two statement frames for switching up your sun-ready style.',
    price: 14500, badge: '', badgeClass: '', image: img('oversized-sunglasses') },
  { id: 'ac09', group: 'accessories', category: 'sunglasses', name: 'Cat-Eye Sun Frames',
    description: 'Flattering cat-eye sunglasses with a chic shape and a modern finish.',
    price: 13500, badge: '', badgeClass: '', image: img('cat-eye-sunglasses') },
  { id: 'ac10', group: 'accessories', category: 'belts', name: 'Leather Belt Set (3)',
    description: 'Three versatile leather belts to define the waist and finish your outfit beautifully.',
    price: 16500, badge: '', badgeClass: '', image: img('leather-belt-set') },
  { id: 'ac11', group: 'accessories', category: 'hair', name: 'Satin Headwrap',
    description: 'A smooth satin headwrap that protects your hair and adds an elegant finishing touch.',
    price: 8500, badge: '', badgeClass: '', image: img('satin-headwrap') },
  { id: 'ac12', group: 'accessories', category: 'hair', name: 'Printed Headwrap',
    description: 'A vibrant printed headwrap for a joyful, expressive look that is easy to style.',
    price: 7500, badge: '', badgeClass: '', image: img('printed-headwrap') },
  { id: 'ac13', group: 'accessories', category: 'scarves', name: 'Silk Pattern Scarf',
    description: 'A lightweight patterned scarf that works as a neck scarf, hair tie or bag accent.',
    price: 11500, badge: '', badgeClass: '', image: img('silk-scarf') },
  { id: 'ac14', group: 'accessories', category: 'hats', name: 'Wide-Brim Sun Hat',
    description: 'A stylish wide-brim hat for sunny days, holidays and outdoor celebrations.',
    price: 14500, badge: '', badgeClass: '', image: img('wide-brim-sun-hat') },
  { id: 'ac15', group: 'accessories', category: 'hats', name: 'Straw Summer Hat',
    description: 'A relaxed straw hat that pairs perfectly with summer dresses and beach days.',
    price: 12500, badge: '', badgeClass: '', image: img('straw-sun-hat') },
  { id: 'ac16', group: 'accessories', category: 'hair', name: 'Bridal Hair Accessory Set',
    description: 'A delicate hair accessory set for brides, weddings and special celebrations.',
    price: 9500, badge: '', badgeClass: '', image: img('hair-updo-accessories') },
  { id: 'ac17', group: 'accessories', category: 'jewellery', name: 'Heritage Gold Earrings',
    description: 'Traditional-inspired gold earrings that add warmth and culture to any outfit.',
    price: 14500, badge: '', badgeClass: '', image: img('heritage-gold-earrings') },
  { id: 'ac18', group: 'accessories', category: 'jewellery', name: 'Pearl & Gem Drop Earrings',
    description: 'A statement pearl earring with gold detailing for elegant evenings and celebrations.',
    price: 16500, badge: '', badgeClass: '', image: img('pearl-gem-drop-earrings') },
  { id: 'ac19', group: 'accessories', category: 'jewellery', name: 'Gold Earring Gift Set',
    description: 'A curated box of assorted gold-tone earrings — an easy gift or a full ear stack.',
    price: 19500, badge: 'New 2026', badgeClass: 'new', image: img('gold-earring-gift-set') },
  { id: 'ac20', group: 'accessories', category: 'jewellery', name: 'Diamond Stud Earrings',
    description: 'Classic solitaire-style studs that catch the light and go with everything.',
    price: 12500, badge: '', badgeClass: '', image: img('diamond-stud-earrings') },
  { id: 'ac21', group: 'accessories', category: 'jewellery', name: 'Layered Gold Necklace Set',
    description: 'A ready-layered set of fine gold chains for an effortless, polished neckline.',
    price: 18500, badge: 'New 2026', badgeClass: 'new', image: img('layered-gold-necklace-set') },
  { id: 'ac22', group: 'accessories', category: 'jewellery', name: 'Pearl Pendant Necklace',
    description: 'A single pearl pendant on a fine chain — soft, timeless and beautifully simple.',
    price: 15500, badge: '', badgeClass: '', image: img('pearl-pendant-necklace') },
  { id: 'ac23', group: 'accessories', category: 'jewellery', name: 'Fine Gold Chain Necklace',
    description: 'A delicate everyday chain that layers beautifully with bolder pieces.',
    price: 12500, badge: '', badgeClass: '', image: img('fine-gold-chain-necklace') },
  { id: 'ac24', group: 'accessories', category: 'watches', name: 'Gold Bracelet Watch',
    description: 'A jewellery-style gold watch with a slim bracelet strap for day-to-night wear.',
    price: 28500, badge: 'New 2026', badgeClass: 'new', image: img('gold-bracelet-watch') },
  { id: 'ac25', group: 'accessories', category: 'watches', name: 'Rose Gold Minimal Watch',
    description: 'A clean rose-gold watch with a soft blush strap and a modern minimal face.',
    price: 24500, badge: '', badgeClass: '', image: img('rose-gold-watch') },
  { id: 'ac26', group: 'accessories', category: 'watches', name: 'Gold Chronograph Watch',
    description: 'A statement gold chronograph with a rich dial for a confident, luxurious finish.',
    price: 32000, badge: '', badgeClass: '', image: img('gold-chronograph-watch') },
  { id: 'ac27', group: 'accessories', category: 'jewellery', name: 'Gold Cuff Bracelet',
    description: 'A sculpted gold cuff that sits neatly on its own or beside your watch.',
    price: 13500, badge: '', badgeClass: '', image: img('gold-cuff-bracelet') },
  { id: 'ac28', group: 'accessories', category: 'jewellery', name: 'Pearl Bracelet Set',
    description: 'A set of pearl and gold bracelets, boxed and ready to gift or layer.',
    price: 16500, badge: '', badgeClass: '', image: img('pearl-bracelet-set') },
  { id: 'ac29', group: 'accessories', category: 'jewellery', name: 'Diamond Tennis Bracelet',
    description: 'A sparkling tennis bracelet that brings instant glamour to evening looks.',
    price: 22500, badge: '', badgeClass: '', image: img('diamond-tennis-bracelet') },

  /* ---------------- Skincare ---------------- */
  { id: 'sk01', group: 'skincare', category: 'cleansers', name: 'Gentle Foaming Cleanser',
    description: 'A soft foaming cleanser that lifts away daily buildup without drying the skin.',
    price: 12500, badge: '', badgeClass: '', image: img('foaming-face-cleanser') },
  { id: 'sk02', group: 'skincare', category: 'cleansers', name: 'Hydrating Cream Cleanser',
    description: 'A creamy, comfortable cleanser that leaves skin feeling clean, soft and calm.',
    price: 13500, badge: '', badgeClass: '', image: img('hydrating-cleanser') },
  { id: 'sk03', group: 'skincare', category: 'moisturisers', name: 'Daily Glow Moisturiser',
    description: 'A light everyday moisturiser that helps keep skin soft, smooth and glowing.',
    price: 16500, badge: '', badgeClass: '', image: img('daily-glow-moisturiser') },
  { id: 'sk04', group: 'skincare', category: 'moisturisers', name: 'Hyaluronic Face Cream',
    description: 'A hydrating face cream that helps plump and refresh thirsty skin.',
    price: 18500, badge: 'New 2026', badgeClass: 'new', image: img('hyaluronic-face-cream') },
  { id: 'sk05', group: 'skincare', category: 'sunscreen', name: 'SPF 50 Daily Sunscreen',
    description: 'Broad-spectrum daily sun protection with a light, comfortable finish.',
    price: 15500, badge: 'Bestseller', badgeClass: 'bestseller', image: img('spf50-sunscreen') },
  { id: 'sk06', group: 'skincare', category: 'sunscreen', name: 'Everyday Glow Sunscreen',
    description: 'An easy everyday sunscreen that protects while helping skin look radiant.',
    price: 14500, badge: '', badgeClass: '', image: img('everyday-sunscreen') },
  { id: 'sk07', group: 'skincare', category: 'serums', name: 'Vitamin C Glow Serum',
    description: 'A brightening serum that helps your complexion look fresh and even.',
    price: 19500, badge: '', badgeClass: '', image: img('vitamin-c-serum') },
  { id: 'sk08', group: 'skincare', category: 'serums', name: 'Luxury Hydrating Serum',
    description: 'A silky hydrating serum that layers beautifully under moisturiser.',
    price: 22500, oldPrice: 26000, badge: 'Sale', badgeClass: 'sale', image: img('luxury-hydrating-serum') },
  { id: 'sk09', group: 'skincare', category: 'body', name: 'Shea Body Lotion',
    description: 'A rich shea-enriched lotion for soft, comfortable and beautifully cared-for skin.',
    price: 11500, badge: '', badgeClass: '', image: img('shea-body-lotion') },
  { id: 'sk10', group: 'skincare', category: 'body', name: 'Nourishing Body Oil',
    description: 'A nourishing body oil that adds a healthy glow and a little everyday luxury.',
    price: 12500, badge: '', badgeClass: '', image: img('nourishing-body-oil') },
  { id: 'sk11', group: 'skincare', category: 'masks', name: 'Clay Detox Face Mask',
    description: 'A clay mask that helps draw out buildup for a clearer, fresher-looking complexion.',
    price: 13500, badge: '', badgeClass: '', image: img('clay-face-mask') },
  { id: 'sk12', group: 'skincare', category: 'masks', name: 'Sheet Mask Set (5)',
    description: 'Five relaxing sheet masks for an easy at-home self-care moment.',
    price: 9500, badge: '', badgeClass: '', image: img('sheet-mask-set') },
  { id: 'sk13', group: 'skincare', category: 'lip', name: 'Tinted Lip Balm',
    description: 'A moisturising tinted balm that keeps lips comfortable with a soft wash of colour.',
    price: 6500, badge: '', badgeClass: '', image: img('tinted-lip-balm') },
  { id: 'sk14', group: 'skincare', category: 'sets', name: 'Glow Skincare Gift Set',
    description: 'A beautifully presented skincare set for gifting — or for treating yourself.',
    price: 32500, badge: 'New 2026', badgeClass: 'new', image: img('skincare-gift-set') },
  { id: 'sk15', group: 'skincare', category: 'tools', name: 'Jade Roller & Gua Sha Set',
    description: 'A calming jade roller and gua sha set for a gentle, refreshing facial massage.',
    price: 10500, badge: '', badgeClass: '', image: img('jade-roller-gua-sha') },

  /* ---------------- Makeup ---------------- */
  { id: 'mk01', group: 'makeup', category: 'foundation', name: 'Matte Finish Foundation',
    description: 'Buildable matte coverage that helps even out the complexion without feeling heavy.',
    price: 17500, badge: '', badgeClass: '', image: img('matte-foundation') },
  { id: 'mk02', group: 'makeup', category: 'foundation', name: 'Satin Foundation Set',
    description: 'A smooth satin-finish foundation set for a fresh, naturally radiant base.',
    price: 19500, badge: '', badgeClass: '', image: img('satin-foundation-set') },
  { id: 'mk03', group: 'makeup', category: 'lips', name: 'Velvet Lipstick Collection',
    description: 'Rich velvet shades with a comfortable, long-wearing colour payoff.',
    price: 14500, badge: 'Bestseller', badgeClass: 'bestseller', image: img('velvet-lipstick') },
  { id: 'mk04', group: 'makeup', category: 'lips', name: 'Gloss & Shine Lip Set',
    description: 'A collection of glossy shades for a soft, juicy, everyday lip look.',
    price: 12500, badge: '', badgeClass: '', image: img('lip-gloss-collection') },
  { id: 'mk05', group: 'makeup', category: 'lashes', name: 'Dramatic False Lashes',
    description: 'Full, dramatic false lashes for evenings, events and camera-ready moments.',
    price: 7500, badge: '', badgeClass: '', image: img('dramatic-false-lashes') },
  { id: 'mk06', group: 'makeup', category: 'lashes', name: 'Natural False Lashes',
    description: 'Lightweight natural-look lashes that add definition without feeling overdone.',
    price: 6500, badge: '', badgeClass: '', image: img('natural-false-lashes') },
  { id: 'mk07', group: 'makeup', category: 'eyes', name: 'Volumising Mascara',
    description: 'A volumising mascara that lifts lashes and adds beautiful definition.',
    price: 8500, badge: '', badgeClass: '', image: img('volumising-mascara') },
  { id: 'mk08', group: 'makeup', category: 'eyes', name: 'Precision Mascara & Liner',
    description: 'A precise eye duo for clean lines and defined, wide-awake lashes.',
    price: 9500, badge: '', badgeClass: '', image: img('precision-mascara') },
  { id: 'mk09', group: 'makeup', category: 'palettes', name: 'Neutral Eyeshadow Palette',
    description: 'Everyday neutral shades that take you from soft daytime looks to evening glam.',
    price: 18500, badge: '', badgeClass: '', image: img('neutral-eyeshadow-palette') },
  { id: 'mk10', group: 'makeup', category: 'palettes', name: 'Sunset Eyeshadow Palette',
    description: 'Warm sunset tones and rich pigments for a bold, beautiful eye look.',
    price: 19500, oldPrice: 22500, badge: 'Sale', badgeClass: 'sale', image: img('sunset-eyeshadow-palette') },
  { id: 'mk11', group: 'makeup', category: 'blush', name: 'Glow Face Palette',
    description: 'A glow-boosting face palette for blush, warmth and a lit-from-within finish.',
    price: 16500, badge: '', badgeClass: '', image: img('glow-face-palette') },
  { id: 'mk12', group: 'makeup', category: 'blush', name: 'Blush & Highlighter Duo',
    description: 'A pretty blush and highlighter duo that adds colour and a soft, healthy glow.',
    price: 14500, badge: '', badgeClass: '', image: img('blush-highlighter-set') },
  { id: 'mk13', group: 'makeup', category: 'brushes', name: 'Pro Makeup Brush Set',
    description: 'A complete set of soft, easy-to-use brushes for face and eye makeup.',
    price: 15500, badge: 'New 2026', badgeClass: 'new', image: img('pro-makeup-brush-set') },
  { id: 'mk14', group: 'makeup', category: 'brushes', name: 'Wooden Brush Essentials',
    description: 'A beautifully simple wooden-handled brush set for an effortless everyday routine.',
    price: 13500, badge: '', badgeClass: '', image: img('wooden-makeup-brushes') },
  { id: 'mk15', group: 'makeup', category: 'bags', name: 'Beauty Makeup Bag',
    description: 'A stylish makeup bag with room for your favourite everyday beauty essentials.',
    price: 9500, badge: '', badgeClass: '', image: img('makeup-bag') },
  { id: 'mk16', group: 'makeup', category: 'sprays', name: 'Long-Wear Setting Spray',
    description: 'A refreshing setting spray that helps your makeup stay fresh for longer.',
    price: 11500, badge: '', badgeClass: '', image: img('setting-spray') },
  { id: 'mk17', group: 'makeup', category: 'kits', name: 'Complete Makeup Kit',
    description: 'A full makeup kit with the essentials for building a beautiful, complete look.',
    price: 35500, badge: 'New 2026', badgeClass: 'new', image: img('complete-makeup-kit') }
];

/* ---------- Category labels, filters and sections ---------- */
const categoryLabels = {
  fashion: {
    'african-print': 'African print', ankara: 'Ankara', modern: 'Modern traditional', evening: 'Evening',
    wedding: 'Wedding guest', casual: 'Casual', sets: 'Two-piece sets', tops: 'Tops & skirts',
    jumpsuits: 'Jumpsuits', shoes: 'Shoes'
  },
  handbags: {
    luxury: 'Luxury', shoulder: 'Shoulder bags', crossbody: 'Crossbody', tote: 'Tote bags',
    mini: 'Mini bags', evening: 'Evening bags', african: 'African-inspired', wallets: 'Wallets & purses'
  },
  accessories: {
    jewellery: 'Jewellery', watches: 'Watches', sunglasses: 'Sunglasses', belts: 'Belts',
    hair: 'Hair accessories', scarves: 'Scarves', hats: 'Hats'
  },
  skincare: {
    cleansers: 'Cleansers', moisturisers: 'Moisturisers', sunscreen: 'Sunscreen', serums: 'Serums',
    body: 'Body care', masks: 'Face masks', lip: 'Lip care', sets: 'Skincare sets', tools: 'Beauty tools'
  },
  makeup: {
    foundation: 'Foundation', lips: 'Lips', lashes: 'Lashes', eyes: 'Eye makeup', palettes: 'Palettes',
    blush: 'Blush & glow', brushes: 'Brushes', bags: 'Makeup bags', sprays: 'Setting sprays', kits: 'Makeup kits'
  }
};

const sectionConfig = [
  {
    key: 'fashion', group: 'fashion', gridId: 'fashionGrid', filterId: 'fashionFilters',
    emptyId: 'fashionEmpty', countId: 'fashionCount',
    filters: [
      ['all', 'All'], ['african-print', 'African Print'], ['ankara', 'Ankara & Gowns'], ['modern', 'Modern Traditional'],
      ['evening', 'Evening'], ['wedding', 'Wedding Guest'], ['casual', 'Casual'], ['sets', 'Two-Piece Sets'],
      ['tops', 'Tops & Skirts'], ['jumpsuits', 'Jumpsuits'], ['shoes', 'Shoes']
    ]
  },
  {
    key: 'handbags', group: 'handbags', gridId: 'handbagGrid', filterId: 'handbagFilters',
    emptyId: 'handbagEmpty', countId: 'handbagCount',
    filters: [
      ['all', 'All'], ['luxury', 'Luxury'], ['shoulder', 'Shoulder'], ['crossbody', 'Crossbody'],
      ['tote', 'Totes'], ['mini', 'Mini'], ['evening', 'Evening'], ['african', 'African-Inspired'], ['wallets', 'Wallets']
    ]
  },
  {
    key: 'accessories', group: 'accessories', gridId: 'accessoryGrid', filterId: 'accessoryFilters',
    emptyId: 'accessoryEmpty', countId: 'accessoryCount',
    filters: [
      ['all', 'All'], ['jewellery', 'Jewellery'], ['watches', 'Watches'], ['sunglasses', 'Sunglasses'],
      ['belts', 'Belts'], ['hair', 'Hair'], ['scarves', 'Scarves'], ['hats', 'Hats']
    ]
  },
  {
    key: 'skincare', group: 'skincare', gridId: 'skincareGrid', filterId: 'skincareFilters',
    emptyId: 'skincareEmpty', countId: 'skincareCount',
    filters: [
      ['all', 'All'], ['cleansers', 'Cleansers'], ['moisturisers', 'Moisturisers'], ['sunscreen', 'Sunscreen'],
      ['serums', 'Serums'], ['body', 'Body Care'], ['masks', 'Masks'], ['lip', 'Lip Care'],
      ['sets', 'Gift Sets'], ['tools', 'Beauty Tools']
    ]
  },
  {
    key: 'makeup', group: 'makeup', gridId: 'makeupGrid', filterId: 'makeupFilters',
    emptyId: 'makeupEmpty', countId: 'makeupCount',
    filters: [
      ['all', 'All'], ['foundation', 'Foundation'], ['lips', 'Lips'], ['lashes', 'Lashes'],
      ['eyes', 'Eye Makeup'], ['palettes', 'Palettes'], ['blush', 'Blush & Glow'], ['brushes', 'Brushes'],
      ['bags', 'Makeup Bags'], ['sprays', 'Setting Sprays'], ['kits', 'Kits']
    ]
  }
];

const featuredIds = ['fa01', 'fa11', 'fa16', 'fa20', 'fa25', 'hb07', 'hb10', 'ac03', 'sk04', 'sk14', 'mk13', 'mk17'];

/* ---------- Shop the look boards ---------- */
const looks = [
  {
    id: 'look-cocoa', name: 'Cocoa & Cream', colourKey: 'cocoa', colourName: 'Cocoa brown',
    swatch: '#8a5a34', tagline: 'Warm print, heritage gold and easy sandals.',
    pieces: ['fa02', 'hb10', 'ac03', 'fa31', 'ac11']
  },
  {
    id: 'look-sunset', name: 'Sunset Orange', colourKey: 'orange', colourName: 'Sunset orange',
    swatch: '#d9622b', tagline: 'Sun-warmed colour with gold drops and block heels.',
    pieces: ['fa03', 'hb04', 'ac01', 'fa29', 'ac13']
  },
  {
    id: 'look-blue', name: 'Juba Royal Blue', colourKey: 'blue', colourName: 'Royal blue',
    swatch: '#24408e', tagline: 'A regal blue look with gold hoops and a classic watch.',
    pieces: ['fa10', 'hb05', 'ac02', 'fa30', 'ac06']
  },
  {
    id: 'look-blush', name: 'Blush & Pearl', colourKey: 'blush', colourName: 'Blush pink',
    swatch: '#e59ab2', tagline: 'Soft pink, pearl sparkle and a matching headwrap.',
    pieces: ['fa16', 'hb08', 'ac18', 'fa29', 'ac11']
  },
  {
    id: 'look-gold', name: 'Gold Hour', colourKey: 'gold', colourName: 'Metallic gold',
    swatch: '#c9a227', tagline: 'High-shine evening glam, from gown to clutch.',
    pieces: ['fa11', 'hb09', 'ac05', 'fa30', 'ac07']
  },
  {
    id: 'look-heritage', name: 'Heritage Bronze', colourKey: 'bronze', colourName: 'Heritage bronze',
    swatch: '#a85a1f', tagline: 'Ankara print layered with bangles and gold.',
    pieces: ['fa06', 'hb10', 'ac04', 'fa29', 'ac12']
  },
  {
    id: 'look-ivory', name: 'Ivory & Gold', colourKey: 'ivory', colourName: 'Ivory cream',
    swatch: '#dcc9a8', tagline: 'Clean white tailoring with a silk scarf and gold hoops.',
    pieces: ['fa23', 'hb05', 'ac13', 'fa29', 'ac02']
  },
  {
    id: 'look-midnight', name: 'Midnight Glam', colourKey: 'black', colourName: 'Midnight black',
    swatch: '#26202e', tagline: 'Black-tie elegance with pearl drops and a clutch.',
    pieces: ['fa13', 'hb08', 'ac18', 'fa30', 'ac06']
  }
];

/* ---------- Real shop gallery ---------- */
const galleryBase = (name) => `images/gallery/${name}.jpg`;
const galleryPhotos = [
  { image: galleryBase('african-print-maxi-dress-headwrap'), tag: 'African print',
    alt: 'Brown and mustard African print maxi dress with a matching headwrap',
    caption: 'African print maxi dress with a matching headwrap.' },
  { image: galleryBase('tie-dye-maxi-dress'), tag: 'Maxi dress',
    alt: 'Pink and grey tie-dye maxi dress with a patterned border and a dark clutch',
    caption: 'Tie-dye maxi dress styled with a dark clutch.' },
  { image: galleryBase('monogram-tote-bag-set'), tag: 'Handbags',
    alt: 'Monogram tote bag with a matching zip wallet and coin purse',
    caption: 'Monogram tote set with a matching wallet and coin purse.' },
  { image: galleryBase('beige-pleated-handbag'), tag: 'Handbags',
    alt: 'Beige pleated handbag with gold hardware and a bow charm',
    caption: 'Beige pleated handbag with gold hardware.' },
  { image: galleryBase('red-polka-dot-dress'), tag: 'Occasion dress',
    alt: 'Red polka-dot dress with a matching headwrap and tan strappy sandals',
    caption: 'Red polka-dot dress with a matching headwrap.' },
  { image: galleryBase('black-pleated-handbag'), tag: 'Handbags',
    alt: 'Black pleated handbag with gold hardware and a bow charm',
    caption: 'Black pleated handbag with gold hardware.' },
  { image: galleryBase('green-embroidered-gown'), tag: 'Occasion wear',
    alt: 'Green embroidered gown with sheer sleeves and a matching headwrap',
    caption: 'Green embroidered gown with a matching headwrap.' },
  { image: galleryBase('cherry-print-jeans-outfit'), tag: 'Casual style',
    alt: 'Black top and cherry-print wide-leg jeans with white trainers and a black chain bag',
    caption: 'Cherry-print jeans with a black chain bag.' },
  { image: galleryBase('white-top-denim-jeans-outfit'), tag: 'Everyday style',
    alt: 'White top and ripped wide-leg jeans with white trainers and a white handbag',
    caption: 'White top and ripped jeans, styled with a white handbag.' },
  { image: galleryBase('red-rhinestone-mini-dress'), tag: 'Party dress',
    alt: 'Red rhinestone mini dress with rose details and gold strappy heels',
    caption: 'Red rhinestone mini dress with rose details.' },
  { image: galleryBase('structured-handbag-collection'), tag: 'Handbags',
    alt: 'Structured handbags in brown, red, white, beige and black on display',
    caption: 'Structured handbags in five colours.' },
  { image: galleryBase('sunflower-batik-dress'), tag: 'Batik',
    alt: 'Batik dress with white sunflower motifs, purple trim and pockets',
    caption: 'Sunflower batik dress with purple trim.' },
  { image: galleryBase('brown-pleated-handbag'), tag: 'Handbags',
    alt: 'Brown pleated handbag with gold hardware and a matching clutch wallet',
    caption: 'Brown pleated handbag with a matching wallet.' },
  { image: galleryBase('chain-strap-handbag-display'), tag: 'Handbags',
    alt: 'Chain-strap handbags with playful charms on display by a window',
    caption: 'Chain-strap handbags with playful charms.' },
  { image: galleryBase('black-orange-print-maxi-dress'), tag: 'Statement print',
    alt: 'Black one-shoulder maxi dress with an orange geometric print and a beaded strap',
    caption: 'Black and orange print maxi dress with a beaded strap.' },
  { image: galleryBase('snake-texture-handbag-trio'), tag: 'Handbags',
    alt: 'Black, burgundy and brown handbags with gold clasps and snake-texture panels',
    caption: 'Snake-texture handbags with gold clasps.' },
  { image: galleryBase('lavender-pleated-handbag'), tag: 'Handbags',
    alt: 'Lavender-blue pleated handbag with a matching clutch and a pom-pom charm',
    caption: 'Lavender pleated handbag with a matching clutch.' },
  { image: galleryBase('black-belt-clasp-handbag'), tag: 'Handbags',
    alt: 'Black handbag with a gold turn-lock clasp, studs and a matching pouch',
    caption: 'Black handbag with a gold turn-lock clasp.' },
  { image: galleryBase('beige-pebbled-handbag'), tag: 'Handbags',
    alt: 'Beige pebbled handbag with silver hardware and a cat-face charm',
    caption: 'Beige pebbled handbag with silver hardware.' },
  { image: galleryBase('nude-mermaid-gown'), tag: 'Occasion wear',
    alt: 'Nude mermaid gown with spaghetti straps, a ruched bodice and a black lace waistband',
    caption: 'Nude mermaid gown with a black lace waistband.' },
  { image: galleryBase('orange-print-a-line-dress'), tag: 'African print',
    alt: 'Orange and red circular-print A-line dress with a one-shoulder ruffle and matching headwrap',
    caption: 'Orange print A-line dress with a matching headwrap.' },
  { image: galleryBase('orange-mudcloth-caftan'), tag: 'Caftan',
    alt: 'Orange ankle-length caftan with a black geometric mud-cloth pattern',
    caption: 'Orange mud-cloth caftan with black geometric print.' },
  { image: galleryBase('blue-cargo-jeans-outfit'), tag: 'Street style',
    alt: 'Blue embroidered wide-leg cargo jeans with a white T-shirt and white accessories',
    caption: 'Embroidered cargo jeans with a white tee.' }
];
const GALLERY_PREVIEW = 8;

/* ---------- Settings & helpers ---------- */
const CART_KEY = 'fbs_cart_v1';
const DELIVERY_FEE = 2500;
const FREE_DELIVERY_MIN = 25000;
const MAX_QTY = 99;

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const money = (amount) => 'SSP ' + Number(amount).toLocaleString('en-US');
const findProduct = (id) => products.find((product) => product.id === id);
const labelFor = (product) => (categoryLabels[product.group] || {})[product.category] || product.category;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ---------- Product cards ---------- */
function productCard(product) {
  const badge = product.badge
    ? `<span class="badge ${escapeHtml(product.badgeClass || '')}">${escapeHtml(product.badge)}</span>`
    : '';
  const oldPrice = product.oldPrice ? `<del>${money(product.oldPrice)}</del>` : '';
  const name = escapeHtml(product.name);
  const label = escapeHtml(labelFor(product));

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-image">
        <button class="product-open" type="button" data-view="${product.id}" aria-label="View details for ${name}">
          <img src="${product.image}" alt="${name}" loading="lazy" decoding="async"
               onerror="${photoFallback}">
        </button>
        ${badge}
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${name} to cart">+</button>
      </div>
      <div class="product-info">
        <span class="product-category">${label}</span>
        <h3><button class="product-name" type="button" data-view="${product.id}">${name}</button></h3>
        <p class="product-desc">${escapeHtml(product.description)}</p>
        <div class="product-bottom">
          <div class="price"><strong>${money(product.price)}</strong>${oldPrice}</div>
          <button class="add-btn" type="button" data-add="${product.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}

function productsFor(group, filter = 'all') {
  return products.filter((product) =>
    product.group === group && (filter === 'all' || product.category === filter)
  );
}

function renderSection(config, filter = 'all') {
  const list = productsFor(config.group, filter);
  $('#' + config.gridId).innerHTML = list.map(productCard).join('');
  $('#' + config.emptyId).hidden = list.length > 0;
  const count = $('#' + config.countId);
  if (count) count.textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;
}

function renderFilterButtons() {
  sectionConfig.forEach((config) => {
    const container = $('#' + config.filterId);
    if (!container) return;
    container.innerHTML = config.filters.map(([value, label], index) => `
      <button class="filter-btn${index === 0 ? ' active' : ''}" type="button"
              data-section="${config.key}" data-filter="${value}" aria-pressed="${index === 0}">
        ${escapeHtml(label)}
      </button>`).join('');
  });
}

function renderFeatured() {
  const list = featuredIds.map(findProduct).filter(Boolean);
  $('#newGrid').innerHTML = list.map(productCard).join('');
  const count = $('#newCount');
  if (count) count.textContent = `${list.length} new pieces`;
}

function setSectionFilter(sectionKey, filter) {
  const config = sectionConfig.find((item) => item.key === sectionKey);
  if (!config) return;
  const buttons = $$(`.filter-btn[data-section="${sectionKey}"]`);
  buttons.forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderSection(config, filter);
}

/* ---------- Shop the look boards ---------- */
function lookCard(look) {
  const pieces = look.pieces.map(findProduct).filter(Boolean);
  if (pieces.length < 2) return '';
  const hero = pieces[0];
  const extras = pieces.slice(1);
  const total = pieces.reduce((sum, product) => sum + product.price, 0);

  return `
    <article class="look-card" data-look="${escapeHtml(look.id)}" data-colour="${escapeHtml(look.colourKey)}">
      <div class="look-head">
        <span class="look-swatch" style="--swatch:${escapeHtml(look.swatch)}" aria-hidden="true"></span>
        <div>
          <h3>${escapeHtml(look.name)}</h3>
          <p>${escapeHtml(look.tagline)}</p>
        </div>
        <span class="look-tag">${pieces.length} pieces</span>
      </div>
      <div class="look-collage">
        <button class="look-hero" type="button" data-view="${hero.id}"
                aria-label="View ${escapeHtml(hero.name)} — ${escapeHtml(look.colourName)}">
          <img src="${hero.image}" alt="${escapeHtml(hero.name)}" loading="lazy" decoding="async"
               onerror="${photoFallback}">
          <span class="look-colour-name">${escapeHtml(look.colourName)}</span>
        </button>
        <div class="look-mini-grid">
          ${extras.map((product) => `
            <button class="look-mini" type="button" data-view="${product.id}"
                    aria-label="View ${escapeHtml(product.name)}">
              <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async"
                   onerror="${photoFallback}">
            </button>`).join('')}
        </div>
      </div>
      <p class="look-includes">${pieces.map((product) => escapeHtml(product.name)).join(' · ')}</p>
      <div class="look-foot">
        <div class="price"><small>Complete look</small><strong>${money(total)}</strong></div>
        <button class="add-btn look-add" type="button" data-add-look="${escapeHtml(look.id)}">
          Add all ${pieces.length} pieces
        </button>
      </div>
    </article>`;
}

function renderLookFilters() {
  const container = $('#lookFilters');
  if (!container) return;
  const colours = [];
  looks.forEach((look) => {
    if (!colours.some((entry) => entry.colourKey === look.colourKey)) {
      colours.push(look);
    }
  });
  container.innerHTML = [
    `<button class="filter-btn look-filter-btn active" type="button"
             data-look-colour="all" aria-pressed="true">All colours</button>`,
    ...colours.map((look) => `
      <button class="filter-btn look-filter-btn" type="button"
              data-look-colour="${escapeHtml(look.colourKey)}" aria-pressed="false">
        <span class="filter-dot" style="--dot:${escapeHtml(look.swatch)}" aria-hidden="true"></span>
        ${escapeHtml(look.colourName)}
      </button>`)
  ].join('');
}

function renderLooks(colour = 'all') {
  const grid = $('#lookGrid');
  if (!grid) return;
  const list = colour === 'all' ? looks : looks.filter((look) => look.colourKey === colour);
  grid.innerHTML = list.map(lookCard).join('');
  const count = $('#lookCount');
  if (count) count.textContent = `${list.length} ${list.length === 1 ? 'look' : 'looks'}`;
}

function setLookFilter(colour) {
  $$('.look-filter-btn').forEach((button) => {
    const active = button.dataset.lookColour === colour;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderLooks(colour);
}

function addLookToCart(lookId) {
  const look = looks.find((entry) => entry.id === lookId);
  if (!look) return;
  let added = 0;
  look.pieces.forEach((id) => {
    const product = findProduct(id);
    if (!product) return;
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + 1);
    } else {
      cart.push({ id, qty: 1 });
    }
    added += 1;
  });
  if (!added) return;
  saveCart();
  updateCartUI();
  toast(`${look.name} added — ${added} pieces in your cart`);
  openCart();
}

function initLooks() {
  if (!looks.length || !$('#lookGrid')) return;
  renderLookFilters();
  renderLooks('all');
  $('#lookFilters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-look-colour]');
    if (button) setLookFilter(button.dataset.lookColour);
  });
}

/* ---------- Cart ---------- */
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((item) => findProduct(item.id) && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.min(MAX_QTY, Math.floor(Number(item.qty))) }));
  } catch (error) {
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    // Storage may be unavailable; the cart still works for this visit.
  }
}

function getCartItems() {
  return cart.map((item) => ({ ...item, product: findProduct(item.id) }))
             .filter((item) => item.product);
}

function cartCount() {
  return cart.reduce((total, item) => total + item.qty, 0);
}

function cartSubtotal() {
  return getCartItems().reduce((total, item) => total + item.product.price * item.qty, 0);
}

function addToCart(id, qty = 1) {
  const product = findProduct(id);
  if (!product) return;
  const quantity = Math.max(1, Math.min(MAX_QTY, Math.floor(Number(qty) || 1)));
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty = Math.min(MAX_QTY, existing.qty + quantity);
  } else {
    cart.push({ id, qty: quantity });
  }
  saveCart();
  updateCartUI();
  toast(`${product.name} added to your cart`);
  openCart();
}

function changeQuantity(id, delta) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((entry) => entry.id !== id);
    toast('Item removed from your cart');
  } else if (item.qty > MAX_QTY) {
    item.qty = MAX_QTY;
    toast('Maximum quantity reached for this item.');
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  const product = findProduct(id);
  cart = cart.filter((entry) => entry.id !== id);
  saveCart();
  updateCartUI();
  if (product) toast(`${product.name} removed from your cart`);
}

function renderCartItems() {
  const items = getCartItems();
  const container = $('#cartItems');
  if (!items.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <span aria-hidden="true">🛍️</span>
        <strong>Your cart is empty</strong>
        <p>Browse the 2026 collection and find something you love.</p>
        <button class="btn btn-outline btn-small" type="button" data-action="close-and-shop">Start shopping</button>
      </div>`;
    return;
  }

  container.innerHTML = items.map(({ id, qty, product }) => `
    <div class="cart-item">
      <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy"
           onerror="${photoFallback}">
      <div class="cart-item-details">
        <h4>${escapeHtml(product.name)}</h4>
        <small>${money(product.price)} each</small>
        <div class="cart-item-controls">
          <div class="qty-control" aria-label="Quantity for ${escapeHtml(product.name)}">
            <button type="button" data-action="dec" data-id="${id}" aria-label="Decrease quantity">−</button>
            <span>${qty}</span>
            <button type="button" data-action="inc" data-id="${id}" aria-label="Increase quantity">+</button>
          </div>
          <button class="remove-btn" type="button" data-action="remove" data-id="${id}">Remove</button>
        </div>
        <div class="cart-item-price">${money(product.price * qty)}</div>
      </div>
    </div>`).join('');
}

function renderCartProgress() {
  const subtotal = cartSubtotal();
  const bar = $('#cartProgressBar');
  const text = $('#cartProgressText');
  if (!bar || !text) return;
  const percent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_MIN) * 100));
  bar.style.width = percent + '%';
  if (!cart.length) {
    text.textContent = 'Add products to unlock free Juba delivery.';
  } else if (subtotal >= FREE_DELIVERY_MIN) {
    text.textContent = 'You have unlocked free delivery in Juba!';
  } else {
    text.textContent = `Add ${money(FREE_DELIVERY_MIN - subtotal)} more for free delivery.`;
  }
}

/* ---------- Checkout totals ---------- */
function currentDeliveryFee() {
  const method = $('#deliveryMethod').value;
  if (method === 'pickup' || cartSubtotal() >= FREE_DELIVERY_MIN) return 0;
  return DELIVERY_FEE;
}

function renderOrderSummary() {
  const items = getCartItems();
  const subtotal = cartSubtotal();
  const delivery = currentDeliveryFee();
  const total = subtotal + delivery;
  const list = $('#orderItems');

  list.innerHTML = items.length
    ? items.map(({ qty, product }) => `
        <div class="order-item">
          <span>${escapeHtml(product.name)} × ${qty}</span>
          <strong>${money(product.price * qty)}</strong>
        </div>`).join('')
    : '<p class="summary-hint">Your cart is empty. Add products to see your total.</p>';

  $('#orderSubtotal').textContent = money(subtotal);
  $('#orderDelivery').textContent = delivery === 0 ? 'FREE' : money(delivery);
  $('#orderTotal').textContent = money(total);
  $('#placeOrderBtn').disabled = items.length === 0;

  const hint = $('#summaryHint');
  if (!items.length) {
    hint.textContent = 'Your cart is empty. Add products to see your total.';
  } else if ($('#deliveryMethod').value === 'pickup') {
    hint.textContent = 'Pickup in Juba is free. We will confirm a pickup point with you.';
  } else if (subtotal >= FREE_DELIVERY_MIN) {
    hint.textContent = 'You have unlocked free delivery in Juba!';
  } else {
    hint.textContent = `Add ${money(FREE_DELIVERY_MIN - subtotal)} more for free Juba delivery.`;
  }
}

function updateCartUI() {
  const count = cartCount();
  $('#cartCount').textContent = count;
  $('#cartBtn').setAttribute('aria-label', `Open shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  $('#cartHeaderCount').textContent = `(${count})`;
  $('#cartSubtotal').textContent = money(cartSubtotal());
  renderCartItems();
  renderCartProgress();
  renderOrderSummary();
}

/* ---------- Cart drawer ---------- */
let lastFocusedElement = null;

function openCart() {
  lastFocusedElement = document.activeElement;
  $('#cartOverlay').hidden = false;
  $('#cartDrawer').removeAttribute('inert');
  $('#cartDrawer').classList.add('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'false');
  document.body.classList.add('cart-open');
  $('#closeCart').focus();
}

function closeCart() {
  $('#cartOverlay').hidden = true;
  $('#cartDrawer').classList.remove('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'true');
  $('#cartDrawer').setAttribute('inert', '');
  document.body.classList.remove('cart-open');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* ---------- Product details modal ---------- */
let activeProductId = null;
let modalQty = 1;

function optionText(product) {
  if (product.group === 'fashion') {
    return product.category === 'shoes'
      ? 'Sizes 36–42 · Ask us to confirm your size'
      : 'Sizes S · M · L · XL · Ask us about fit';
  }
  if (product.group === 'handbags') return 'One size · Colours may vary slightly';
  if (product.group === 'accessories') return 'One size · Gold-tone finish';
  if (product.group === 'skincare') return 'Standard retail size · Fresh stock';
  return 'Standard retail size · Shades may vary';
}

function openProduct(id) {
  const product = findProduct(id);
  if (!product) return;
  activeProductId = product.id;
  modalQty = 1;
  const name = escapeHtml(product.name);
  const oldPrice = product.oldPrice ? `<del>${money(product.oldPrice)}</del>` : '';
  const badge = product.badge
    ? `<span class="badge detail-badge ${escapeHtml(product.badgeClass || '')}">${escapeHtml(product.badge)}</span>`
    : '';
  const whatsappText = encodeURIComponent(`Hello Maggie Maggie Fashion & Beauty Store, I am interested in the ${product.name} (${money(product.price)}). Is it available?`);

  $('#productModalBody').innerHTML = `
    <div class="product-modal-grid">
      <div class="product-modal-image">
        <img src="${product.image}" alt="${name}" onerror="${photoFallback}">
        ${badge}
      </div>
      <div class="product-modal-info">
        <span class="product-category">${escapeHtml(labelFor(product))}</span>
        <h2>${name}</h2>
        <div class="detail-price"><strong id="modalPrice">${money(product.price)}</strong>${oldPrice}</div>
        <p class="detail-desc">${escapeHtml(product.description)}</p>
        <ul class="detail-list">
          <li><span aria-hidden="true">✓</span> ${optionText(product)}</li>
          <li><span aria-hidden="true">✓</span> Available in Juba · Delivery or pickup</li>
          <li><span aria-hidden="true">✓</span> Sample product · Price shown in SSP</li>
        </ul>
        <div class="detail-buy">
          <div class="qty-control detail-qty" aria-label="Quantity">
            <button type="button" data-modal-step="-1" aria-label="Decrease quantity">−</button>
            <span id="modalQty">1</span>
            <button type="button" data-modal-step="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn-primary" type="button" data-modal-add="${product.id}">Add to cart · <span id="modalTotal">${money(product.price)}</span></button>
        </div>
        <a class="whatsapp-inline detail-whatsapp" href="https://wa.me/211922323191?text=${whatsappText}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3 20.5l1.5-5A8.4 8.4 0 1 1 20.5 11.6Z"></path><path d="M8.4 7.7c.2-.5.4-.5.7-.5h.6c.2 0 .5 0 .7.5l.9 2.1c.1.3 0 .5-.2.7l-.6.8c-.2.2-.2.4-.1.6.3.6 1 1.6 2 2.1.7.4 1.1.5 1.4.3l.8-.9c.2-.2.4-.3.7-.2l2.2 1c.3.1.5.3.5.6 0 .7-.4 1.7-1.1 2.1-.6.4-1.5.6-2.6.2-1-.3-2.4-1-3.8-2.3-1.1-1.1-1.9-2.3-2.3-3.3-.4-.9-.4-1.6-.1-2.2l.3-.6Z"></path></svg>
          Ask about this item on WhatsApp
        </a>
      </div>
    </div>`;

  lastFocusedElement = document.activeElement;
  $('#productOverlay').hidden = false;
  $('#productModal').hidden = false;
  requestAnimationFrame(() => {
    $('#productOverlay').classList.add('open');
    $('#productModal').classList.add('open');
  });
  $('#productModal').setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  $('#closeProduct').focus();
}

function closeProduct() {
  if ($('#productModal').hidden) return;
  $('#productModal').classList.remove('open');
  $('#productOverlay').classList.remove('open');
  $('#productModal').setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  setTimeout(() => {
    $('#productModal').hidden = true;
    $('#productOverlay').hidden = true;
  }, 260);
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
  activeProductId = null;
}

function updateModalQty(delta) {
  const product = findProduct(activeProductId);
  if (!product) return;
  modalQty = Math.max(1, Math.min(MAX_QTY, modalQty + delta));
  $('#modalQty').textContent = modalQty;
  $('#modalTotal').textContent = money(product.price * modalQty);
}

/* ---------- Real shop gallery ---------- */
let galleryExpanded = false;
let lightboxIndex = 0;
let lightboxLastFocus = null;

function renderGallery() {
  const grid = $('#galleryGrid');
  if (!grid) return;
  grid.innerHTML = galleryPhotos.map((photo, index) => `
    <button class="gallery-item" type="button" data-gallery="${index}"
            ${index >= GALLERY_PREVIEW ? 'hidden' : ''}
            aria-label="View photo: ${escapeHtml(photo.tag)} — ${escapeHtml(photo.alt)}">
      <img src="${photo.image}" alt="${escapeHtml(photo.alt)}" loading="lazy" decoding="async"
           onerror="${photoFallback}">
      <span class="gallery-tag">${escapeHtml(photo.tag)}</span>
    </button>`).join('');
  $('#galleryCount').textContent = `${galleryPhotos.length} photos`;
  updateGalleryMore();
}

function updateGalleryMore() {
  const more = $('#galleryMoreBtn');
  if (!more) return;
  const hasExtra = galleryPhotos.length > GALLERY_PREVIEW;
  more.hidden = !hasExtra;
  more.textContent = galleryExpanded ? 'Show fewer photos' : `View all ${galleryPhotos.length} photos`;
  more.setAttribute('aria-expanded', String(galleryExpanded));
  $$('#galleryGrid .gallery-item').forEach((item, index) => {
    item.hidden = !galleryExpanded && index >= GALLERY_PREVIEW;
  });
}

function showLightboxPhoto(index) {
  if (!galleryPhotos.length) return;
  lightboxIndex = (index + galleryPhotos.length) % galleryPhotos.length;
  const photo = galleryPhotos[lightboxIndex];
  const image = $('#lightboxImage');
  image.src = photo.image;
  image.alt = photo.alt;
  $('#lightboxCaption').textContent = photo.caption || photo.alt;
  $('#lightboxCounter').textContent = `${lightboxIndex + 1} / ${galleryPhotos.length}`;
}

function openLightbox(index) {
  if (!galleryPhotos.length) return;
  lightboxLastFocus = document.activeElement;
  showLightboxPhoto(index);
  $('#galleryLightbox').hidden = false;
  document.body.classList.add('modal-open');
  $('#lightboxClose').focus();
}

function closeLightbox() {
  if ($('#galleryLightbox').hidden) return;
  $('#galleryLightbox').hidden = true;
  document.body.classList.remove('modal-open');
  if (lightboxLastFocus && typeof lightboxLastFocus.focus === 'function') lightboxLastFocus.focus();
}

function stepLightbox(delta) {
  showLightboxPhoto(lightboxIndex + delta);
}

function initGallery() {
  renderGallery();
  const grid = $('#galleryGrid');
  if (!grid) return;
  grid.addEventListener('click', (event) => {
    const item = event.target.closest('[data-gallery]');
    if (item) openLightbox(Number(item.dataset.gallery));
  });
  $('#galleryMoreBtn').addEventListener('click', () => {
    galleryExpanded = !galleryExpanded;
    updateGalleryMore();
  });
  $('#lightboxClose').addEventListener('click', closeLightbox);
  $('#lightboxPrev').addEventListener('click', () => stepLightbox(-1));
  $('#lightboxNext').addEventListener('click', () => stepLightbox(1));
  $('#galleryLightbox').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if ($('#galleryLightbox').hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') stepLightbox(-1);
    if (event.key === 'ArrowRight') stepLightbox(1);
  });
}

/* ---------- Search ---------- */
const searchSection = $('#searchResults');
const shopBlocks = $$('[data-shop-block]');

function runSearch() {
  const raw = $('#searchInput').value.trim();
  const query = raw.toLowerCase();
  $('#clearSearch').hidden = raw.length === 0;

  if (!query) {
    searchSection.hidden = true;
    shopBlocks.forEach((block) => { block.hidden = false; });
    return;
  }

  const matches = products.filter((product) =>
    `${product.name} ${product.description} ${labelFor(product)} ${product.group} ${product.category}`
      .toLowerCase().includes(query)
  );

  $('#searchTerm').textContent = `"${raw.slice(0, 40)}"`;
  $('#searchCount').textContent =
    `${matches.length} ${matches.length === 1 ? 'product' : 'products'} found in our sample catalogue.`;
  $('#searchGrid').innerHTML = matches.map(productCard).join('');
  $('#searchEmpty').hidden = matches.length > 0;

  shopBlocks.forEach((block) => { block.hidden = true; });
  searchSection.hidden = false;
}

function clearSearch(scrollToResults) {
  $('#searchInput').value = '';
  runSearch();
  if (scrollToResults) {
    $('#home').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    $('#searchInput').focus();
  }
}

/* ---------- Navigation & forms ---------- */
function mainNavIsOpen() {
  return $('#mainNav').classList.contains('open');
}

function closeMobileNav() {
  $('#mainNav').classList.remove('open');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
  $('#menuToggle').setAttribute('aria-label', 'Open navigation menu');
}

function initNavigation() {
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');

  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  const navTargets = ['home', 'new', 'fashion', 'looks', 'handbags', 'accessories', 'beauty', 'makeup', 'gallery', 'about', 'contact', 'checkout']
    .map((id) => document.getElementById(id)).filter(Boolean);
  const navMap = { makeup: 'beauty' };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = navMap[entry.target.id] || entry.target.id;
        $$('.nav-link').forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + target);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    navTargets.forEach((section) => observer.observe(section));
  }
}

function initForms() {
  $('#searchForm').addEventListener('submit', (event) => {
    event.preventDefault();
    runSearch();
    if ($('#searchInput').value.trim()) {
      searchSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  $('#searchInput').addEventListener('input', runSearch);
  $('#clearSearch').addEventListener('click', () => clearSearch(false));
  $('#clearSearchBig').addEventListener('click', () => clearSearch(true));

  $('#contactForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const name = String(new FormData(form).get('name') || '').trim();
    const note = $('#contactNote');
    note.textContent = `Thanks, ${name}! This is a demo form, so your message was not sent. Please call us on 0922323191 and we will be happy to help.`;
    note.hidden = false;
    toast('Demo message noted — please call us on 0922323191');
    form.reset();
  });

  $('#newsletterForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const note = $('#newsletterNote');
    note.textContent = 'Thanks! This demo does not save email addresses.';
    note.hidden = false;
    form.reset();
  });

  $('#deliveryMethod').addEventListener('change', renderOrderSummary);

  $('#checkoutForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!cart.length) { toast('Your cart is empty — add a product first.'); return; }

    const data = new FormData(form);
    const name = escapeHtml(data.get('fullname'));
    const payment = escapeHtml(data.get('payment'));
    const method = data.get('deliveryMethod') === 'delivery' ? 'Delivery within Juba' : 'Pickup in Juba';
    const total = money(cartSubtotal() + currentDeliveryFee());
    const note = $('#checkoutNote');

    note.innerHTML = `Demo review for <strong>${name}</strong>: ${cartCount()} item(s),
      ${method}, ${payment}, total <strong>${total}</strong>.
      No order was placed, no payment was taken and no details were stored.`;
    note.hidden = false;
    note.scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast('Demo checkout reviewed — no order was placed');
  });
}

function initCartEvents() {
  $('#cartBtn').addEventListener('click', openCart);
  $('#footerCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  $('#cartOverlay').addEventListener('click', closeCart);
  $('#continueShopping').addEventListener('click', () => {
    closeCart();
    document.getElementById('new').scrollIntoView({ behavior: 'smooth' });
  });
  $('#goCheckout').addEventListener('click', () => {
    closeCart();
    $('#checkout').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('#closeProduct').addEventListener('click', closeProduct);
  $('#productOverlay').addEventListener('click', closeProduct);

  document.addEventListener('click', (event) => {
    const jumpLink = event.target.closest('[data-jump-section]');
    if (jumpLink) {
      event.preventDefault();
      const sectionKey = jumpLink.dataset.jumpSection;
      const filter = jumpLink.dataset.jumpFilter || 'all';
      if ($('#searchInput').value.trim()) clearSearch(false);
      setSectionFilter(sectionKey, filter);
      const section = document.getElementById(sectionKey);
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const viewButton = event.target.closest('[data-view]');
    if (viewButton) { openProduct(viewButton.dataset.view); return; }

    const lookButton = event.target.closest('[data-add-look]');
    if (lookButton) { addLookToCart(lookButton.dataset.addLook); return; }

    const addButton = event.target.closest('[data-add]');
    if (addButton) { addToCart(addButton.dataset.add); return; }

    const modalStep = event.target.closest('[data-modal-step]');
    if (modalStep) { updateModalQty(Number(modalStep.dataset.modalStep)); return; }

    const modalAdd = event.target.closest('[data-modal-add]');
    if (modalAdd) {
      const id = modalAdd.dataset.modalAdd;
      const qty = modalQty;
      closeProduct();
      addToCart(id, qty);
      return;
    }

    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const { action, id } = actionButton.dataset;
    if (action === 'inc') changeQuantity(id, 1);
    if (action === 'dec') changeQuantity(id, -1);
    if (action === 'remove') removeFromCart(id);
    if (action === 'close-and-shop') {
      closeCart();
      document.getElementById('new').scrollIntoView({ behavior: 'smooth' });
    }
  });

  document.addEventListener('click', (event) => {
    const filterButton = event.target.closest('.filter-btn');
    if (filterButton && filterButton.dataset.section) {
      setSectionFilter(filterButton.dataset.section, filterButton.dataset.filter);
      return;
    }
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && $('#searchInput').value.trim()) {
      clearSearch(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if ($('#cartDrawer').classList.contains('open')) closeCart();
      if (!$('#productModal').hidden) closeProduct();
      if (mainNavIsOpen()) closeMobileNav();
    }
  });
}

function initMisc() {
  $('#year').textContent = new Date().getFullYear();
  $('#aboutProductCount').textContent = products.length + '+';

  const backToTop = $('#backToTop');
  const onScroll = () => backToTop.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Initialise ---------- */
renderFilterButtons();
sectionConfig.forEach((config) => renderSection(config, 'all'));
renderFeatured();
initLooks();
initNavigation();
initGallery();
initForms();
initCartEvents();
initMisc();
updateCartUI();
