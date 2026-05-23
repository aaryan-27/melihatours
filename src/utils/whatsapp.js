export const BRAND = {
  name: 'Meliha Tour & Travels',
  phone: '6005774054',
  phoneFormatted: '+91 60057 74054',
  whatsapp: '916005774054',
  email: 'hello@melihatours.com',
  instagram: 'https://www.instagram.com/meliha_tour.n.travel/',
  instagramFounder: 'https://www.instagram.com/ox_mehraj_wani_/',
  address: 'Dal Lake, Srinagar, Kashmir 190001',
  tagline: 'Crafted Kashmir Journeys',
};

export const sendToWhatsApp = ({
  name = '',
  phone = '',
  date = '',
  destination = '',
  travelers = '',
  message = '',
  package: pkg = '',
} = {}) => {
  const lines = [`Hello Meliha Tour & Travels,`, ``];
  if (name) lines.push(`Name: ${name}`);
  if (phone) lines.push(`Phone: ${phone}`);
  if (date) lines.push(`Travel Date: ${date}`);
  if (destination) lines.push(`Destination: ${destination}`);
  if (pkg) lines.push(`Package: ${pkg}`);
  if (travelers) lines.push(`Travelers: ${travelers}`);
  if (message) lines.push(``, `Message: ${message}`);
  lines.push(``, `Sent via melihatours.com`);
  const text = encodeURIComponent(lines.join('\n'));
  window.open(`https://wa.me/${BRAND.whatsapp}?text=${text}`, '_blank');
};

export const quickWhatsApp = (text) => {
  const message = text || `Hello Meliha Tour & Travels, I'd love to know more about your Kashmir packages.`;
  window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
};

export const callNow = () => {
  window.location.href = `tel:+91${BRAND.phone}`;
};
