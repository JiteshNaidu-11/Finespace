import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const CTABanner = () => {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom text-center relative z-10">
        <AnimatedSection>
          <h2 className="heading-display text-primary-foreground mb-6">
            Ready to Find Your Dream Property?
          </h2>
          <p className="text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Let our experts help you find the perfect property in Indore. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-accent text-base flex items-center gap-2 px-8 py-4">
              Contact Us Today <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:+919876543210" className="btn-outline-accent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 flex items-center gap-2 px-8 py-4">
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CTABanner;
