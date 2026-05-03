export type Category = "perfumes" | "electronics";

export type Product = {
  id: string;
  category: Category;
  subcat: string;
  brand: string;
  name: string;
  size: string;
  price: number;
  was?: number;
  img: string;
  img2: string;
  notes: string[];
  tag?: string;
  desc: string;
};

export const KQ_RATE = 129.5;

export const products: Product[] = [
  // ── Perfumes ──
  { id: "p-dior-sauvage",    category: "perfumes",    subcat: "designer", brand: "Dior",                    name: "Sauvage Eau de Parfum",    size: "100ml",                   price: 142,  was: 178,  img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=900&q=80&auto=format&fit=crop", notes: ["Bergamot","Ambroxan","Pepper","Cedar"],              tag: "Bestseller", desc: "A radically fresh composition, raw and noble all at once. Calabrian bergamot meets the woody depth of Ambroxan from Atlas cedars." },
  { id: "p-chanel-no5",      category: "perfumes",    subcat: "designer", brand: "Chanel",                  name: "N°5 Eau de Parfum",        size: "100ml",                   price: 168,  was: 205,  img: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=900&q=80&auto=format&fit=crop", notes: ["May Rose","Jasmine","Sandalwood","Vanilla"],           tag: "Iconic",     desc: "The legendary fragrance, born in 1921. A bouquet of abstract flowers — the signature of Chanel." },
  { id: "p-tomford-noir",    category: "perfumes",    subcat: "designer", brand: "Tom Ford",                name: "Black Orchid",             size: "100ml",                   price: 195,  was: 238,  img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=900&q=80&auto=format&fit=crop", notes: ["Black Truffle","Ylang Ylang","Patchouli","Dark Chocolate"], tag: "New",      desc: "A luxurious and sensual fragrance of rich, dark accords. An alluring potion of black orchids and spice." },
  { id: "p-creed-aventus",   category: "perfumes",    subcat: "niche",    brand: "Creed",                  name: "Aventus",                  size: "100ml",                   price: 385,  was: 460,  img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1610461888750-10bfc601b874?w=900&q=80&auto=format&fit=crop", notes: ["Pineapple","Birch","Musk","Oakmoss"],                               desc: "A sophisticated scent celebrating strength, vision and success." },
  { id: "p-ysl-libre",       category: "perfumes",    subcat: "designer", brand: "Yves Saint Laurent",      name: "Libre Le Parfum",          size: "90ml",                    price: 158,             img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&q=80&auto=format&fit=crop", notes: ["Lavender","Orange Blossom","Vanilla","Saffron"],                    desc: "The scent of freedom — a daring floral that breaks the rules." },
  { id: "p-byredo-gypsy",    category: "perfumes",    subcat: "niche",    brand: "Byredo",                  name: "Gypsy Water",              size: "100ml",                   price: 245,             img: "https://images.unsplash.com/photo-1592945403407-9caf930b1d34?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=900&q=80&auto=format&fit=crop", notes: ["Bergamot","Pine Needles","Sandalwood","Vanilla"],    tag: "Niche",      desc: "An evocation of a free, mysterious life on the road." },
  { id: "p-jomalone-wood",   category: "perfumes",    subcat: "niche",    brand: "Jo Malone London",        name: "Wood Sage & Sea Salt",     size: "100ml",                   price: 145,             img: "https://images.unsplash.com/photo-1610461888750-10bfc601b874?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900&q=80&auto=format&fit=crop", notes: ["Sea Salt","Sage","Ambrette Seeds","Driftwood"],                      desc: "Escape along the windswept shore. Waves breaking, the air fresh with sea salt." },
  { id: "p-maisonmf-baccarat",category: "perfumes",  subcat: "niche",    brand: "Maison Francis Kurkdjian", name: "Baccarat Rouge 540",       size: "70ml",                    price: 325,  was: 395,  img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=900&q=80&auto=format&fit=crop", notes: ["Saffron","Jasmine","Amberwood","Cedar"],              tag: "Limited",    desc: "An olfactory signature, poetic and sophisticated. Sublimely radiant." },

  // ── Electronics ──
  { id: "e-iphone15pro",   category: "electronics", subcat: "smartphones", brand: "Apple",   name: "iPhone 15 Pro Max",    size: "256GB",                  price: 1099, was: 1299, img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=900&q=80&auto=format&fit=crop", notes: ["A17 Pro chip","Titanium build","5x telephoto","Action button"], tag: "Bestseller", desc: "Forged in titanium with the A17 Pro chip, a customisable Action button, and a powerful camera system." },
  { id: "e-samsung-s24",   category: "electronics", subcat: "smartphones", brand: "Samsung", name: "Galaxy S24 Ultra",      size: "512GB",                  price: 1149, was: 1349, img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=900&q=80&auto=format&fit=crop", notes: ["Galaxy AI","200MP camera","Built-in S-Pen","Titanium frame"],                  desc: "The ultimate AI smartphone with a built-in S Pen and pro-grade camera system." },
  { id: "e-mbp-14",         category: "electronics", subcat: "laptops",    brand: "Apple",   name: "MacBook Pro 14\"",      size: "M3 Pro / 18GB / 512GB", price: 1899, was: 2099, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=900&q=80&auto=format&fit=crop", notes: ["M3 Pro chip","Liquid Retina XDR","22hr battery","ProMotion 120Hz"],           desc: "The MacBook Pro with M3 Pro takes power and efficiency to the next level." },
  { id: "e-ipad-pro",       category: "electronics", subcat: "laptops",    brand: "Apple",   name: "iPad Pro 12.9\"",       size: "M2 / 256GB / Wi-Fi",    price: 999,             img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1623126908029-58cb08a2b272?w=900&q=80&auto=format&fit=crop", notes: ["M2 chip","Liquid Retina XDR","ProMotion","Apple Pencil hover"],                desc: "Supercharged by Apple M2. Now with Apple Pencil hover." },
  { id: "e-sony-1000xm5",   category: "electronics", subcat: "audio",      brand: "Sony",    name: "WH-1000XM5",            size: "Wireless ANC",           price: 329,  was: 399,  img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=900&q=80&auto=format&fit=crop", notes: ["Industry-leading ANC","30hr battery","Auto Speak-to-Chat","LDAC Hi-Res"], tag: "Best ANC",   desc: "Eight microphones and an advanced noise cancelling processor for long-haul silence." },
  { id: "e-airpods-pro",    category: "electronics", subcat: "audio",      brand: "Apple",   name: "AirPods Pro",           size: "2nd Gen / USB-C",        price: 219,  was: 249,  img: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=900&q=80&auto=format&fit=crop", notes: ["Adaptive Audio","USB-C charging","Personalised Spatial Audio","Sweat resistant"],      desc: "Adaptive Audio custom-built to silence noise and immerse you in your world." },
  { id: "e-bose-qc",        category: "electronics", subcat: "audio",      brand: "Bose",    name: "QuietComfort Ultra",    size: "Wireless ANC",           price: 379,             img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900&q=80&auto=format&fit=crop", notes: ["Immersive Audio","World-class ANC","24hr battery","CustomTune"],                desc: "World-class noise cancellation reimagined with breakthrough Immersive Audio." },
  { id: "e-sony-a7iv",      category: "electronics", subcat: "cameras",    brand: "Sony",    name: "Alpha A7 IV Body",      size: "Full-frame Mirrorless",  price: 2199, was: 2499, img: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=900&q=80&auto=format&fit=crop", notes: ["33MP full-frame","4K 60p video","Real-time AF tracking","10-bit 4:2:2"],  tag: "Pro",        desc: "A new dimension of full-frame creativity with a 33-megapixel sensor and BIONZ XR." },
  { id: "e-canon-r6",       category: "electronics", subcat: "cameras",    brand: "Canon",   name: "EOS R6 Mark II",        size: "Full-frame Mirrorless",  price: 2299,            img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=900&q=80&auto=format&fit=crop",  img2: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=900&q=80&auto=format&fit=crop", notes: ["24.2MP CMOS","40fps electronic","6K oversampled 4K","Dual Pixel AF II"],                  desc: "Outstanding speed and accuracy with up to 40 fps continuous shooting." }
];

export function fmtMoney(usd: number, currency = "USD") {
  if (currency === "KES") {
    const kes = Math.round((usd * KQ_RATE) / 10) * 10;
    return `KES ${kes.toLocaleString()}`;
  }
  return `$${usd.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}

export function findProduct(id?: string | null) {
  return products.find((product) => product.id === id) || products[0];
}
