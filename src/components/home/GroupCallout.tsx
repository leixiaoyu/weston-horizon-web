import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';
import {Link} from '@/i18n/navigation';

export default async function GroupCallout() {
  const t = await getTranslations('Home');

  return (
    <section className="py-24 bg-brand-navy">
      <Container>
        {/* Entity badges */}
        <div className="flex flex-wrap gap-3 mb-10" aria-label="Group entities">
          {[
            {name: 'Heyi Industrial', sub: '中国'},
            {name: 'Yukon Horizon', sub: '香港'},
            {name: 'Weston Horizon', sub: 'USA'},
          ].map((entity) => (
            <span
              key={entity.name}
              className="inline-flex items-center gap-1.5 border border-brand-teal rounded-full px-3 py-1 text-xs text-brand-cream/80"
            >
              <span>{entity.name}</span>
              <span className="text-brand-teal">·</span>
              <span className="text-brand-teal">{entity.sub}</span>
            </span>
          ))}
        </div>

        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-brand-cream max-w-3xl leading-tight tracking-tight">
          {t('groupCallout.title')}
        </h2>

        {/* Body */}
        <p className="mt-6 text-lg text-brand-cream/85 max-w-2xl leading-relaxed">
          {t('groupCallout.body')}
        </p>

        {/* CTA — outlined cream button on navy bg */}
        <div className="mt-10">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-md border border-brand-cream/60 text-brand-cream px-6 py-3 text-base font-medium transition-colors hover:border-brand-cream hover:bg-brand-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
          >
            {t('groupCallout.learnMoreCta')} →
          </Link>
        </div>
      </Container>
    </section>
  );
}
