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
    <header className="sticky top-0 z-40 bg-brand-cream border-b border-brand-gray">
      <Container className="flex items-center justify-between h-16 relative">
        {/* Logo */}
        <Link href="/" aria-label="Weston Horizon — home">
          <Logo className="h-9 sm:h-10 w-auto" priority />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-brand-slate hover:text-brand-navy transition-colors font-medium"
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
