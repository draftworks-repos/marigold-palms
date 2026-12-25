import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/site';
import { buildWhatsAppHref } from '../utils/booking';
import { MarigoldMark } from './ResortMotifs';

export function Footer() {
  const waHref = buildWhatsAppHref(
    SITE_CONFIG.contacts.whatsappNumber,
    SITE_CONFIG.contacts.whatsappGeneralText
  );

  return (
    <footer className="bg-[#3A2530] text-[#FBF4E6] pt-16 sm:pt-24 pb-8 overflow-x-clip">
      <div className="gutter">
        {/* Top grid: intro, navigation, contacts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#FBF4E6]/18">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <MarigoldMark
                size={30}
                petalColor="#D9603B"
                centerColor="#F5DC8C"
                strokeColor="#FBF4E6"
              />
              <span className="font-script text-[2rem] text-[#F5DC8C] leading-none">
                Write soon
              </span>
            </div>
            <p className="text-[#FBF4E6]/80 text-[0.95rem] leading-relaxed max-w-md">
              {SITE_CONFIG.contacts.addressLine1},{' '}
              {SITE_CONFIG.contacts.addressLine2}. Quiet verandahs, warm lime
              walls, and unhurried coastal days.
            </p>
            <p className="text-xs text-[#FBF4E6]/60">
              {SITE_CONFIG.demoDisclaimer}
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-sans text-xs font-medium tracking-[0.14em] uppercase text-[#F6BE98]">
              Explore
            </h3>
            <ul className="flex flex-col gap-2.5 text-[0.95rem]">
              <li>
                <Link
                  to="/"
                  className="text-[#FBF4E6]/85 hover:text-[#F5DC8C] transition-colors"
                >
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#FBF4E6]/85 hover:text-[#F5DC8C] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3.5">
            <h3 className="font-sans text-xs font-medium tracking-[0.14em] uppercase text-[#F6BE98]">
              Contacts
            </h3>
            <div className="flex flex-col gap-2.5 text-[0.95rem]">
              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="inline-flex items-center gap-2.5 text-[#FBF4E6]/90 hover:text-[#F5DC8C] transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-[#D9603B]" strokeWidth={1.75} />
                Call to book · {SITE_CONFIG.contacts.phoneDisplay}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#FBF4E6]/90 hover:text-[#F5DC8C] transition-colors w-fit"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#D9603B]"
                  strokeWidth={1.75}
                />
                Chat with us
              </a>
              <a
                href={SITE_CONFIG.contacts.emailHref}
                className="inline-flex items-center gap-2.5 text-[#FBF4E6]/90 hover:text-[#F5DC8C] transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-[#D9603B]" strokeWidth={1.75} />
                {SITE_CONFIG.contacts.email}
              </a>
            </div>
            <p className="text-xs text-[#FBF4E6]/65 pt-1">
              {SITE_CONFIG.contacts.hours}
            </p>
          </div>
        </div>

        {/* Giant full-width wordmark */}
        <div className="py-8 sm:py-12 select-none overflow-hidden">
          <p
            className="font-display italic font-normal text-[#FBF4E6] text-center leading-[0.88] tracking-[-0.03em] whitespace-nowrap"
            style={{ fontSize: 'clamp(3.1rem, 11.4vw, 13.5rem)' }}
          >
            {SITE_CONFIG.brandName}
          </p>
        </div>

        {/* Quiet bottom line */}
        <div className="pt-5 border-t border-[#FBF4E6]/14 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FBF4E6]/65">
          <span>© 2026 {SITE_CONFIG.brandName}. Demo showcase website.</span>
          <span>
            Check-in {SITE_CONFIG.contacts.checkIn} · Check-out{' '}
            {SITE_CONFIG.contacts.checkOut}
          </span>
        </div>
      </div>
    </footer>
  );
}
