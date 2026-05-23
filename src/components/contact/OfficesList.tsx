import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';

export default async function OfficesList() {
  const t = await getTranslations('Contact');

  const offices = [
    {
      key: 'weston',
      name: t('offices.weston.name'),
      address: t('offices.weston.address'),
      phone: t('offices.weston.phone'),
      email: t('offices.weston.email'),
    },
    {
      key: 'yukon',
      name: t('offices.yukon.name'),
      address: t('offices.yukon.address'),
      phone: t('offices.yukon.phone'),
      email: t('offices.yukon.email'),
    },
    {
      key: 'heyi',
      name: t('offices.heyi.name'),
      address: t('offices.heyi.address'),
      phone: t('offices.heyi.phone'),
      email: t('offices.heyi.email'),
    },
  ] as const;

  return (
    <section className="py-16 md:py-20 bg-brand-gray">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest text-brand-slate mb-10">
          {t('offices.intro')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offices.map((office) => (
            <div key={office.key} className="bg-white border border-brand-gray rounded-lg p-6">
              <h3 className="text-lg font-semibold text-brand-navy">
                {office.name}
              </h3>
              <address className="mt-4 not-italic space-y-1">
                {!office.address.startsWith('[TBD') && (
                  <p className="text-sm text-brand-slate whitespace-pre-line">
                    {office.address}
                  </p>
                )}
                {office.phone && !office.phone.startsWith('[TBD') && (
                  <p className="text-sm text-brand-slate mt-2">
                    {office.phone}
                  </p>
                )}
                {office.email && !office.email.startsWith('[TBD') && (
                  <p className="text-sm mt-1">
                    <a
                      href={`mailto:${office.email}`}
                      className="text-brand-teal hover:underline underline-offset-4"
                    >
                      {office.email}
                    </a>
                  </p>
                )}
                {/* Fallback when every field is still a [TBD] placeholder */}
                {office.address.startsWith('[TBD') &&
                  office.phone.startsWith('[TBD') &&
                  office.email.startsWith('[TBD') && (
                    <p className="text-sm text-brand-slate italic">
                      Contact details available on request.
                    </p>
                  )}
              </address>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
