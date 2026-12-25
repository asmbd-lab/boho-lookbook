import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import type { ActiveRoute } from '../types/catalog';
import {
  BOHO_DISPLAY_PHONE,
  BOHO_EMAIL,
  BOHO_STORE_URL,
  BOHO_WHATSAPP_NUMBER,
} from '../utils/catalog';

interface FooterProps {
  onNavigate: (route: ActiveRoute) => void;
  totalProducts: number;
}

export function Footer({ onNavigate, totalProducts }: FooterProps) {
  return (
    <footer className="border-t border-[#D8C3A5]/15 bg-[#0F0F11]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Colophon */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('cover')}
              className="font-serif text-3xl tracking-[0.24em] text-[#F2EFE9] transition-colors hover:text-[#D8C3A5]"
            >
              BOHO<span className="ml-1 text-sm align-super font-sans text-[#D8C3A5]">™</span>
            </button>
            <p className="mt-4 max-w-md font-serif text-lg italic leading-relaxed text-[#9E988E]">
              “Earthy designs for a slower life.” An editorial lookbook archiving{' '}
              {totalProducts} handcrafted earthenware vessels, terracotta lamps, and
              woven ceiling pendants shaped by artisans in Bangladesh.
            </p>
            <a
              href={BOHO_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 border-b border-[#D8C3A5]/40 pb-1 font-sans text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5] transition-colors hover:border-[#D8C3A5] hover:text-[#F2EFE9]"
            >
              Visit Official Store
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>

          {/* Issue 03 Index */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#D8C3A5]">
              Issue 03 · Chapters
            </h3>
            <ul className="mt-5 space-y-3">
              {(
                [
                  { id: 'cover', label: 'Issue Cover' },
                  { id: 'earthenware', label: '01 · Earthenware & Pottery' },
                  { id: 'orah', label: '02 · ORAH Terracotta Lamps' },
                  { id: 'rayaa', label: '03 · RAYAA Pendant Lights' },
                  { id: 'journal', label: 'Editorial Journal' },
                ] as { id: ActiveRoute; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="font-sans text-[11px] font-light tracking-[0.12em] text-[#9E988E] transition-colors hover:text-[#F2EFE9]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studios & Concierge */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#D8C3A5]">
              Direct Concierge & Studios
            </h3>
            <div className="mt-5 space-y-4 font-sans text-[11px] font-light leading-relaxed text-[#9E988E]">
              <a
                href={`https://wa.me/${BOHO_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-[#F2EFE9]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D8C3A5] shrink-0" strokeWidth={1.4} />
                <span className="tabular-nums">{BOHO_DISPLAY_PHONE} · WhatsApp Inquiries</span>
              </a>
              <a
                href={`mailto:${BOHO_EMAIL}`}
                className="flex items-center gap-3 transition-colors hover:text-[#F2EFE9]"
              >
                <Mail className="h-3.5 w-3.5 text-[#D8C3A5] shrink-0" strokeWidth={1.4} />
                <span>{BOHO_EMAIL}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-3.5 w-3.5 text-[#D8C3A5] shrink-0" strokeWidth={1.4} />
                <div>
                  <p className="text-[#F2EFE9]/85">Dhaka Studio</p>
                  <p>2 Paribagh, Priyo Prangon, Shahbagh, Dhaka 1000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-3.5 w-3.5 text-[#D8C3A5] shrink-0" strokeWidth={1.4} />
                <div>
                  <p className="text-[#F2EFE9]/85">Cox’s Bazar Studio</p>
                  <p>Bara Chara / Hatchery Zone, Marine Drive</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#D8C3A5]/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#9E988E]/70">
            © {new Date().getFullYear()} BOHO · Bangladesh · All Rights Reserved
          </p>
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#9E988E]/70">
            All Prices in Bangladeshi Taka (BDT)
          </p>
        </div>
      </div>
    </footer>
  );
}
