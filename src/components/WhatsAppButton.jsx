const message = 'Hello Sri Shiva Driving School! I would like to enquire about your driving lessons, fees, and available timings.';
const whatsappUrl = `https://wa.me/917356419798?text=${encodeURIComponent(message)}`;

export default function WhatsAppButton() {
  return <a
    className="whatsapp-button"
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Quick enquiry on WhatsApp with Sri Shiva Driving School (opens in a new tab)"
  >
    <span className="whatsapp-label"><strong>Quick enquiry</strong><span>Chat on WhatsApp</span></span>
    <span className="whatsapp-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor" width="29" height="29">
        <path d="M20.52 3.48A11.84 11.84 0 0 0 12.08 0C5.51 0 .16 5.35.16 11.92c0 2.1.55 4.15 1.59 5.96L.06 24l6.26-1.64a11.9 11.9 0 0 0 5.75 1.46h.01C18.65 23.82 24 18.47 24 11.9c0-3.18-1.24-6.17-3.48-8.42ZM12.08 21.8a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.88 9.88 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.45-4.45 9.88-9.95 9.88Zm5.44-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.09 4.48.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35Z"/>
      </svg>
    </span>
  </a>;
}
