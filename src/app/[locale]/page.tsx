import {setRequestLocale} from 'next-intl/server';
import Hero from '@/components/home/Hero';
import ValueProps from '@/components/home/ValueProps';
import GroupCallout from '@/components/home/GroupCallout';
import Categories from '@/components/home/Categories';
import Audiences from '@/components/home/Audiences';
import ClosingCta from '@/components/home/ClosingCta';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function HomePage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ValueProps />
      <GroupCallout />
      <Categories />
      <Audiences />
      <ClosingCta />
    </>
  );
}
