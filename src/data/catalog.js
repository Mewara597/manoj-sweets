// ─────────────────────────────────────────────────────────────
// Product catalogue. Edit this file to add, remove or re-price
// products. Images live in /public/images/... .
//
// price: the "from" price in ₹ as shown in the supplied design.
// samplePrice: set to true for any price you make up, so the card
//              shows a "Sample price" label.
// image2: optional second photo shown on hover.
// ─────────────────────────────────────────────────────────────

export const productGroups = [
  { id: 'dryfruit', label: 'Dryfruit Sweets' },
  { id: 'diwali', label: 'Diwali Specials' },
  { id: 'ganesh', label: 'Ganesh Chaturthi' },
  { id: 'navratri', label: 'Navratri Specials' },
  { id: 'seasonal', label: 'Seasonal Favourites' },
];

const p = (id, name, group, price, opts = {}) => ({
  id,
  name,
  group,
  price,
  samplePrice: false,
  image: `/images/products/${opts.single ? id : `${id}-1`}.webp`,
  image2: opts.single ? null : `/images/products/${id}-2.webp`,
  ...opts,
});

export const products = [
  p('almond-ball', 'Almond Ball', 'dryfruit', 500),
  p('almond-bite', 'Almond Bite', 'dryfruit', 750),
  p('anjeer-gulab', 'Anjeer Gulab', 'dryfruit', 550),
  p('kaju-kalash', 'Kaju Kalash', 'diwali', 500),
  p('kaju-gujiya', 'Kaju Gujiya', 'diwali', 750),
  p('kaju-honey-bhog', 'Kaju Honey Bhog', 'diwali', 850),
  p('anjeer-patra', 'Anjeer Patra', 'diwali', 650),
  p('kaju-modak', 'Kaju Modak', 'ganesh', 500),
  p('kesar-modak', 'Kesar Modak', 'ganesh', 500),
  p('khoya-modak', 'Khoya Modak', 'ganesh', 500),
  p('bundi-modak', 'Bundi Modak', 'ganesh', 500),
  p('rock-salt-makhana', 'Rock Salt Makhana', 'navratri', 350, { single: true }),
  p('pudina-makhana', 'Pudina Makhana', 'navratri', 350, { single: true }),
  p('lemon-chilli-makhana', 'Lemon Chilli Makhana', 'navratri', 350, { single: true }),
  p('black-pepper-makhana', 'Black Pepper Makhana', 'navratri', 350, { single: true }),
  p('ragi-chipstix', 'Ragi Chipstix', 'navratri', 350, { single: true }),
  p('makhana-chips', 'Makhana Chips', 'navratri', 350, { single: true }),
  p('malai-ghewar', 'Malai Ghewar', 'seasonal', 450, { single: true }),
  p('maal-puda', 'Maal Puda', 'seasonal', 500, { single: true }),
  p('coconut-burfi', 'Coconut Burfi', 'seasonal', 350, { single: true }),
  p('chena-toast', 'Chena Toast', 'seasonal', 500, { single: true }),
];

// "From Our Kitchen to You": category names and images from the design.
// The design gives no category descriptions; these short lines are
// general copy and can be edited freely.
export const categories = [
  {
    id: 'dryfruit-sweets',
    name: 'Dryfruit Sweets',
    image: '/images/categories/dryfruit-sweets.webp',
    alt: 'Dry-fruit laddoos studded with nuts in a brass bowl',
    description: 'Rich sweets made with almonds, cashews, figs and pistachios.',
  },
  {
    id: 'indian-sweets',
    name: 'Indian Sweets',
    image: '/images/categories/indian-sweets.webp',
    alt: 'Squares of milk barfi in a brass bowl',
    description: 'Classic mithai made to time-tested family recipes.',
  },
  {
    id: 'diabetic-friendly',
    name: 'Diabetic Friendly Sweets',
    image: '/images/categories/diabetic-friendly.webp',
    alt: 'Diamond-cut sweets on a brass plate',
    description: 'A lighter range for those watching their sugar.',
  },
  {
    id: 'namkeen',
    name: 'Namkeen',
    image: '/images/categories/namkeen.webp',
    alt: 'A platter of round, crisp golden mathris',
    description: 'Crunchy, freshly made namkeens for tea-time.',
  },
  {
    id: 'bakery',
    name: 'Bakery',
    image: '/images/categories/bakery.webp',
    alt: 'Almond-topped cookies, freshly baked',
    description: 'Cookies, rusks and dry cakes, freshly baked.',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    image: '/images/categories/snacks.webp',
    alt: 'A bowl of roasted makhana',
    description: 'Mathris, chips and savoury bites for any time.',
  },
];

// Gifting page hampers (names and images from the design).
export const hampers = [
  {
    id: 'assorted-sweets',
    name: 'Assorted Sweets',
    image: '/images/gifting/assorted-sweets.webp',
    alt: 'Gift box of assorted Indian sweets',
    description: 'A curated mix of our favourite mithai in a festive box.',
    topic: 'Festive gift hampers',
  },
  {
    id: 'dry-fruit-boxes',
    name: 'Assorted Dry Fruit Boxes',
    image: '/images/gifting/dry-fruit-boxes.webp',
    alt: 'Premium gift box filled with assorted dry fruits',
    description: 'Premium dry fruits, elegantly packed for gifting.',
    topic: 'Festive gift hampers',
  },
  {
    id: 'curated-combos',
    name: 'Curated Combos',
    image: '/images/gifting/curated-combos.webp',
    alt: 'Gift combo of sweets, namkeen and bakery items',
    description: 'Sweets, namkeen and bakery treats, paired together.',
    topic: 'Festive gift hampers',
  },
  {
    id: 'corporate',
    name: 'Corporate Gifting',
    image: '/images/gifting/corporate.webp',
    alt: 'Branded corporate gift hampers',
    description: 'Bulk hampers with logo or message printing for teams and clients.',
    topic: 'Corporate gifting',
  },
  {
    id: 'wedding',
    name: 'Wedding Gifting',
    image: '/images/gifting/wedding.webp',
    alt: 'Decorated wedding sweet boxes',
    description: 'Theme-based boxes for shagun, favours and celebrations.',
    topic: 'Wedding gifting',
  },
];

// Testimonials as written in the design file.
export const testimonials = [
  {
    quote:
      'The Matar Long and Shahi Mixture are absolutely addictive. Fresh, crunchy, and perfectly spiced. Manoj Sweets has become a permanent part of our tea-time routine!',
    name: 'Anita Sharma, Delhi',
  },
  {
    quote:
      'Their mathris taste exactly like the ones my grandmother used to make. Simple, pure, and full of flavour. Highly recommended!',
    name: 'Rohit Arora, Chandigarh',
  },
  {
    quote:
      'We ordered 50 festive hampers for Diwali. Beautiful packaging, timely delivery, and absolutely delicious products. Our clients loved them!',
    name: 'Karishma & Co., Corporate Orders',
  },
  {
    quote:
      'Pista Kaju Cookies and Almond Biscotti are a must-try! My kids finish the entire box in one go. Top-quality bakery products.',
    name: 'Pooja Khurana, Panchkula',
  },
];
