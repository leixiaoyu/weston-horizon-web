import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';
import Button from '@/components/Button';

export default async function Hero() {
  const t = await getTranslations('Home');

  return (
    <section className="pt-20 pb-28 md:pt-28 md:pb-36">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest text-brand-teal">
          {t('heroEyebrow')}
        </p>
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-brand-navy leading-tight max-w-4xl -letter-spacing-tight">
          {t('heroTitle')}
        </h1>
        <p className="mt-6 text-lg md:text-xl text-brand-navy/75 max-w-2xl leading-relaxed">
          {t('heroSubtitle')}
        </p>
        <div className="mt-10 flex flex-wrap gap-4 items-center">
          <Button href="/products" variant="primary">
            {t('heroPrimaryCta')} →
          </Button>
          <Button href="/contact" variant="secondary">
            {t('heroSecondaryCta')}
          </Button>
        </div>
      </Container>
    </section>
  );
}
