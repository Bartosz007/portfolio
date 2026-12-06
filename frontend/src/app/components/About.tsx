import { Sprout, Code2, Lightbulb, PanelsTopLeft, Server, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';

const About = () => {
  const { translate } = useLanguage();
  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 grid items-center gap-6 md:mb-16 md:grid-cols-2 md:gap-8">
          {/* Left column - personal story */}
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-primary/20 bg-white p-5 shadow-sm sm:p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-secondary rounded-full p-3">
                  <Code2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl text-foreground sm:text-2xl">{translate("software_development")}</h3>
                  <p className="text-muted-foreground">
                    {translate("enjoy_programming")}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-primary/20 bg-white p-5 shadow-sm sm:p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-secondary rounded-full p-3">
                  <Sprout className="w-6 h-6 text-green-light" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl text-foreground sm:text-2xl">{translate("plants")}</h3>
                  <p className="text-muted-foreground">
                    {translate("away_code")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - values */}
          <div id="jak-pracuje" className="scroll-mt-24 rounded-2xl bg-gradient-to-br from-primary to-green-light p-5 text-white shadow-lg sm:p-8">
            <h3 className="mb-6 text-2xl sm:text-3xl">{translate("work")}</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Search className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="mb-1 text-lg sm:text-xl">{translate("understanding_problem")}</h4>
                  <p className="text-white/90">
                    {translate("before_writing")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Server className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="mb-1 text-lg sm:text-xl">{translate("backend_my")}</h4>
                  <p className="text-white/90">
                    {translate("my_main")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Code2 className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="mb-1 text-lg sm:text-xl">{translate("clean_code")}</h4>
                  <p className="text-white/90">
                    {translate("aim_simple")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <PanelsTopLeft className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="mb-1 text-lg sm:text-xl">{translate("api_frontend")}</h4>
                  <p className="text-white/90">
                    {translate("react_frontend")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sprout className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="mb-1 text-lg sm:text-xl">{translate("always_learning")}</h4>
                  <p className="text-white/90">
                    {translate("keep_learning")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Lightbulb className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="mb-1 text-lg sm:text-xl">{translate("ideas_action")}</h4>
                  <p className="text-white/90">
                    {translate("ideas_in_motion")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-4">
          <div className="rounded-2xl border-2 border-green-light/20 bg-white p-4 text-center sm:p-6">
            <div className="mb-2 text-2xl text-green-light sm:text-4xl">Backend</div>
            <div className="text-muted-foreground">{translate("frontend")}</div>
          </div>

          <div className="rounded-2xl border-2 border-primary/20 bg-white p-4 text-center sm:p-6">
            <div className="mb-2 text-3xl text-primary sm:text-4xl">3+</div>
            <div className="text-muted-foreground">{translate("years_experience")}</div>
          </div>

          <div className="rounded-2xl border-2 border-accent/20 bg-white p-4 text-center sm:p-6">
            <div className="mb-2 text-3xl text-accent sm:text-4xl">30+</div>
            <div className="text-muted-foreground">{translate("plants_home")}</div>
          </div>

          <div className="rounded-2xl border-2 border-destructive/20 bg-white p-4 text-center sm:p-6">
            <div className="mb-2 text-3xl text-destructive sm:text-4xl">∞</div>
            <div className="text-muted-foreground">{translate("ideas")}</div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
