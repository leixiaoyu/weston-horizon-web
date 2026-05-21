import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';

export default async function Values() {
  const t = await getTranslations('About');

  const values = [
    {
      key: 'sourceIntegrity',
      title: t('values.sourceIntegrity.title'),
      body: t('values.sourceIntegrity.body'),
    },
    {
      key: 'technicalHonesty',
      title: t('values.technicalHonesty.title'),
      body: t('values.technicalHonesty.body'),
    },
    {
      key: 'coDevelopment',
      title: t('values.coDevelopment.title'),
      body: t('values.coDevelopment.body'),
    },
    {
      key: 'responsiveService',
      title: t('values.responsiveService.title'),
      body: t('values.responsiveService.body'),
    },
  ] as const;

  return (
    <section className="py-16 md:py-20 bg-brand-gray">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest text-brand-slate mb-10">
          {t('values.intro')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          {values.map((value) => (
            <div key={value.key}>
              {/* Teal accent rule */}
              <div className="w-10 h-0.5 bg-brand-teal mb-4" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-brand-navy">
                {value.title}
              </h3>
              <p className="mt-3 text-base text-brand-slate leading-relaxed">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
