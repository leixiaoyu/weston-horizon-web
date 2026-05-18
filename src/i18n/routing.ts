import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'zh-CN'],
  defaultLocale: 'en',
  // Always show locale prefix in URL (required pattern for static export
  // since we cannot use middleware to detect locale at request time).
  localePrefix: 'always',
});
