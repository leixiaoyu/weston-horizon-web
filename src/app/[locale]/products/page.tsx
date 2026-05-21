import {getTranslations, setRequestLocale} from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import CategorySection from '@/components/products/CategorySection';
import IndustriesGrid from '@/components/products/IndustriesGrid';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Products'});
  return {title: t('title')};
}

export default async function ProductsPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Products');

  return (
    <>
      <PageHeader title={t('title')} intro={t('intro')} />
      <CategorySection category="antimonyFr" />
      <CategorySection category="halogenFreeFr" />
      <CategorySection category="engineeringPlastics" />
      <IndustriesGrid />
    </>
  );
}
