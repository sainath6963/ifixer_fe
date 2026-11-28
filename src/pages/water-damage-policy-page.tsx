import { Link, useSearchParams } from 'react-router-dom';
import { PageMeta } from '@/app/components/page-meta';
import {
  WATER_DAMAGE_POLICY_VERSION,
  waterDamagePolicyVersions,
} from '@/features/repair/water-damage-policy';
import '@/styles/repair-policy.css';

export function Component() {
  const [params, setParams] = useSearchParams();
  const language = params.get('lang') === 'mr' ? 'mr' : 'en';
  const version = params.get('version') ?? WATER_DAMAGE_POLICY_VERSION;
  const policy = waterDamagePolicyVersions[version]?.[language];
  if (!policy)
    return (
      <section className="repair-section">
        <PageMeta
          noIndex
          title="Policy version unavailable"
          description="This policy version is not available."
        />
        <h1>Policy version unavailable</h1>
        <Link className="repair-text-link" to="/water-damage-policy">
          Read the current policy
        </Link>
      </section>
    );

  return (
    <>
      <PageMeta
        title={policy.title}
        description={
          language === 'mr'
            ? 'iFixer ची iPhone वॉटर डॅमेज पॉलिसी: फोन ओपन करण्यापूर्वी जोखीम, चार्जेस, अटी व नियम वाचा.'
            : 'Read iFixer’s iPhone water damage policy, repair risks, charges and terms before your device is opened.'
        }
      />
      <div className="repair-policy" lang={language}>
        <header className="repair-policy__heading">
          <p className="repair-eyebrow" lang="en">
            IPHONE FIXER PUNE
          </p>
          <h1>{policy.title}</h1>
          <p>{policy.subtitle}</p>
          <p className="repair-policy__version">
            {language === 'mr' ? 'आवृत्ती' : 'Version'} {version}
          </p>
          <div
            className="repair-policy__languages"
            role="group"
            aria-label="Policy language / पॉलिसीची भाषा"
          >
            {(['en', 'mr'] as const).map((locale) => (
              <button
                key={locale}
                type="button"
                lang={locale}
                aria-pressed={language === locale}
                onClick={() =>
                  setParams(
                    (current) => {
                      const next = new URLSearchParams(current);
                      next.set('lang', locale);
                      return next;
                    },
                    { preventScrollReset: true },
                  )
                }
              >
                {locale === 'en' ? 'English' : 'मराठी'}
              </button>
            ))}
          </div>
        </header>
        <section className="repair-policy__notice" aria-labelledby="policy-notice">
          <h2 id="policy-notice">{policy.noticeTitle}</h2>
          <p>{policy.notice}</p>
          <p className="repair-policy__risk">{policy.riskNote}</p>
        </section>
        <ol className="repair-policy__terms">
          {policy.terms.map((term) => (
            <li key={term.title}>
              <h2>{term.title}</h2>
              <p>{term.text}</p>
            </li>
          ))}
        </ol>
        <section className="repair-policy__gasket" aria-labelledby="policy-gasket">
          <h2 id="policy-gasket">{policy.gasketTitle}</h2>
          <p>{policy.gasket}</p>
        </section>
        <div className="repair-actions">
          <Link className="repair-button" to="/contact">
            {policy.contact} <span aria-hidden="true">↗</span>
          </Link>
          <Link className="repair-text-link" to="/book-repair">
            {policy.book} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </>
  );
}
