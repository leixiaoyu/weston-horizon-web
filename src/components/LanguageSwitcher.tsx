'use client';

import {usePathname, useRouter} from '@/i18n/navigation';
import {useLocale} from 'next-intl';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const targetLocale = locale === 'en' ? 'zh-CN' : 'en';
  const label = locale === 'en' ? '中文' : 'English';

  function handleSwitch() {
    router.push(pathname, {locale: targetLocale});
  }

  return (
    <button
      onClick={handleSwitch}
      className="text-sm text-brand-slate hover:text-brand-teal transition-colors cursor-pointer"
      aria-label={`Switch language to ${label}`}
    >
      {label}
    </button>
  );
}
