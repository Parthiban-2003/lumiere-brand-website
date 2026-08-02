import React from "react";
import { ArrowUpRight } from "lucide-react";

const socials = [
  { name: "Instagram", href: "#" },
  { name: "Facebook", href: "#" },
  { name: "Pinterest", href: "#" },
];

const phonenumber = "+91 9876543210";
const email = "hello@webtecjhy.com";
const address = "Kovil West, Tamil Nadu, India";
const workingHours = "Mon–Sat · 10am–8pm";
const currentYear = new Date().getFullYear();
const name = "Webtechky";

export default React.memo(function Footer() {
  return (
    <footer className="relative border-t border-white/10 pt-24 pb-10 px-6 lg:px-10 bg-ink">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border border-gold/40 flex items-center justify-center">
                <span className="font-display text-gold text-sm tracking-wider">
                  AV
                </span>
              </div>
              <span className="font-display text-xl tracking-[0.35em] text-white">
                Webtecjhy
              </span>
            </div>
            <p className="text-white/50 max-w-sm leading-relaxed text-sm">
              Premium handcrafted photo frames — preserving your memories in
              gold, wood, glass & light since {currentYear}.
            </p>
            <div className="flex gap-3 mt-8">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-gold hover:text-gold transition-all text-white/60 text-xs tracking-wider"
                >
                  {s.name[0]}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.3em] text-gold mb-6">
              EXPLORE
            </div>
            <ul className="space-y-3 text-white/60 text-sm">
              {[
                "Home",
                "About",
                "Products",
                "Gallery",
                "Services",
                "Contact",
              ].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="hover:text-gold transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.3em] text-gold mb-6">
              CONTACT
            </div>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>{phonenumber}</li>
              <li>{email}</li>
              <li>{address}</li>
              <li>{workingHours}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-[10px] text-white/40 tracking-[0.2em]">
          <div>© {currentYear} {name} · ALL RIGHTS RESERVED</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">
              Privacy
            </a>
            <a href="#" className="hover:text-gold">
              Terms
            </a>
            <a
              href="#home"
              className="hover:text-gold inline-flex items-center gap-1"
            >
              Back to top <ArrowUpRight size={10} />
            </a>
          </div>
        </div>

        <div className="flex gap-6">
          <a href="/privacy" className="hover:text-gold">
            Privacy Policy
          </a>
          <a href="/terms" className="hover:text-gold">
            Terms of Service
          </a>
          <a
            href="#home"
            className="hover:text-gold inline-flex items-center gap-1"
          >
            Back to top <ArrowUpRight size={10} />
          </a>
        </div>
      </div>
    </footer>
  );
});
