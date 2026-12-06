import { Flower2, Calendar, User, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import blogPosts from '../../mocks/blog-posts';
import LazyImage from '../components/LazyImage';
import { useLanguage } from '../i18n/LanguageProvider';

const Blog = () => {
  const { translate } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-secondary/30 to-transparent px-4 py-16 sm:px-6 sm:py-20">
        <div className="container mx-auto max-w-4xl">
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
            <h1 className="text-4xl text-foreground sm:text-5xl md:text-6xl">Blog</h1>
          </div>

          <p className="text-xl text-body-text leading-relaxed">
            {translate("thoughts_software")}
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="bg-white rounded-2xl overflow-hidden border-2 border-secondary hover:border-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <LazyImage
                    src={post.image}
                    alt={translate(post.titleKey)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-primary text-white text-sm rounded-full">
                      {translate(post.categoryKey)}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                    {translate(post.titleKey)}
                  </h2>

                  <p className="text-body-text text-sm leading-relaxed mb-4">
                    {translate(post.excerptKey)}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-brown-light">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{translate(post.dateKey)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{translate(post.authorKey)}</span>
                    </div>
                  </div>

                  <span className="mt-4 text-primary hover:text-primary-hover font-medium text-sm group-hover:gap-2 inline-flex items-center gap-1 transition-all">
                    {translate("read_more")}
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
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

export default Blog;
