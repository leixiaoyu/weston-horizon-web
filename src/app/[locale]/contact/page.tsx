import {getTranslations, setRequestLocale} from 'next-intl/server';
import PageHeader from '@/components/PageHeader';
import ContactForms from '@/components/contact/ContactForms';
import OfficesList from '@/components/contact/OfficesList';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Contact'});
  return {title: t('title')};
}

export default async function ContactPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Contact');

  return (
    <>
      <PageHeader title={t('title')} intro={t('intro')} />
      <ContactForms />
      <OfficesList />
    </>
  );
}
