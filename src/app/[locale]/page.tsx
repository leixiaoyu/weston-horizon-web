import {setRequestLocale} from 'next-intl/server';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function HomePage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Home');

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-5xl px-6 py-24">
        <p className="text-sm font-medium uppercase tracking-wider text-brand-teal">
          {t('heroEyebrow')}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-navy md:text-6xl">
          {t('heroTitle')}
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-700">
          {t('heroSubtitle')}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/products"
            className="rounded-md bg-brand-navy px-6 py-3 text-white hover:bg-brand-navy/90"
          >
            {t('heroPrimaryCta')}
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-brand-navy px-6 py-3 text-brand-navy hover:bg-brand-navy/5"
          >
            {t('heroSecondaryCta')}
          </Link>
        </div>
      </section>
    </main>
  );
}
