import { ExternalLink, Phone } from 'lucide-react';
import { OUTLETS } from '../data/oskData';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t-2 border-[#161210] bg-[#F2ECE1] text-[#574E46]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-[#161210]">
              OSK BURGERS
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#574E46]">
              Authentic high-heat smash burgers, crispy Frygers, and cold-brewed coffee crafted
              daily in Guwahati. Originally founded as One Stop Kitchen in 2017.
            </p>
            <p className="mt-4 text-xs text-[#574E46]/80">
              A unit of OSK Food &amp; Technology Pvt. Ltd.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#161210]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-[#C8321B] transition-colors cursor-pointer"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('menu');
                  }}
                  className="hover:text-[#C8321B] transition-colors cursor-pointer"
                >
                  Full Smash Menu
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('story');
                  }}
                  className="hover:text-[#C8321B] transition-colors cursor-pointer"
                >
                  Our Story &amp; Technique
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-[#C8321B] transition-colors cursor-pointer"
                >
                  Book a Table / Party Order
                </a>
              </li>
            </ul>
          </div>

          {/* Outlets Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#161210]">
              Guwahati Burger Joints
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {OUTLETS.map((outlet) => (
                <div key={outlet.id} className="space-y-1.5 text-sm">
                  <p className="font-bold text-[#161210]">{outlet.shortName}</p>
                  <p className="text-xs leading-relaxed text-[#574E46]">{outlet.address}</p>
                  <p className="text-xs font-semibold tabular-nums text-[#C8321B]">
                    {outlet.hours}
                  </p>
                  <a
                    href={outlet.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#161210] hover:text-[#C8321B] transition-colors"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#E2D9CA] pt-5 text-sm">
              <a
                href="tel:+918473809256"
                className="inline-flex items-center gap-2 font-bold tabular-nums text-[#161210] hover:text-[#C8321B] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#C8321B]" aria-hidden="true" />
                <span>+91 84738 09256</span>
              </a>
              <span className="text-xs font-medium text-[#574E46]">
                Average spend ₹500–₹600 for two
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E2D9CA] pt-6 text-xs text-[#574E46] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} OSK Food &amp; Technology Pvt. Ltd. Guwahati, Assam.</p>
          <p className="font-semibold text-[#161210]">oskburgers.com</p>
        </div>
      </div>
    </footer>
  );
}
