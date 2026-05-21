import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';

export default async function GroupStructure() {
  const t = await getTranslations('About');

  const entities = [
    {
      key: 'heyi',
      established: t('groupStructure.heyi.established'),
      location: t('groupStructure.heyi.location'),
      title: t('groupStructure.heyi.title'),
      role: t('groupStructure.heyi.role'),
      body: t('groupStructure.heyi.body'),
    },
    {
      key: 'yukon',
      established: t('groupStructure.yukon.established'),
      location: t('groupStructure.yukon.location'),
      title: t('groupStructure.yukon.title'),
      role: t('groupStructure.yukon.role'),
      body: t('groupStructure.yukon.body'),
    },
    {
      key: 'weston',
      established: t('groupStructure.weston.established'),
      location: t('groupStructure.weston.location'),
      title: t('groupStructure.weston.title'),
      role: t('groupStructure.weston.role'),
      body: t('groupStructure.weston.body'),
    },
  ] as const;

  return (
    <section className="py-16 md:py-20">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest text-brand-slate mb-10">
          {t('groupStructure.intro')}
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {entities.map((entity) => (
            <div
              key={entity.key}
              className="bg-white border border-brand-gray rounded-lg p-8 flex flex-col"
            >
              {/* Meta row */}
              <p className="text-xs uppercase tracking-widest text-brand-slate">
                {entity.established}
                {' · '}
                {entity.location}
              </p>

              {/* Entity name */}
              <h3 className="mt-3 text-xl font-bold text-brand-navy">
                {entity.title}
              </h3>

              {/* Role tag */}
              <p className="mt-1 text-sm font-medium text-brand-teal">
                {entity.role}
              </p>

              {/* Body */}
              <p className="mt-4 text-base text-brand-navy/80 leading-relaxed flex-1">
                {entity.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
