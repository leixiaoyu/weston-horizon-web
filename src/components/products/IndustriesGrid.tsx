import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';

export default async function IndustriesGrid() {
  const t = await getTranslations('Products');

  const industries = [
    {
      key: 'automotive',
      title: t('industries.automotive.title'),
      body: t('industries.automotive.body'),
    },
    {
      key: 'electricalElectronic',
      title: t('industries.electricalElectronic.title'),
      body: t('industries.electricalElectronic.body'),
    },
    {
      key: 'wireCable',
      title: t('industries.wireCable.title'),
      body: t('industries.wireCable.body'),
    },
    {
      key: 'industrialPlastics',
      title: t('industries.industrialPlastics.title'),
      body: t('industries.industrialPlastics.body'),
    },
  ] as const;

  return (
    <section className="py-16 md:py-20 bg-brand-cream">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest text-brand-slate mb-10">
          {t('industries.intro')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {industries.map((industry) => (
            <div
              key={industry.key}
              className="bg-white border border-brand-gray rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-brand-navy">
                {industry.title}
              </h3>
              <p className="mt-2 text-base text-brand-slate leading-relaxed">
                {industry.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
