import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';
import Button from '@/components/Button';

export default async function Categories() {
  const t = await getTranslations('Home');

  return (
    <section className="py-24 bg-brand-cream">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest text-brand-slate mb-12">
          {t('categories.intro')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Antimony FR */}
          <div className="bg-white rounded-lg border border-brand-gray p-8 flex flex-col gap-4 hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-brand-navy">
              {t('categories.antimonyFr.title')}
            </h3>
            <p className="text-base text-slate-700 leading-relaxed flex-1">
              {t('categories.antimonyFr.body')}
            </p>
            <Button href="/products" variant="ghost">
              {t('categories.antimonyFr.cta')} →
            </Button>
          </div>

          {/* Halogen-Free FR — sage accent treatment */}
          <div className="bg-white rounded-lg border border-brand-gray border-l-4 border-l-brand-sage p-8 flex flex-col gap-4 hover:shadow-md transition-shadow">
            <span className="inline-flex self-start items-center rounded-full bg-brand-sage/15 text-brand-sage px-2.5 py-0.5 text-xs font-medium">
              Halogen-free
            </span>
            <h3 className="text-lg font-semibold text-brand-navy">
              {t('categories.halogenFreeFr.title')}
            </h3>
            <p className="text-base text-slate-700 leading-relaxed flex-1">
              {t('categories.halogenFreeFr.body')}
            </p>
            <Button href="/products" variant="ghost">
              {t('categories.halogenFreeFr.cta')} →
            </Button>
          </div>

          {/* Engineering Plastics */}
          <div className="bg-white rounded-lg border border-brand-gray p-8 flex flex-col gap-4 hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-brand-navy">
              {t('categories.engineeringPlastics.title')}
            </h3>
            <p className="text-base text-slate-700 leading-relaxed flex-1">
              {t('categories.engineeringPlastics.body')}
            </p>
            <Button href="/products" variant="ghost">
              {t('categories.engineeringPlastics.cta')} →
            </Button>
          </div>

        </div>
      </Container>
    </section>
  );
}
