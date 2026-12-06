import { ExternalLink, Github, Flower2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { projectsData } from '../../mocks/projectsData';

const Projects = () => {
  return (
    <section id="projekty" className="bg-gradient-to-br from-muted to-secondary px-4 py-14 sm:px-6 sm:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 text-center sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full mb-4 border-2 border-primary/30">
            <Flower2 className="w-5 h-5 text-primary" />
            <span className="text-foreground">Portfolio</span>
          </div>
          <h2 className="mb-6 text-3xl text-foreground sm:text-4xl md:text-5xl">
            Moje projekty
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Oto kilka moich projektów, które stworzyłem w trakcie mojej przygody z programowniem.
            Część z nich powstała w ramach nauki, a część z nich wykorzystuję na codzień.
          </p>
        </div>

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
              </div>

                <div className="p-5 sm:p-6">
                <h3 className="mb-3 text-xl text-foreground sm:text-2xl">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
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

        <div className="text-center mt-12">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full hover:bg-primary-hover transition-all duration-300 hover:gap-3 group shadow-lg hover:shadow-xl"
          >
            Zobacz wszystkie projekty
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Projects;
