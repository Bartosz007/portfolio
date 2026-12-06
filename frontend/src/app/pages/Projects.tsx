import { Flower2, ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router';
import { projectsData } from '../../mocks/projectsData';
import { useLanguage } from '../i18n/LanguageProvider';

const Projects = () => {
  const { translate } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-secondary/30 to-transparent px-4 py-16 sm:px-6 sm:py-20">
        <div className="container mx-auto max-w-6xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover transition-colors mb-6 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            {translate("back_home")}
          </Link>

          <div className="mb-4 flex items-center gap-3">
            <div className="bg-primary rounded-full p-3">
              <Flower2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl text-foreground sm:text-5xl md:text-6xl">Projekty</h1>
          </div>

          <p className="text-xl text-body-text leading-relaxed">
            {translate("projects_built")}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-primary/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: `${project.color}20` }}
                  />
                  <div className="absolute top-4 right-4">
                    <span
                      className="px-3 py-1 rounded-full text-sm text-white backdrop-blur-sm"
                      style={{ backgroundColor: `${project.color}cc` }}
                    >
                      {project.category}
                    </span>
                  </div>
                </div>

                  <div className="p-5 sm:p-6">
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-xl text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                      {translate(project.titleKey)}
                    </h3>
                    <span className="text-sm text-brown-light">{project.date}</span>
                  </div>

                  <p className="text-muted-foreground mb-4">
                    {translate(project.descriptionKey)}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 rounded-full text-sm border-2"
                        style={{
                          borderColor: `${project.color}40`,
                          color: project.color,
                          backgroundColor: `${project.color}10`
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.github && (
                      <span
                        className="flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm transition-colors"
                        style={{
                          borderColor: project.color,
                          color: project.color
                        }}
                        onClick={(e) => e.preventDefault()}
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </span>
                    )}
                    {project.demo && (
                      <span
                        className="flex items-center gap-2 px-4 py-2 rounded-full border-2 text-white text-sm transition-colors"
                        style={{
                          backgroundColor: project.color,
                          borderColor: project.color
                        }}
                        onClick={(e) => e.preventDefault()}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Demo
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Decorative Elements */}
      <div className="fixed bottom-8 right-8 opacity-10 pointer-events-none hidden lg:block">
        <Flower2 className="w-32 h-32 text-primary" />
      </div>
    </div>
  );
}

export default Projects;
