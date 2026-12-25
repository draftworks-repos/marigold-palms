import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/site';
import { ASSETS } from '../data/resortData';
import { buildWhatsAppHref } from '../utils/booking';
import { PostcardImage } from './PostcardImage';
import { MarigoldMark } from './ResortMotifs';

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

const DRAWER_LINKS = [
  { label: 'Home', to: '/' },
  ...NAV_LINKS,
];

/**
 * Right-side overlay navigation drawer on all screen sizes.
 * Fixed overlay so opening never shifts the underlying page.
 */
export function MenuDrawer({ open, onClose }: MenuDrawerProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const waHref = buildWhatsAppHref(
    SITE_CONFIG.contacts.whatsappNumber,
    SITE_CONFIG.contacts.whatsappGeneralText
  );

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-250 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu backdrop"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
        className="absolute inset-0 bg-[#3A2530]/55 backdrop-blur-[2px] border-0 w-full h-full"
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`absolute top-0 right-0 bottom-0 w-full max-w-[500px] bg-[#FBF4E6] text-[#3A2530] border-l border-[#3A2530]/15 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 sm:p-8 flex flex-col gap-6">
          {/* Top bar */}
          <div className="flex items-center justify-between pb-5 border-b border-[#3A2530]/15">
            <Link
              to="/"
              onClick={onClose}
              tabIndex={open ? 0 : -1}
              className="flex items-center gap-2.5"
            >
              <MarigoldMark size={26} />
              <span className="font-display text-xl font-medium">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              tabIndex={open ? 0 : -1}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#3A2530]/20 hover:bg-[#3A2530] hover:text-[#FBF4E6] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>

          {/* Large italic links */}
          <nav aria-label="Drawer navigation" className="flex flex-col">
            {DRAWER_LINKS.map((link, idx) => {
              const isActive =
                link.to === '/'
                  ? pathname === '/'
                  : pathname === link.to || pathname.startsWith(`${link.to}/`);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  tabIndex={open ? 0 : -1}
                  className="group flex items-baseline justify-between py-3.5 border-b border-[#3A2530]/12 transition-colors hover:border-[#D9603B]"
                >
                  <span
                    className={`font-display italic text-[2.25rem] sm:text-[2.75rem] leading-[1.05] transition-colors ${
                      isActive
                        ? 'text-[#D9603B]'
                        : 'text-[#3A2530] group-hover:text-[#D9603B]'
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="flex items-center gap-2 text-xs text-[#725563] tabular-nums">
                    0{idx + 1}
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* One featured photo */}
          <div className="pt-2">
            <PostcardImage
              src={ASSETS.story_small}
              alt="Morning light at Marigold Palms courtyard"
              aspectClass="aspect-[16/10]"
              sizes="460px"
              tint="#F6BE98"
            />
            <p className="mt-2.5 text-xs text-[#725563]">
              {SITE_CONFIG.region} · {SITE_CONFIG.contacts.hours}
            </p>
          </div>
        </div>

        {/* Bottom contact actions: Call and Chat */}
        <div className="p-6 sm:p-8 pt-5 border-t border-[#3A2530]/15 bg-[#F3E9D2]/60 flex flex-col gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={SITE_CONFIG.contacts.phoneHref}
              tabIndex={open ? 0 : -1}
              className="inline-flex items-center justify-center gap-2 h-12 rounded-[6px] bg-[#3A2530] hover:bg-[#563B48] text-[#FBF4E6] text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4" strokeWidth={1.75} />
              Call to book
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="inline-flex items-center justify-center gap-2 h-12 rounded-[6px] border border-[#3A2530]/30 hover:border-[#D9603B] hover:text-[#D9603B] text-[#3A2530] text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
              Chat with us
            </a>
          </div>
          <p className="text-xs text-[#725563] text-center">
            {SITE_CONFIG.contacts.phoneDisplay} · {SITE_CONFIG.contacts.email}
          </p>
        </div>
      </aside>
    </div>
  );
}
