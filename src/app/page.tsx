import {redirect} from 'next/navigation';
import {routing} from '@/i18n/routing';

// Root path: redirect to default locale.
// In static export, Next.js emits an HTML file with a meta-refresh + JS redirect.
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`);
}
