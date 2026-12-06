import {
  ArrowLeft,
  Github,
  ExternalLink,
  User,
  CheckCircle2,
  Lightbulb,
  Wrench,
  Flower2,
  Quote,
  TrendingUp,
  Clock,
  Home,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Link, useParams } from 'react-router';
import { projectsData } from '../../mocks/projectsData';
import LazyImage from '../components/LazyImage';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = id ? projectsData.find(p => p.id === parseInt(id)) : null;

  // Get related projects (same category or random)
  const relatedProjects = project
    ? projectsData
      .filter(p => p.id !== project.id)
      .slice(0, 3)
    : [];

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="text-center">
          <Flower2 className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-3xl text-foreground mb-2">Projekt nie został znaleziony</h1>
          <p className="text-body-text mb-6">Przepraszamy, nie mogliśmy znaleźć tego projektu.</p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Wróć do projektów
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumbs */}
      <div className="bg-white/50 border-b border-secondary">
        <div className="container mx-auto max-w-5xl px-4 py-4 sm:px-6">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground sm:gap-2">
            <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" />
              Start
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/projects" className="hover:text-primary transition-colors">
              Projekty
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="min-w-0 truncate text-foreground" title={project.title}>{project.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[460px] max-h-[600px] overflow-hidden sm:min-h-[400px]">
        <LazyImage
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent"></div>

        {/* Dekoracyjne kwiaty */}
        <div className="absolute top-8 right-8 opacity-20 hidden lg:block">
          <Flower2 className="w-24 h-24 text-white" />
        </div>

        {/* Przycisk powrotu */}
        <Link
          to="/projects"
          className="group absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-sm text-foreground backdrop-blur-sm transition-colors hover:bg-white sm:left-6 sm:top-8 sm:px-4"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Wróć do projektów
        </Link>

        {/* Tytuł i meta */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 md:p-12">
          <div className="container mx-auto max-w-5xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="inline-block px-4 py-1.5 text-white text-sm rounded-full backdrop-blur-sm"
                style={{ backgroundColor: `${project.color}cc` }}
              >
                {project.category}
              </span>
              <span className="text-white/80 text-sm">{project.date}</span>
            </div>
            <h1 className="mb-4 text-3xl leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm">
              {project.client && (
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Klient: {project.client}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Section */}
      {project.metrics && project.metrics.length > 0 && (
        <div className="bg-white border-b-2 border-secondary">
          <div className="container mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {project.metrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div
                    className="text-3xl md:text-4xl mb-1"
                    style={{ color: project.color }}
                  >
                    {metric.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="px-4 py-10 sm:px-6 sm:py-12">
        <div className="container mx-auto max-w-5xl">
          {/* Tags and Links */}
          <div className="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, index) => (
                <span
                  key={index}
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

            <div className="flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm transition-colors hover:bg-opacity-10"
                  style={{
                    borderColor: project.color,
                    color: project.color
                  }}
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full border-2 text-white text-sm transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: project.color,
                    borderColor: project.color
                  }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Zobacz Demo
                </a>
              )}
            </div>
          </div>

          {/* Description */}
          {project.fullDescription && (
            <div className="mb-12">
              <h2 className="mb-4 flex items-center gap-2 text-2xl text-foreground sm:text-3xl">
                <Sparkles className="w-7 h-7 text-primary" />
                O projekcie
              </h2>
              <div className="text-body-text leading-relaxed text-lg space-y-4">
                {project.fullDescription.split('\n').filter(p => p.trim()).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}

          {/* Impact Section */}
          {project.impact && project.impact.length > 0 && (
            <div className="mb-12 bg-gradient-to-br from-primary/5 to-green-light/5 rounded-2xl p-8 border-2 border-primary/20">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-6 h-6 text-primary" />
                <h2 className="text-2xl text-foreground sm:text-3xl">Wpływ biznesowy</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {project.impact.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-white rounded-xl border-2 border-primary/30"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-body-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Timeline */}
          {project.timeline && project.timeline.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-6 h-6 text-primary" />
                <h2 className="text-2xl text-foreground sm:text-3xl">Ścieżka projektu</h2>
              </div>
              <div className="space-y-4">
                {project.timeline.map((phase, index) => (
                  <div
                    key={index}
                    className="relative pl-8 pb-4 border-l-2"
                    style={{ borderColor: `${project.color}40` }}
                  >
                    <div
                      className="absolute -left-3 top-0 w-5 h-5 rounded-full border-4 border-white"
                      style={{ backgroundColor: project.color }}
                    />
                    <div className="bg-white rounded-xl p-5 border-2 border-secondary hover:border-primary transition-colors">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3
                          className="text-xl"
                          style={{ color: project.color }}
                        >
                          {phase.phase}
                        </h3>
                        <span className="text-sm text-white px-3 py-1 rounded-full whitespace-nowrap" style={{ backgroundColor: project.color }}>
                          {phase.duration}
                        </span>
                      </div>
                      <p className="text-body-text">{phase.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Features */}
          {project.features && project.features.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <CheckCircle2 className="w-6 h-6 text-primary" />
                <h2 className="text-2xl text-foreground sm:text-3xl">Kluczowe funkcje</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {project.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-white rounded-xl border-2 border-secondary hover:border-primary transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-body-text">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenges and Solutions */}
          {project.challenges && project.solutions && (
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Challenges */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-6 h-6 text-accent" />
                  <h2 className="text-2xl text-foreground sm:text-3xl">Wyzwania</h2>
                </div>
                <div className="space-y-3">
                  {project.challenges.map((challenge, index) => (
                    <div
                      key={index}
                      className="p-4 bg-accent/10 rounded-xl border-l-4 border-accent"
                    >
                      <p className="text-body-text">{challenge}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Solutions */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Wrench className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl text-foreground sm:text-3xl">Rozwiązania</h2>
                </div>
                <div className="space-y-3">
                  {project.solutions.map((solution, index) => (
                    <div
                      key={index}
                      className="p-4 bg-primary/10 rounded-xl border-l-4 border-primary"
                    >
                      <p className="text-body-text">{solution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="mb-12">
              <h2 className="mb-6 text-2xl text-foreground sm:text-3xl">Technologie</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {project.technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="p-5 bg-white rounded-xl border-2 border-secondary hover:border-primary transition-colors"
                  >
                    <h3
                      className="text-lg mb-2"
                      style={{ color: project.color }}
                    >
                      {tech.name}
                    </h3>
                    <p className="text-body-text text-sm">{tech.purpose}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Screenshots */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div className="mb-12">
              <h2 className="mb-6 text-2xl text-foreground sm:text-3xl">Galeria</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {project.screenshots.map((screenshot, index) => (
                  <div
                    key={index}
                    className="relative overflow-hidden rounded-2xl border-2 border-secondary hover:border-primary transition-all group"
                  >
                    <LazyImage
                      src={screenshot}
                      alt={`${project.title} screenshot ${index + 1}`}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Testimonial */}
          {project.testimonial && (
            <div
              className="mb-12 rounded-2xl p-8 md:p-12 border-2 relative overflow-hidden"
              style={{
                backgroundColor: `${project.color}08`,
                borderColor: `${project.color}30`
              }}
            >
              <Quote className="w-16 h-16 text-primary opacity-10 absolute top-6 right-6" />
              <div className="relative">
                <Quote className="w-10 h-10 mb-4" style={{ color: project.color }} />
                <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-6 italic">
                  "{project.testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl"
                    style={{ backgroundColor: project.color }}
                  >
                    {project.testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-foreground">{project.testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{project.testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className="mb-12">
              <h2 className="mb-6 text-2xl text-foreground sm:text-3xl">Inne projekty</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedProjects.map((related) => (
                  <Link
                    key={related.id}
                    to={`/projects/${related.id}`}
                    className="bg-white rounded-xl overflow-hidden border-2 border-secondary hover:border-primary transition-all hover:-translate-y-1 group"
                  >
                    <div className="relative overflow-hidden h-48">
                      <LazyImage
                        src={related.image}
                        alt={related.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div
                        className="text-xs px-2 py-1 rounded-full inline-block mb-2"
                        style={{
                          backgroundColor: `${related.color}20`,
                          color: related.color
                        }}
                      >
                        {related.category}
                      </div>
                      <h3 className="text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                        {related.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {related.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Call to Action */}
          <div
            className="rounded-2xl p-8 text-center border-2 relative overflow-hidden"
            style={{
              backgroundColor: `${project.color}10`,
              borderColor: `${project.color}40`
            }}
          >
            <Flower2 className="w-32 h-32 opacity-5 absolute -bottom-8 -right-8" style={{ color: project.color }} />
            <div className="relative">
              <h3 className="text-2xl text-foreground mb-3">Podobał Ci się ten projekt?</h3>
              <p className="text-body-text mb-6">
                Skontaktuj się ze mną, aby omówić współpracę nad Twoim pomysłem!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/#kontakt"
                  className="inline-block px-8 py-3 text-white rounded-full transition-opacity hover:opacity-90"
                  style={{ backgroundColor: project.color }}
                >
                  Napisz do mnie
                </Link>
                <Link
                  to="/projects"
                  className="inline-block px-8 py-3 border-2 rounded-full transition-colors hover:bg-opacity-10"
                  style={{
                    borderColor: project.color,
                    color: project.color
                  }}
                >
                  Zobacz więcej projektów
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed bottom-8 left-8 opacity-5 pointer-events-none hidden lg:block">
        <Flower2 className="w-32 h-32 text-destructive" />
      </div>
      <div className="fixed top-1/2 right-8 opacity-5 pointer-events-none hidden lg:block">
        <Flower2 className="w-40 h-40 text-primary" />
      </div>
    </div>
  );
}

export default ProjectDetail;
