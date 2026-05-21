// TODO(phase-5): Wire form action to a real endpoint. Options: Formspree (~$15/mo),
// Web3Forms (free tier), AWS API Gateway + Lambda + SES, Netlify Forms (if hosting migrates).
// The action URL below is a placeholder — replace REPLACE_WITH_FORM_ID before going live.

import {getTranslations} from 'next-intl/server';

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

export default async function SampleRequestForm() {
  const t = await getTranslations('Contact');

  return (
    <div className="bg-white border border-brand-gray rounded-lg p-8">
      <h2 className="text-2xl font-bold text-brand-navy">
        {t('sampleRequest.title')}
      </h2>
      <p className="mt-2 text-base text-brand-navy/75 leading-relaxed">
        {t('sampleRequest.body')}
      </p>

      <form
        action="https://formspree.io/f/REPLACE_WITH_FORM_ID"
        method="POST"
        className="mt-6 space-y-5"
        noValidate
      >
        {/* Name */}
        <div>
          <label htmlFor="sr-name" className="block text-sm font-medium text-brand-navy mb-2">
            {t('sampleRequest.fields.name')}
            <RequiredMark />
          </label>
          <input
            id="sr-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputCls}
          />
        </div>

        {/* Company */}
        <div>
          <label htmlFor="sr-company" className="block text-sm font-medium text-brand-navy mb-2">
            {t('sampleRequest.fields.company')}
          </label>
          <input
            id="sr-company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputCls}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="sr-email" className="block text-sm font-medium text-brand-navy mb-2">
            {t('sampleRequest.fields.email')}
            <RequiredMark />
          </label>
          <input
            id="sr-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputCls}
          />
        </div>

        {/* Product of interest */}
        <div>
          <label htmlFor="sr-product" className="block text-sm font-medium text-brand-navy mb-2">
            {t('sampleRequest.fields.product')}
            <RequiredMark />
          </label>
          <input
            id="sr-product"
            name="product"
            type="text"
            required
            className={inputCls}
          />
        </div>

        {/* Intended application */}
        <div>
          <label htmlFor="sr-application" className="block text-sm font-medium text-brand-navy mb-2">
            {t('sampleRequest.fields.intendedApplication')}
            <RequiredMark />
          </label>
          <textarea
            id="sr-application"
            name="intendedApplication"
            required
            className={textareaCls}
          />
        </div>

        {/* Target volume (optional) */}
        <div>
          <label htmlFor="sr-volume" className="block text-sm font-medium text-brand-navy mb-2">
            {t('sampleRequest.fields.targetVolume')}
          </label>
          <input
            id="sr-volume"
            name="targetVolume"
            type="text"
            className={inputCls}
          />
        </div>

        {/* Shipping address */}
        <div>
          <label htmlFor="sr-address" className="block text-sm font-medium text-brand-navy mb-2">
            {t('sampleRequest.fields.shippingAddress')}
            <RequiredMark />
          </label>
          <textarea
            id="sr-address"
            name="shippingAddress"
            required
            className={textareaCls}
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-base font-medium bg-brand-navy text-brand-cream hover:bg-brand-navy/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
        >
          {t('sampleRequest.submit')}
        </button>
      </form>
    </div>
  );
}
