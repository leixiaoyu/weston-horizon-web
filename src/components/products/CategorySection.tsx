import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';
import Button from '@/components/Button';

type Category = 'antimonyFr' | 'halogenFreeFr' | 'engineeringPlastics';

type Props = {
  category: Category;
};

// Visual config per category — backgrounds chosen to differentiate sections
// without relying on horizontal rules.
const categoryConfig: Record<
  Category,
  {bg: string; showHalogenPill: boolean}
> = {
  antimonyFr: {
    bg: 'bg-white',
    showHalogenPill: false,
  },
  halogenFreeFr: {
    // Sage tint: sustainability semaphore (see wh-brand SKILL.md)
    bg: 'bg-brand-sage/5',
    showHalogenPill: true,
  },
  engineeringPlastics: {
    bg: 'bg-brand-gray',
    showHalogenPill: false,
  },
};

export default async function CategorySection({category}: Props) {
  const t = await getTranslations('Products');
  const {bg, showHalogenPill} = categoryConfig[category];

  // next-intl returns arrays for array keys
  const typicalProducts = t.raw(`categories.${category}.typicalProducts`) as string[];
  const applications = t.raw(`categories.${category}.applications`) as string[];

  return (
    <section className={`py-16 md:py-20 ${bg}`}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left column — intro + CTAs */}
          <div className="lg:col-span-5">
            {showHalogenPill && (
              <span className="inline-flex items-center rounded-full bg-brand-sage/15 text-brand-sage px-2.5 py-0.5 text-xs font-medium mb-4">
                Halogen-free
              </span>
            )}
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-navy">
              {t(`categories.${category}.title`)}
            </h2>
            <p className="mt-4 text-lg text-brand-navy/80 leading-relaxed">
              {t(`categories.${category}.body`)}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary">
                {t(`categories.${category}.inquireCta`)} →
              </Button>
              <Button href="/contact" variant="secondary">
                {t(`categories.${category}.sampleCta`)}
              </Button>
            </div>
          </div>

          {/* Right column — Typical Products + Applications */}
          <div className="lg:col-span-7 flex flex-col gap-6">

            {/* Typical Products panel */}
            <div>
              <h3 className="text-sm font-medium uppercase tracking-widest text-brand-slate mb-3">
                Typical Products
              </h3>
              <ul className="space-y-2">
                {typicalProducts.map((item, i) => {
                  // Split on first em-dash to give mono treatment to grade name
                  const dashIdx = item.indexOf(' — ');
                  const hasEmDash = dashIdx !== -1;
                  const grade = hasEmDash ? item.slice(0, dashIdx) : item;
                  const desc = hasEmDash ? item.slice(dashIdx + 3) : null;
                  return (
                    <li key={i} className="flex items-baseline gap-2 text-base">
                      <span className="text-brand-teal select-none shrink-0">·</span>
                      <span>
                        <span className="font-mono text-brand-navy">{grade}</span>
                        {desc && (
                          <span className="text-brand-navy/70"> — {desc}</span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Applications panel */}
            <div>
              <h3 className="text-sm font-medium uppercase tracking-widest text-brand-slate mb-3">
                Applications
              </h3>
              <ul className="space-y-2">
                {applications.map((item, i) => (
                  <li key={i} className="flex items-baseline gap-2 text-base text-brand-navy/80">
                    <span className="text-brand-teal select-none shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
