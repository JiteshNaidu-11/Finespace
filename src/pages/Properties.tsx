import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import PropertyCard from "@/components/PropertyCard";
import CTABanner from "@/components/CTABanner";
import { properties } from "@/data/properties";

const categories = ["All", "Residential", "Commercial", "Plot", "Farm House"];

const Properties = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = properties.filter((p) => {
    const matchCategory = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <main>
      {/* Hero */}
      <section className="bg-primary section-padding-sm">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Our Listings</span>
            <h1 className="heading-display text-primary-foreground mt-3 mb-4">Properties in Bangalore</h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Browse our curated collection of premium properties across Indore.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 md:top-20 z-30 bg-card/95 backdrop-blur-xl border-b border-border">
        <div className="container-custom py-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 bg-muted rounded-xl px-4 py-2.5 w-full md:w-72">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-sm"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <p className="text-muted-foreground text-sm mb-8">{filtered.length} properties found</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((prop, i) => (
              <AnimatedSection key={prop.slug} delay={i * 0.05}>
                <PropertyCard
                  image={prop.image}
                  title={prop.title}
                  location={prop.location}
                  price={prop.price}
                  type={prop.type}
                  area={prop.area}
                  beds={prop.beds}
                  baths={prop.baths}
                  slug={`/properties/${prop.slug}`}
                />
              </AnimatedSection>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No properties found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </main>
  );
};

export default Properties;
