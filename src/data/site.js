// ─────────────────────────────────────────────────────────────
// Business & contact details. Edit this file to update them.
// Values marked "from design" were taken from the supplied Figma
// file. Anything set to null is unknown and shows as a labelled
// placeholder (and its link stays disabled) until you fill it in.
// ─────────────────────────────────────────────────────────────

export const business = {
  name: 'Manoj Sweets',
  tagline: 'Sweet moments forever',

  // from design (contact page)
  phoneDisplay: '+91-70871 07370',
  phoneHref: 'tel:+917087107370',
  whatsappHref: 'https://wa.me/917087107370',
  email: 'manojsweetsbathinda@gmail.com',
  hours: 'Monday – Sunday: 9:00 AM – 7:00 PM',
  responseTime: 'Orders and product support replies typically within 24–48 hours.',
  address: 'E-56, Old Inds. Area, ITI Chowk, Mansa Road, Bathinda (Pb.)',

  outlets: [
    'Dhobi Bazar, Bathinda (Punjab)',
    'Goniana Road, Near Petals Creations, Bathinda (Punjab)',
  ],

  // A Google Maps search for the head-office address. Replace with
  // the business's own Google Maps place link when available.
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Manoj Sweets, E-56, Old Industrial Area, ITI Chowk, Mansa Road, Bathinda, Punjab'),
};

// The design shows these icons but supplies no URLs.
// Add each profile URL to enable its link.
export const socials = [
  { id: 'instagram', label: 'Instagram', href: null },
  { id: 'facebook', label: 'Facebook', href: null },
  { id: 'linkedin', label: 'LinkedIn', href: null },
  { id: 'youtube', label: 'YouTube', href: null },
];

// Enquiry form delivery. Without an endpoint the form runs in demo
// mode. Set VITE_ENQUIRY_ENDPOINT in a .env file to send real
// enquiries: a Google Apps Script web app URL (saves to a Google
// Sheet, see scripts/google-sheet-enquiry.gs) or a Formspree/Getform
// URL or your own API (JSON POST).
export const enquiryEndpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT || null;

export const enquiryTopics = [
  'General enquiry',
  'Product order',
  'Festive gift hampers',
  'Corporate gifting',
  'Wedding gifting',
  'Bulk / custom order',
  'Feedback',
];

export const nav = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#products', label: 'Our Products' },
  { href: '#gifting', label: 'Gifting' },
  { href: '#contact', label: 'Contact Us' },
];
