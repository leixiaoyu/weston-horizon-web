import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';
import Button from '@/components/Button';

export default async function AboutClosingCta() {
  const t = await getTranslations('About');

  return (
    <section className="py-24 bg-brand-cream">
      <Container className="text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-brand-navy max-w-3xl mx-auto leading-tight tracking-tight">
          {t('closing.headline')}
        </h2>
        <p className="mt-6 text-lg text-brand-navy/75 max-w-2xl mx-auto leading-relaxed">
          {t('closing.body')}
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/contact" variant="primary">
            {t('closing.cta')} →
          </Button>
        </div>
      </Container>
    </section>
  );
}
