import { PERSONAL_INFO, LAST_UPDATE } from '../../../constants';
import { useLanguage } from '../../i18n/LanguageProvider';

const LegalNotice = () => {
  const { translate } = useLanguage();
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-muted px-4 py-12 text-foreground sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl space-y-10">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.25em] text-primary">{translate("legal_document")}</p>
          <h1 className="text-3xl font-semibold sm:text-4xl md:text-5xl">{translate("legal_notice")}</h1>
          <p className="text-lg text-muted-foreground">
            {translate("last_updated")}: {LAST_UPDATE}
          </p>
        </header>

        <article className="space-y-6 rounded-3xl border border-primary/20 bg-white p-5 shadow-lg sm:p-8">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold sm:text-2xl">{translate("about_website")}</h2>
            <p>
              {translate("website_portfolio")}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold sm:text-2xl">{translate("copyright")}</h2>
            <p>
              {translate("unless_stated")}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold sm:text-2xl">{translate("external_links")}</h2>
            <p>
              {translate("links_external")}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold sm:text-2xl">{translate("legal_contact")}</h2>
            <p>
              {translate("formal_enquiries", { email: PERSONAL_INFO.email })}
            </p>
          </section>
        </article>
      </div>
    </section>
  );
};

export default LegalNotice;

