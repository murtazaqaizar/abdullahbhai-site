import type { Metadata } from 'next';
import { MessageCircle } from 'lucide-react';
import { waLink } from '@/data/business';

export const metadata: Metadata = {
  title: 'Warranty and returns | Abdullah Bhai & Sons',
  description: 'How warranty claims, checking on delivery and returns work at Abdullah Bhai & Sons.',
};

// DRAFT policy for the owner to approve. Every rule below is a proposal, not a confirmed term.
const SECTIONS = [
  {
    h: 'Check on delivery',
    p: 'Open the parcel in front of the rider and check the tool runs. If anything is missing or damaged, tell the rider and message us the same day with a photo.',
  },
  {
    h: 'Manufacturer warranty',
    p: 'INGCO, TOTAL, WADFOW and FIXTEC machines carry the brand’s own warranty. Keep your order number and the box. Bring or send the tool to the shop and we handle the claim with the brand.',
  },
  {
    h: 'Returns and exchanges',
    p: 'An unused tool in its original box can be exchanged. Message us first with your order number so we can confirm before you send it back.',
  },
  {
    h: 'What is not covered',
    p: 'Wear parts such as blades, bits, discs and brushes, and damage from misuse, wrong voltage or opening the machine.',
  },
];

export default function WarrantyPage() {
  return (
    <section className="gold-wrap py-10 sm:py-12">
      <h1 className="gold-display text-4xl font-extrabold uppercase">Warranty and returns</h1>
      <p className="mt-2 rounded-lg border border-[#f5b301] bg-[#fffbeb] px-4 py-3 text-sm font-semibold text-[#92400e]">
        Draft for the shop owner to approve. Final terms may change.
      </p>
      <div className="mt-8 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <div key={s.h}>
            <h2 className="text-lg font-extrabold">{s.h}</h2>
            <p className="mt-2 max-w-[60ch] text-[#334155]">{s.p}</p>
          </div>
        ))}
      </div>
      <a href={waLink('Assalam o Alaikum, I have a warranty / return question about order:')} target="_blank" rel="noopener noreferrer" className="abs-btn mt-10 inline-flex h-12 items-center gap-2 rounded-lg bg-[#15803d] px-6 text-sm font-bold text-white hover:bg-[#166534]">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Ask about a warranty claim
      </a>
    </section>
  );
}
