import { business } from '../data/site.js';
import { WhatsappIcon } from './Icons.jsx';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-fab"
      href={business.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Manoj Sweets on WhatsApp (opens in a new tab)"
    >
      <WhatsappIcon width="36" height="36" />
    </a>
  );
}
