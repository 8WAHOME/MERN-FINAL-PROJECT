import React from "react";
import { Link } from "react-router-dom";

// Set these when your Privacy, Terms and Support pages exist (a route like "/privacy",
// or a full URL such as "mailto:support@yourdomain.com"). "#" keeps the current page.
const LEGAL_LINKS = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Support", href: "#" },
];

const MARKETPLACE_LINKS = [
  { label: "Browse listings", to: "/browse" },
  { label: "Sell or donate an item", to: "/create" },
  { label: "My dashboard", to: "/dashboard" },
];

const linkClass = "text-sm text-slate-400 hover:text-emerald-400 transition-colors";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-bold text-sm flex items-center justify-center">
                RB
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Rummage<span className="text-emerald-400">Bazaar</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-xs">
              A community marketplace to buy, sell and donate second-hand goods, so more things get used and less ends up as waste.
            </p>
          </div>

          {/* Marketplace */}
          <nav aria-label="Marketplace">
            <h3 className="text-sm font-semibold text-white">Marketplace</h3>
            <ul className="mt-4 space-y-3">
              {MARKETPLACE_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Legal and support">
            <h3 className="text-sm font-semibold text-white">Help and legal</h3>
            <ul className="mt-4 space-y-3">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={linkClass}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} <span className="font-medium text-slate-300">RummageBazaar</span>. All rights reserved.
          </p>
          <p>Promoting reuse. Supporting SDG 12: responsible consumption and production.</p>
        </div>
      </div>
    </footer>
  );
}
