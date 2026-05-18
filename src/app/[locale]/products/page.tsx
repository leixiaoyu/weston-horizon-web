import {getTranslations, setRequestLocale} from 'next-intl/server';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function ProductsPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Products');

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-brand-navy md:text-5xl">
          {t('title')}
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-700">{t('intro')}</p>
      </section>
    </main>
  );
}
