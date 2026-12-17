import { MessageCircle } from 'lucide-react';
import { TrackedAnchor } from '@/components/analytics/TrackedLink';

const whatsappMessage = encodeURIComponent(
  'Hello Software Lab, I would like my free 3-minute AI Visibility & Local SEO audit.',
);

export default function FloatingAuditCta() {
  return (
    <TrackedAnchor
      href={`https://wa.me/919870871386?text=${whatsappMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Software Lab on WhatsApp"
      title="Chat on WhatsApp"
      eventName="whatsapp_click"
      eventParams={{ location: 'floating_cta' }}
      className="fixed bottom-4 right-4 z-40 inline-flex size-12 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg shadow-blue-950/30 ring-2 ring-white/25 transition-all hover:scale-105 hover:bg-[#1D4ED8]"
    >
      <MessageCircle aria-hidden="true" className="size-5" />
    </TrackedAnchor>
  );
}
