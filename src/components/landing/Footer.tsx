import { Link } from 'react-router-dom';
import { Dumbbell, Heart } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Calculator', href: '#', external: false },
    { label: 'Pricing', href: '/pricing', external: false },
    { label: 'Workout Plans', href: '#', external: false },
    { label: 'Meal Planning', href: '#', external: false },
  ],
  resources: [
    { label: 'Science', href: '#science-principles', external: false },
    { label: 'How It Works', href: '#', external: false },
    { label: 'Success Stories', href: '#', external: false },
  ],
  legal: [
    { label: 'Privacy', href: '#', external: false },
    { label: 'Terms', href: '#', external: false },
  ],
};


export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-secondary/30">
      <div className="container px-4 mx-auto py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary/15 border border-primary/25">
                <Dumbbell className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight">SmartGain</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Intelligent weight gain planning powered by science-backed nutrition and adaptive
              workout algorithms.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold font-display uppercase tracking-wider mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/') ? (
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold font-display uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold font-display uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} SmartGain. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            Built for healthier gains with
            <Heart className="w-3.5 h-3.5 text-primary fill-primary/30" />
          </p>
        </div>
      </div>
    </footer>
  );
}
