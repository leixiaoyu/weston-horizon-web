import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import Container from './Container';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import MobileNav from './MobileNav';

export default async function Header() {
  const t = await getTranslations('Nav');

  const navItems = [
    {label: t('home'), href: '/'},
    {label: t('about'), href: '/about'},
    {label: t('products'), href: '/products'},
    {label: t('contact'), href: '/contact'},
  ];

  return (
    <header className="sticky top-0 z-40 bg-brand-cream border-b border-brand-gray shadow-[0_2px_6px_rgba(23,48,84,0.04)]">
      <Container className="flex items-center justify-between gap-8 py-4 sm:py-5">
        {/* Logo */}
        <Link href="/" aria-label="Weston Horizon — home" className="shrink-0">
          <Logo className="h-16 sm:h-24 md:h-28 w-auto" priority />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] text-brand-slate hover:text-brand-navy transition-colors font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <MobileNav items={navItems} />
        </div>
      </Container>
    </header>
  );
}
