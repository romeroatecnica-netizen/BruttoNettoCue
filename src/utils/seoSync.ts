import { LocaleCode, SUPPORTED_LOCALES, TranslationDict } from '../i18n/translations';

export const CANONICAL_ORIGIN = 'https://bruttonettocue.bastelar.com';

export function getCanonicalUrlForLocale(locale: LocaleCode): string {
  return locale === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${locale}`;
}

export function syncSeoMetadata(locale: LocaleCode, dict: TranslationDict): void {
  if (typeof document === 'undefined') return;

  const localeMeta = SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0];
  document.documentElement.lang = localeMeta.code;
  document.documentElement.dir = localeMeta.dir;

  document.title = dict.seoTitle;

  const canonicalUrl = getCanonicalUrlForLocale(locale);

  const setMeta = (selector: string, attrName: 'name' | 'property', attrVal: string, content: string) => {
    let el = document.head.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  setMeta('meta[name="description"]', 'name', 'description', dict.seoDescription);
  setMeta('meta[property="og:title"]', 'property', 'og:title', dict.seoTitle);
  setMeta('meta[property="og:description"]', 'property', 'og:description', dict.seoDescription);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', dict.seoTitle);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', dict.seoDescription);

  let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;

  // Sync hreflang alternate links strictly against CANONICAL_ORIGIN
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  for (const loc of SUPPORTED_LOCALES) {
    const alt = document.createElement('link');
    alt.rel = 'alternate';
    alt.hreflang = loc.code;
    alt.href = getCanonicalUrlForLocale(loc.code);
    document.head.appendChild(alt);
  }
  const xDef = document.createElement('link');
  xDef.rel = 'alternate';
  xDef.hreflang = 'x-default';
  xDef.href = `${CANONICAL_ORIGIN}/`;
  document.head.appendChild(xDef);

  // Inject / update JSON-LD (WebApplication + HowTo + FAQPage)
  const jsonLdPayload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'BruttoNettoCue',
        url: canonicalUrl,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        inLanguage: locale,
        description: dict.seoDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'HowTo',
        name: dict.heroTitle,
        description: dict.heroSubtitle,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: dict.grossLabel,
            text: dict.guideSec1Body.slice(0, 180),
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: dict.taxClassLabel,
            text: dict.comparatorSubtitle,
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: dict.healthInsuranceLabel,
            text: dict.guideSec2Body.slice(0, 180),
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: dict.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  let ldScript = document.head.querySelector('#bruttonettocue-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'bruttonettocue-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLdPayload);
}
