import { motion } from "framer-motion";
import { Shield, Users, Award, TrendingUp, Star, ChevronLeft, ChevronRight, Quote, Building, Home, Briefcase, Key } from "lucide-react";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import Counter from "@/components/Counter";
import aboutHero from "@/assets/about-hero.jpg";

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
];

const services = [
  { icon: Home, title: "Residential Properties", desc: "Premium flats, villas, and plots in prime locations across Indore." },
  { icon: Building, title: "Commercial Properties", desc: "Office spaces, shops, and commercial plots for your business needs." },
  { icon: Briefcase, title: "Property Management", desc: "Complete property management services for hassle-free ownership." },
  { icon: Key, title: "Rental Services", desc: "Find the perfect rental property or tenant with our expert assistance." },
  { icon: TrendingUp, title: "Investment Advisory", desc: "Strategic investment guidance for maximum returns on real estate." },
  { icon: Shield, title: "Legal Assistance", desc: "Complete legal support for property documentation and registration." },
];

const About = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img src={aboutHero} alt="About Finespace Realty" className="w-full h-full object-cover" />
        <div className="overlay-dark" />
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h1 className="heading-display text-card mt-3">Our Story & Mission</h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-accent font-semibold text-sm uppercase tracking-widest">Our Legacy of Excellence</span>
              <h2 className="heading-section mt-3 mb-6">Bangalore's Most Trusted Real Estate Company</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With over 20 years in the industry, Finespace Realty has established itself as a premier real estate company in Bangalore. Founded in 2004, we have successfully catered to prestigious clients including Samsung, Indigg, Savoury Restaurant, Axis Bank, Miniso, and many more.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
               We take pride in our comprehensive services that include buying, selling, construction, and specialized real estate consultancy. As members of BRAI and NAR, with our founder serving as the Zonal Head for Central Bangalore, we bring unparalleled expertise and connections to every transaction.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "500+", label: "Properties Sold" },
                  { value: "1000+", label: "Happy Clients" },
                  { value: "15+", label: "Years Experience" },
                  { value: "50+", label: "Projects Completed" },
                ].map((s, i) => (
                  <div key={i} className="p-4 rounded-xl bg-warm text-center">
                    <p className="font-heading text-2xl font-bold text-accent"><Counter value={s.value} /></p>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
<AnimatedSection direction="right">
  <div className="bg-muted/40 rounded-2xl shadow-xl p-6 md:p-8">

    {/* Section Label (matches left) */}
    <span className="text-accent font-semibold text-sm uppercase tracking-widest block mb-4">
      Founder & Managing Director
    </span>

    {/* Subtitle */}
    <p className="text-sm text-muted-foreground mb-6">
      Zonal Head for Central Bangalore
    </p>

    {/* Name (use SAME heading font as left) */}
    <h3 className="heading-section mb-4">
      Mohammed Farooq Rasheed
    </h3>

    {/* Description (already matches left) */}
    <p className="text-muted-foreground leading-relaxed mb-6">
      With over 20 years of industry experience, Mr. Rasheed serves as the
      Managing Director and COO of Finespace Realty. His vision and leadership
      have been instrumental in establishing the company as a trusted name in
      Bangalore&apos;s real estate market.
    </p>

    {/* Image */}
    <img
      src={aboutHero}
      alt="Mohammed Farooq Rasheed"
      className="w-full h-64 rounded-xl object-cover"
    />

  </div>
</AnimatedSection>

          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-warm">
        <div className="container-custom">
          <SectionHeading label="Our Services" title="What We Offer" subtitle="Comprehensive real estate services tailored to your needs." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="glass-card p-7 card-hover group">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent transition-colors duration-500">
                    <service.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <SectionHeading label="Testimonials" title="Client Stories" light />
          <div className="max-w-2xl mx-auto text-center">
            <Quote className="w-10 h-10 text-accent mx-auto mb-6 opacity-50" />
            <p className="text-primary-foreground/90 text-lg italic mb-6">"{testimonials[currentTestimonial].text}"</p>
            <div className="flex justify-center gap-1 mb-3">
              {/* {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-accent text-accent" />
              ))} */}
            </div>
            {/* <p className="font-heading font-bold text-primary-foreground">{testimonials[currentTestimonial].name}</p> */}
            <p className="text-primary-foreground/60 text-sm">{testimonials[currentTestimonial].role}</p>
            <div className="flex justify-center gap-3 mt-6">
              <button onClick={() => setCurrentTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length)} className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:bg-primary-foreground/10 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => setCurrentTestimonial((p) => (p + 1) % testimonials.length)} className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:bg-primary-foreground/10 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
};

export default About;
