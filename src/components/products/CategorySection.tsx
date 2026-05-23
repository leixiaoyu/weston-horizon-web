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
    // Sage tint + left rail: sustainability semaphore (see wh-brand SKILL.md).
    // Both the deeper tint and the 6px rail are what make the halogen-free
    // section register at a glance — sage is the brand's sustainability color.
    bg: 'bg-brand-sage/10 border-l-[6px] border-l-brand-sage',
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

  // next-intl returns the raw value when present; for missing keys (e.g. the
  // zh-CN stub) it may return a non-array, which previously caused build
  // failures during static export. Guard with Array.isArray and then strip
  // any [TBD ...] placeholder rows so they don't render publicly.
  const rawProducts = t.raw(`categories.${category}.typicalProducts`);
  const typicalProducts: string[] = (Array.isArray(rawProducts) ? rawProducts : [])
    .filter((item: string) => !item.startsWith('[TBD'));
  const rawApplications = t.raw(`categories.${category}.applications`);
  const applications: string[] = (Array.isArray(rawApplications) ? rawApplications : [])
    .filter((item: string) => !item.startsWith('[TBD'));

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
