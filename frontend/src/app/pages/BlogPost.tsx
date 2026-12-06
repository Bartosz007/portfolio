import { Flower2, Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import { Link, useParams } from 'react-router';
import blogPostsData from '../../mocks/blog-posts-data';
import LazyImage from '../components/LazyImage';
import { useLanguage } from '../i18n/LanguageProvider';

const renderInlineFormatting = (text: string) =>
  text.split(/(\*\*.*?\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className="text-foreground">{part.slice(2, -2)}</strong>;
    }
    return part;
  });

const BlogPost = () => {
  const { translate } = useLanguage();
  const { id } = useParams();
  const post = id ? blogPostsData[id] : null;

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="text-center">
          <Flower2 className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-3xl text-foreground mb-2">{translate("post_not")}</h1>
            <p className="text-body-text mb-6">{translate("sorry_not")}</p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            {translate("back_blog")}
          </Link>
        </div>
      </div>
    );
  }

  // Powiązane wpisy (losowe, wykluczając obecny)
  const relatedPosts = Object.values(blogPostsData)
    .filter((p: any) => p.id !== post.id && p.category === post.category)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section z obrazkiem */}
      <div className="relative h-[60vh] min-h-[460px] max-h-[600px] overflow-hidden sm:min-h-[400px]">
        <LazyImage
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent"></div>

        {/* Przycisk powrotu */}
        <Link
          to="/blog"
          className="group absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-sm text-foreground backdrop-blur-sm transition-colors hover:bg-white sm:left-6 sm:top-8 sm:px-4"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          {translate("back_blog")}
        </Link>

        {/* Tytuł i meta */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 md:p-12">
          <div className="container mx-auto max-w-4xl">
            <span className="inline-block px-4 py-1.5 bg-primary text-white text-sm rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="mb-4 text-3xl leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Treść artykułu */}
      <article className="px-4 py-10 sm:px-6 sm:py-12">
        <div className="container mx-auto max-w-3xl">
          {/* Tagi */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag: string, index: number) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 px-3 py-1 bg-secondary/50 text-body-text text-sm rounded-full"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>

          {/* Treść - formatowana z markdown-like styling */}
          <div className="prose prose-lg max-w-none">
            {post.content.split('\n').map((paragraph: string, index: number) => {
              // Nagłówki H2
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-3xl text-foreground mt-12 mb-4 first:mt-0">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              // Nagłówki H3
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-2xl text-foreground mt-8 mb-3">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              // Lista numerowana
              if (paragraph.match(/^\d+\.\s/)) {
                return (
                  <li key={index} className="text-body-text leading-relaxed ml-6 mb-2">
                    {paragraph.replace(/^\d+\.\s/, '')}
                  </li>
                );
              }
              // Lista punktowa
              if (paragraph.startsWith('- ')) {
                return (
                  <li key={index} className="text-body-text leading-relaxed ml-6 mb-2 list-disc">
                    {renderInlineFormatting(paragraph.slice(2))}
                  </li>
                );
              }
              // Bold text w paragrafach
              if (paragraph.includes('**')) {
                return (
                  <p key={index} className="text-body-text leading-relaxed mb-4 text-lg">
                    {renderInlineFormatting(paragraph)}
                  </p>
                );
              }
              // Emotikony i pro tips
              if (paragraph.includes('💡')) {
                return (
                  <div key={index} className="bg-secondary/30 border-l-4 border-primary p-4 my-6 rounded-r-lg">
                    <p className="text-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  </div>
                );
              }
              // Zwykłe paragrafy
              if (paragraph.trim()) {
                return (
                  <p key={index} className="text-body-text leading-relaxed mb-4 text-lg">
                    {paragraph}
                  </p>
                );
              }
              return null;
            })}
          </div>

          {/* Separator */}
          <div className="my-12 flex items-center justify-center">
            <Flower2 className="w-8 h-8 text-primary" />
          </div>

          {/* Call to action */}
            <div className="rounded-2xl border-2 border-secondary bg-gradient-to-br from-secondary/30 to-primary/10 p-5 text-center sm:p-8">
            <h3 className="text-2xl text-foreground mb-3">{translate("enjoyed_post")}</h3>
            <p className="text-body-text mb-6">
              {translate("get_touch")}
            </p>
            <Link
              to="/#kontakt"
              className="inline-block px-8 py-3 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors"
            >
              {translate("contact_me")}
            </Link>
          </div>
        </div>
      </article>

      {/* Powiązane wpisy */}
      {relatedPosts.length > 0 && (
        <section className="py-16 px-6 bg-secondary/20">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl text-foreground mb-8 text-center">{translate("related_posts")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((relatedPost: any) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="bg-white rounded-2xl overflow-hidden border-2 border-secondary hover:border-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <LazyImage
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-primary text-white text-sm rounded-full mb-3">
                      {relatedPost.category}
                    </span>
                    <h3 className="text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                      {relatedPost.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-brown-light">
                      <Calendar className="w-4 h-4" />
                      <span>{relatedPost.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dekoracyjny element */}
      <div className="fixed bottom-8 right-8 opacity-5 pointer-events-none hidden lg:block">
        <Flower2 className="w-40 h-40 text-primary" />
      </div>
    </div>
  );
}

export default BlogPost;
