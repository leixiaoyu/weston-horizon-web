import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import Container from './Container';
import Logo from './Logo';

export default async function Footer() {
  const tFooter = await getTranslations('Footer');
  const tSite = await getTranslations('Site');

  const navItems = [
    {label: tFooter('nav.home'), href: '/'},
    {label: tFooter('nav.about'), href: '/about'},
    {label: tFooter('nav.products'), href: '/products'},
    {label: tFooter('nav.contact'), href: '/contact'},
  ];

  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-brand-cream">
      <Container as="footer" className="py-16">
        {/* Three column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* Left: wordmark + tagline */}
          <div className="flex flex-col gap-4">
            <Logo className="h-8 w-auto brightness-0 invert" />
            <p className="text-sm text-brand-cream/70 max-w-xs leading-relaxed">
              {tSite('tagline')}
            </p>
          </div>

          {/* Middle: nav links + contact */}
          <div className="flex flex-col gap-4">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-brand-cream/70 hover:text-brand-cream transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              href={`mailto:${tFooter('contact.email')}`}
              className="text-sm text-brand-teal hover:text-brand-cream transition-colors mt-2"
            >
              {tFooter('contact.email')}
            </a>
          </div>

          {/* Right: three-entity lines */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-widest text-brand-cream/50 mb-1">
              Our Group
            </p>
            <div className="flex flex-col gap-2 text-sm text-brand-cream/70">
              <span>Heyi Industrial · Dongguan, China</span>
              <span>Yukon Horizon · Hong Kong</span>
              <span>Weston Horizon LLC · United States</span>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-12 pt-8 border-t border-brand-cream/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-brand-cream/50">
            © {year} Weston Horizon LLC. {tFooter('rights')}
          </p>
          <p className="text-xs text-brand-cream/40">
            {tFooter('legal')}
          </p>
        </div>
      </Container>
    </footer>
  );
}
