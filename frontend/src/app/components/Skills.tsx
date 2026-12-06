import { Code2 } from "lucide-react";
import skillCategories from "../../mocks/skill-mocks";
import { useLanguage } from '../i18n/LanguageProvider';


const Skills = () => {
  const { translate } = useLanguage();
  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-20">
      <div className="container mx-auto max-w-6xl">

        <div className="mb-12 text-center sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full mb-4">
            <Code2 className="w-5 h-5 text-primary" />
            <span className="text-foreground">{translate("skills")}</span>
          </div>
          {/* TODO usunać niespójność, tutaj kafelki skaczą jak sie na nie najedzie w a pozostałych miesjcahc nie */}
          <h2 className="mb-6 text-3xl text-foreground sm:text-4xl md:text-5xl">
            {translate("technologies_tools")}
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {translate("technologies_use")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border-2 border-primary/20 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="rounded-full p-3"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <Icon
                      className="w-6 h-6"
                      style={{ color: category.color }}
                    />
                  </div>

                  <h3
                    className="text-xl sm:text-2xl"
                    style={{ color: category.color }}
                  >
                    {translate(category.titleKey)}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 rounded-full text-sm border-2 transition-all hover:scale-105"
                      style={{
                        borderColor: `${category.color}30`,
                        color: 'var(--foreground)',
                        backgroundColor: `${category.color}10`
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional info */}
        <div className="mt-10 rounded-2xl bg-gradient-to-br from-primary to-green-light p-5 text-center text-white sm:mt-12 sm:p-8">
          <h3 className="text-2xl mb-3">{translate("keep_moving")}</h3>

          <p className="mx-auto max-w-2xl text-base text-white/90 sm:text-lg">
            {translate("technology_moves")}
          </p>
        </div>

      </div>
    </section>
  );
}

export default Skills;
