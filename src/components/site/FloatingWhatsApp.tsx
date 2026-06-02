export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/917396223903?text=Hi%2C%20I%20have%20a%20query%20about%20my%20order."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[color:var(--color-rose)]/40 animate-ping" />
      <span className="relative flex size-14 items-center justify-center rounded-full shadow-hover"
        style={{ background: "#25D366" }}>
        <svg viewBox="0 0 24 24" fill="white" className="size-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.116.554 4.103 1.523 5.824L.057 23.882l6.226-1.633A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.884 0-3.652-.49-5.191-1.349l-.371-.22-3.849 1.01.979-3.78-.242-.39A9.953 9.953 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      </span>
      {/* tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[color:var(--color-charcoal)] text-white text-xs font-serif px-3 py-1 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-card">
        Chat with us!
      </span>
    </a>
  );
}
