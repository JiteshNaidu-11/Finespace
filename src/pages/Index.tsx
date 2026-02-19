import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Home, Building, ArrowRight, Star, ChevronLeft, ChevronRight, Shield, Users, Award, TrendingUp, Quote, Calendar } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import PropertyCard from "@/components/PropertyCard";
import CTABanner from "@/components/CTABanner";
import Counter from "@/components/Counter";
import BankCarousel from "@/components/BankCarousel";
import PartnersSection from "@/components/PartnersSection";
import { getFeaturedProperties } from "@/data/properties";

import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";

const heroSlides = [
  { image: hero1, title: "Elevating Real Estate  ", subtitle: " Since 2004 Your trusted partner in buying, selling, and constructing premium properties in Bangalore " },
  { image: hero2, title: "Luxury Living Redefined", subtitle: "Discover villas and premium residences for modern families" },
  { image: hero3, title: "Invest in Your Future", subtitle: "Strategic plots and commercial spaces with high ROI" },
];

const featuredProperties = getFeaturedProperties();

const testimonials = [
  {
    company: "Axis Bank",
    role: "Axis Bank- Corporate Client",
    text:
      "Finespace Realty helped us find the perfect commercial space for our new branch. Their understanding of our requirements and market knowledge was impressive.",
    
  },
  {
    company: "Miniso",
    role: "Miniso- Retail Partner",
    text:
      "Working with Mohammed and his team was a pleasure. They understood our vision and helped us secure multiple prime locations for our retail expansion in Bangalore.",
  },
  {
    company: "Samsung India",
    role: "Corporate Client",
    text:
      "Finespace Realty's expertise in the Bangalore market is unmatched. Their professional approach and attention to detail made our property acquisition seamless.",
  },
];


const stats = [
  { icon: Home, value: "500+", label: "Properties Sold" },
  { icon: Users, value: "1000+", label: "Happy Families" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: TrendingUp, value: "₹200 Cr+", label: "Worth Transacted" },
];

const blogPosts = [
  { image: blog1, title: "इंदौर में प्रॉपर्टी निवेश के 5 बेहतरीन क्षेत्र", date: "15 Jan 2025", category: "Investment" },
  { image: blog2, title: "होम लोन लेते समय इन बातों का रखें ध्यान", date: "10 Jan 2025", category: "Finance" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <img
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
              className="w-full h-full object-cover animate-slow-zoom"
            />
          </motion.div>
        </AnimatePresence>
        <div className="overlay-gradient" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center container-custom text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="heading-display text-card mb-4 max-w-4xl">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-card/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                {heroSlides[currentSlide].subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="w-full max-w-3xl glass-card p-3 flex flex-col md:flex-row gap-3"
          >
            <div className="flex-1 flex items-center gap-2 bg-background rounded-xl px-4 py-3">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by location, property type..."
                className="w-full bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-sm"
              />
            </div>
            <div className="flex items-center gap-2 bg-background rounded-xl px-4 py-3">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <select className="bg-transparent outline-none text-foreground text-sm">
                <option>All Locations</option>
                <option>Vijay Nagar</option>
                <option>Super Corridor</option>
                <option>Scheme No. 78</option>
                <option>AB Road</option>
              </select>
            </div>
            <button className="btn-accent flex items-center justify-center gap-2 whitespace-nowrap">
              <Search className="w-4 h-4" /> Search
            </button>
          </motion.div>

          {/* Slide indicators */}
          <div className="flex gap-2 mt-8">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === currentSlide ? "w-10 bg-accent" : "w-4 bg-card/40 hover:bg-card/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative -mt-16 z-20 container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className="min-w-0">
              <div className="glass-card p-4 md:p-6 text-center card-hover h-full min-h-[130px] md:min-h-0 flex flex-col justify-center items-center">
                <stat.icon className="w-7 h-7 md:w-8 md:h-8 text-accent shrink-0 mb-2 md:mb-3" />
                <p className="font-heading text-xl md:text-3xl font-bold text-accent leading-tight">
                  <Counter value={stat.value} />
                </p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1 line-clamp-2">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* SELLING OPTIONS */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            label="What We Offer"
            title="Your Complete Real Estate Solution"
            subtitle="Whether you're buying, selling, or investing — we've got you covered with expert guidance."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Home, title: "Buy Property", desc: "Find your dream home from our curated collection of premium properties in Bangalore." },
              { icon: Building, title: "Sell Property", desc: "Get the best value for your property with our expert market analysis and wide buyer network." },
              { icon: TrendingUp, title: "Invest Smart", desc: "Maximize returns with our investment advisory services backed by deep market insights." },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="glass-card p-8 text-center card-hover group">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                    <item.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR PROPERTIES */}
      <section className="section-padding bg-warm">
        <div className="container-custom">
          <SectionHeading
            label="Featured Listings"
            title="Popular Properties in Bangalore"
            subtitle="Handpicked premium properties that match your lifestyle and investment goals."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((prop, i) => (
              <AnimatedSection key={prop.slug} delay={i * 0.1}>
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
          <div className="text-center mt-10">
            <Link to="/properties" className="btn-outline-accent inline-flex items-center gap-2">
              View All Properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            label="Why Choose Us"
            title="Trusted by 1000+ Families in Bangalore"
            subtitle="We bring transparency, trust, and expertise to every property transaction."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "100% Verified", desc: "Every property is legally verified and RERA compliant." },
              { icon: Award, title: "Best Price Guarantee", desc: "We ensure you get the best market price, always." },
              { icon: Users, title: "Expert Guidance", desc: "Our experienced team guides you at every step." },
              { icon: TrendingUp, title: "High ROI", desc: "Strategic locations with proven appreciation history." },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <SectionHeading
            label="Testimonials"
            title="What Our Clients Say"
            subtitle="Real stories from real people who found their dream property with us."
            light
          />
          <div className="max-w-3xl mx-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <Quote className="w-12 h-12 text-accent mx-auto mb-6 opacity-50" />
                <p className="text-primary-foreground/90 text-lg md:text-xl leading-relaxed mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div className="flex justify-center gap-1 mb-4">
                  {/* {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))} */}
                </div>
                <p className="font-heading font-bold text-lg text-primary-foreground">
                  {/* {testimonials[currentTestimonial].name} */}
                </p>
                <p className="text-primary-foreground/60 text-sm">
                  {testimonials[currentTestimonial].role}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-3 mt-8">
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:bg-primary-foreground/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:bg-primary-foreground/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG */}
      {/* <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            label="From Our Blog"
            title="Latest News & Articles"
            subtitle="Stay updated with the latest real estate trends, tips, and market insights."
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <Link to="/blog" className="group block">
                  <div className="glass-card overflow-hidden card-hover">
                    <div className="relative h-52 overflow-hidden">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                      <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </div>
                      <h3 className="font-heading font-bold text-lg group-hover:text-accent transition-colors">
                        {post.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/blog" className="btn-outline-accent inline-flex items-center gap-2">
              View All Posts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section> */}

      {/* TRUSTED BY INDORE'S BEST - PARTNERS */}
      <PartnersSection />

      {/* TRUSTED PARTNERS / BANK SECTION */}
      <section className="section-padding-sm bg-warm">
        <div className="container-custom">
          <SectionHeading
            label="Our Partners"
            title="Trusted Banking & Channel Partners"
            subtitle="We work with India's leading banks and financial institutions."
          />
          <div className="mt-8">
            <BankCarousel />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </main>
  );
};

export default Index;
