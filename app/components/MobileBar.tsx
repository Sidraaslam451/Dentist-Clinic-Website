export default function MobileBar({
  phone,
  whatsapp,
}: {
  phone?: string;
  whatsapp?: string;
}) {
  const whatsappNumber = whatsapp?.replace(/\D/g, "");

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-line bg-surface px-3 pt-3 md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      {phone && (
        <a
          href={`tel:${phone}`}
          className="flex-1 rounded-full border-2 border-accent py-3 text-center font-semibold text-accent"
        >
          Call
        </a>
      )}
      {whatsappNumber && (
        <a
          href={`https://wa.me/${whatsappNumber}`}
          className="flex-1 rounded-full border-2 border-accent py-3 text-center font-semibold text-accent"
        >
          WhatsApp
        </a>
      )}
      <a
        href="#contact"
        className="flex-1 rounded-full bg-brand py-3 text-center font-semibold text-white"
      >
        Book
      </a>
    </div>
  );
}