import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Tag } from "lucide-react";
import { getPostBySlug, getRelatedPosts, blogPosts } from "@/data/blogPosts";
import AnimatedSection from "@/components/AnimatedSection";
import CTABanner from "@/components/CTABanner";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const relatedPosts = post ? getRelatedPosts(post.slug) : [];

  if (!post) return <Navigate to="/blog" replace />;

  const currentIndex = blogPosts.findIndex((p) => p.slug === post.slug);
  const prevP = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextP = currentIndex >= 0 && currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="aspect-[21/9] min-h-[280px] md:min-h-[320px]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 container-custom z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="inline-block bg-accent/90 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full mb-3">
              {post.category}
            </span>
            <h1 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-primary-foreground leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-primary-foreground/90 text-sm">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Back to blog */}
      <div className="border-b border-border bg-card/50">
        <div className="container-custom py-3">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to News & Articles
          </Link>
        </div>
      </div>

      {/* Article body */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <article className="glass-card p-6 md:p-8 lg:p-10">
              <div className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:font-bold prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-4">
                {post.body.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </article>

            {/* Tags */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-muted-foreground" />
              {[post.category, "Real Estate", "Indore"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-muted text-sm text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Prev / Next */}
            <nav className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row gap-4 justify-between">
              {prevP ? (
                <Link
                  to={`/blog/${prevP.slug}`}
                  className="group flex-1 glass-card p-4 rounded-xl hover:border-accent/30 transition-colors"
                >
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Previous</span>
                  <p className="font-medium mt-1 group-hover:text-accent transition-colors line-clamp-2">
                    {prevP.title}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-accent mt-2">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Read
                  </span>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
              {nextP ? (
                <Link
                  to={`/blog/${nextP.slug}`}
                  className="group flex-1 glass-card p-4 rounded-xl hover:border-accent/30 transition-colors text-right"
                >
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Next</span>
                  <p className="font-medium mt-1 group-hover:text-accent transition-colors line-clamp-2">
                    {nextP.title}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-accent mt-2 ml-auto">
                    Read
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </nav>

            {/* Related posts */}
            {relatedPosts.length > 0 && (
              <AnimatedSection className="mt-16">
                <h2 className="font-heading font-bold text-xl mb-6">Related Articles</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedPosts.map((related) => (
                    <Link
                      key={related.slug}
                      to={`/blog/${related.slug}`}
                      className="group glass-card overflow-hidden rounded-xl card-hover"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={related.image}
                          alt={related.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <span className="text-xs font-semibold text-accent">{related.category}</span>
                        <h3 className="font-heading font-bold mt-1 line-clamp-2 group-hover:text-accent transition-colors">
                          {related.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">{related.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </AnimatedSection>
            )}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
};

export default BlogPost;
