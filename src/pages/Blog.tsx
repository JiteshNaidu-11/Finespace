import { motion } from "framer-motion";
import { Calendar, ArrowRight, Search, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import CTABanner from "@/components/CTABanner";
import { blogPosts } from "@/data/blogPosts";

const categories = ["Investment", "Finance", "Guide", "Commercial", "Tips", "Market Update"];
const tags = ["Indore", "Property", "Real Estate", "Home Loan", "Investment", "RERA", "3BHK", "Plot"];

const Blog = () => {
  return (
    <main>
      {/* Hero */}
      <section className="bg-primary section-padding-sm">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Our Blog</span>
            <h1 className="heading-display text-primary-foreground mt-3 mb-4">News & Articles</h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Stay updated with the latest real estate trends, tips, and market insights from Indore.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Posts */}
            <div className="lg:col-span-2 space-y-8">
              {blogPosts.map((post, i) => (
                <AnimatedSection key={post.slug} delay={i * 0.1}>
                  <Link to={`/blog/${post.slug}`} className="block group">
                    <article className="glass-card overflow-hidden card-hover flex flex-col md:flex-row">
                      <div className="md:w-72 h-52 md:h-auto overflow-hidden shrink-0">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                      </div>
                      <div className="p-6 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full">{post.category}</span>
                          <span className="flex items-center gap-1.5 text-muted-foreground text-sm"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
                        </div>
                        <h2 className="font-heading font-bold text-xl mb-2 group-hover:text-accent transition-colors">{post.title}</h2>
                        <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                        <span className="inline-flex items-center gap-1.5 text-accent font-medium text-sm group-hover:gap-2.5 transition-all">
                          Read More <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </article>
                  </Link>
                </AnimatedSection>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Search */}
              <div className="glass-card p-5">
                <h3 className="font-heading font-bold text-lg mb-4">Search</h3>
                <div className="flex items-center gap-2 bg-muted rounded-xl px-4 py-3">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input type="text" placeholder="Search articles..." className="w-full bg-transparent outline-none text-sm" />
                </div>
              </div>

              {/* Categories */}
              <div className="glass-card p-5">
                <h3 className="font-heading font-bold text-lg mb-4">Categories</h3>
                <ul className="space-y-2">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <Link to="#" className="flex items-center justify-between py-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                        {cat}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Latest Posts */}
              <div className="glass-card p-5">
                <h3 className="font-heading font-bold text-lg mb-4">Latest Posts</h3>
                <div className="space-y-4">
                  {blogPosts.slice(0, 3).map((post) => (
                    <Link to={`/blog/${post.slug}`} key={post.slug} className="flex gap-3 group">
                      <img src={post.image} alt={post.title} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                      <div>
                        <h4 className="text-sm font-medium leading-snug group-hover:text-accent transition-colors line-clamp-2">{post.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{post.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="glass-card p-5">
                <h3 className="font-heading font-bold text-lg mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Link to="#" key={tag} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-muted text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all">
                      <Tag className="w-3 h-3" />{tag}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
};

export default Blog;
