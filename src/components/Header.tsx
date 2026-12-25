import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/site';
import { MarigoldMark } from './ResortMotifs';

interface HeaderProps {
  onOpenMenu: () => void;
}

export function Header({ onOpenMenu }: HeaderProps) {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBF4E6]/95 backdrop-blur-sm border-b border-[#3A2530]/15">
      <div className="gutter h-[68px] md:h-[76px] flex items-center justify-between gap-4 md:gap-8">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          aria-label="Marigold Palms home"
        >
          <MarigoldMark
            size={28}
            className="transition-transform duration-500 ease-out group-hover:rotate-45"
          />
          <span className="font-display text-[1.25rem] md:text-[1.45rem] font-medium tracking-[-0.02em] text-[#3A2530]">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Centre: Navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.to ||
              (link.to === '/stays' && pathname.startsWith('/stays/'));
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className="nav-link-underline text-[0.95rem] font-medium text-[#3A2530] hover:text-[#D9603B] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Book CTA + Menu Button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Link
            to="/contact#request-booking"
            className="inline-flex items-center justify-center rounded-[6px] bg-[#D9603B] hover:bg-[#BA4A28] text-[#FBF4E6] text-[0.875rem] font-medium px-4 sm:px-5 h-10 transition-colors whitespace-nowrap shrink-0"
          >
            Book
          </Link>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            className="inline-flex items-center gap-2 rounded-[6px] border border-[#3A2530]/25 hover:border-[#3A2530] hover:bg-[#3A2530]/5 text-[#3A2530] h-10 px-3 sm:px-4 text-[0.875rem] font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Menu className="w-4 h-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
