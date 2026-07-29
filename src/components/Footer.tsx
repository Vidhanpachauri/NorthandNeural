import { useState } from 'react';

const MAILTO = `mailto:hello.northandneural@gmail.com`;

interface FooterProps {
  navigate: (page: 'home' | 'about' | 'faq' | 'legal' | 'terms') => void;
}

export default function Footer({ navigate }: FooterProps) {
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'North & Neural AI',
      text: 'A marketplace of 20+ done-for-you AI services — delivered by elite AI teams.',
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // user dismissed share sheet — no action needed
    }
  };

  const links = {
    Services: [
      { label: 'Social Media & Content', href: '#services' },
      { label: 'Websites & Digital Presence', href: '#services' },
      { label: 'Design & Branding', href: '#services' },
      { label: 'Business Research & Strategy', href: '#services' },
      { label: 'Automation & Productivity', href: '#services' },
      { label: 'Video & Multimedia', href: '#services' },
    ],
    Company: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Pricing', href: '#pricing' },
    ],
    Contact: [
      { label: 'hello.northandneural@gmail.com', href: MAILTO },
    ],
  };

  return (
    <footer className="relative border-t border-base pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <button onClick={() => navigate('home')} className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg btn-gradient flex items-center justify-center">
                <i className="fa-solid fa-brain text-white text-sm"></i>
              </div>
              <span className="font-bold text-base text-base tracking-tight">
                North & Neural <span className="text-gradient">AI</span>
              </span>
            </button>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              A marketplace of 20+ done-for-you AI services — from brand identities to automation systems — delivered by elite AI teams. Place an order. Receive the finished deliverable. No back-and-forth freelancing.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-base font-semibold text-sm mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted hover:text-base text-sm transition-colors duration-200 break-all"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Extra links row */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 pb-8 border-b border-base">
          <button
            onClick={() => navigate('faq')}
            className="text-muted hover:text-base text-sm transition-colors duration-200"
          >
            FAQ
          </button>
          <button
            onClick={() => navigate('legal')}
            className="text-muted hover:text-base text-sm transition-colors duration-200"
          >
            Terms &amp; Refund Policy
          </button>
          <button
            onClick={() => navigate('terms')}
            className="text-muted hover:text-base text-sm transition-colors duration-200"
          >
            Terms &amp; Conditions
          </button>
          <button
            onClick={() => navigate('about')}
            className="text-muted hover:text-base text-sm transition-colors duration-200"
          >
            About
          </button>
          <button
            onClick={handleShare}
            className="text-muted hover:text-base text-sm transition-colors duration-200 flex items-center gap-1.5"
            aria-label="Share this site"
          >
            <i className="fa-solid fa-share-nodes text-xs"></i>
            {copied ? 'Copied!' : 'Share'}
          </button>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p className="text-muted text-xs">
              © {year} North & Neural AI. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <a href={MAILTO} className="text-muted hover:text-base transition-colors" aria-label="Email">
              <i className="fa-solid fa-envelope text-sm"></i>
            </a>
            <a href="https://youtube.com/@northneuralai?si=lSb9ythqW7lCf1k3" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-base transition-colors" aria-label="YouTube">
              <i className="fa-brands fa-youtube text-sm"></i>
            </a>
            <a href="https://x.com/northandneural" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-base transition-colors" aria-label="X">
              <i className="fa-brands fa-x-twitter text-sm"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
