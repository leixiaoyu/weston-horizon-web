// TODO(phase-5): Wire form action to a real endpoint. Options: Formspree (~$15/mo),
// Web3Forms (free tier), AWS API Gateway + Lambda + SES, Netlify Forms (if hosting migrates).
// The action URL below is a placeholder — replace REPLACE_WITH_FORM_ID before going live.

import {getTranslations} from 'next-intl/server';

// Shared input class — used on all text inputs and selects
const inputCls =
  'w-full border border-brand-gray rounded-md px-4 py-2.5 text-base text-brand-navy focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30 transition-colors bg-white';

const textareaCls = `${inputCls} min-h-32 resize-y`;

function RequiredMark() {
  return (
    <span className="text-brand-error ml-0.5" aria-hidden="true">
      *
    </span>
  );
}

export default async function InquiryForm() {
  const t = await getTranslations('Contact');

  return (
    <div className="bg-white border border-brand-gray rounded-lg p-8">
      <h2 className="text-2xl font-bold text-brand-navy">
        {t('generalInquiry.title')}
      </h2>
      <p className="mt-2 text-base text-brand-navy/75 leading-relaxed">
        {t('generalInquiry.body')}
      </p>

      <form
        action="https://formspree.io/f/REPLACE_WITH_FORM_ID"
        method="POST"
        className="mt-6 space-y-5"
        noValidate
      >
        {/* Name */}
        <div>
          <label htmlFor="inq-name" className="block text-sm font-medium text-brand-navy mb-2">
            {t('generalInquiry.fields.name')}
            <RequiredMark />
          </label>
          <input
            id="inq-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputCls}
          />
        </div>

        {/* Company */}
        <div>
          <label htmlFor="inq-company" className="block text-sm font-medium text-brand-navy mb-2">
            {t('generalInquiry.fields.company')}
          </label>
          <input
            id="inq-company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputCls}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="inq-email" className="block text-sm font-medium text-brand-navy mb-2">
            {t('generalInquiry.fields.email')}
            <RequiredMark />
          </label>
          <input
            id="inq-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputCls}
          />
        </div>

        {/* Role */}
        <div>
          <label htmlFor="inq-role" className="block text-sm font-medium text-brand-navy mb-2">
            {t('generalInquiry.fields.role')}
          </label>
          <input
            id="inq-role"
            name="role"
            type="text"
            className={inputCls}
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="inq-message" className="block text-sm font-medium text-brand-navy mb-2">
            {t('generalInquiry.fields.message')}
            <RequiredMark />
          </label>
          <textarea
            id="inq-message"
            name="message"
            required
            className={textareaCls}
          />
        </div>

        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-base font-medium bg-brand-navy text-brand-cream hover:bg-brand-navy/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
          >
            {t('generalInquiry.submit')}
          </button>
          <p className="text-sm text-brand-slate">
            We typically respond within one business day.
          </p>
        </div>
      </form>
    </div>
  );
}
