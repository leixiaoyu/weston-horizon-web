import {getTranslations, setRequestLocale} from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import GroupStructure from '@/components/about/GroupStructure';
import Values from '@/components/about/Values';
import AboutClosingCta from '@/components/about/AboutClosingCta';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'About'});
  return {title: t('title')};
}

export default async function AboutPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('About');

  return (
    <>
      <PageHeader title={t('title')} intro={t('intro')} />
      <GroupStructure />
      <Values />
      <AboutClosingCta />
    </>
  );
}
