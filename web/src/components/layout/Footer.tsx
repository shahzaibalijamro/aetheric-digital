import Link from "next/link";

const serviceLinks = [
  { label: "Strategy", href: "/services" },
  { label: "Design", href: "/services" },
  { label: "Development", href: "/services" },
  { label: "Marketing", href: "/services" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Process", href: "/#process" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookies" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--outline-variant)]">
      <div className="max-w-[1320px] mx-auto text-center px-[24px] md:px-[40px] py-[64px] grid grid-cols-1 md:grid-cols-4 gap-[48px]">
        {/* Brand */}
        <div className="flex flex-col gap-[16px] items-center">
          <Link href="/" className="flex items-center gap-[8px]">
            <div className="w-[32px] h-[32px] rounded-[8px] bg-gradient-to-r from-[#2e5bff] to-[#571bc1] flex items-center justify-center">
              <span className="text-white font-[family-name:var(--font-sora)] font-bold text-[16px]">A</span>
            </div>
            <span className="font-[family-name:var(--font-sora)] font-bold text-[18px] text-[var(--on-surface)]">
              Aetheric
            </span>
          </Link>
          <p className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)] leading-[1.6]">
            Crafting high-performance digital experiences for tech-forward enterprises.
          </p>
          <div className="flex gap-[16px] mt-[8px]">
            {/* Twitter/X */}
            <a href="#" className="text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors">
              <svg className="w-[20px] h-[20px] fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors">
              <svg className="w-[20px] h-[20px] fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors">
              <svg className="w-[20px] h-[20px] fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h6 className="text-[var(--on-surface)] font-bold mb-[16px] font-[family-name:var(--font-inter)] text-[16px]">Services</h6>
          <ul className="flex flex-col gap-[8px]">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)] hover:text-[var(--secondary)] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h6 className="text-[var(--on-surface)] font-bold mb-[16px] font-[family-name:var(--font-inter)] text-[16px]">Company</h6>
          <ul className="flex flex-col gap-[8px]">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)] hover:text-[var(--secondary)] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h6 className="text-[var(--on-surface)] font-bold mb-[16px] font-[family-name:var(--font-inter)] text-[16px]">Legal</h6>
          <ul className="flex flex-col gap-[8px]">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)] hover:text-[var(--secondary)] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[rgba(67,70,86,0.1)]">
        <div className="max-w-[1320px] mx-auto px-[24px] md:px-[40px] py-[16px] flex flex-col md:flex-row justify-between items-center gap-[16px]">
          <div className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)]">
            &copy; {new Date().getFullYear()} Aetheric Digital Agency. All rights reserved.
          </div>
          <div className="flex gap-[16px] text-[var(--on-surface-variant)]">
            <span className="cursor-pointer hover:text-[var(--primary)]">🌐</span>
            <span className="cursor-pointer hover:text-[var(--primary)]">🛡️</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
