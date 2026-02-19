import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Maximize,
  Home,
  Heart,
  Share2,
  Printer,
  Calendar,
  Clock,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import { getPropertyBySlug, getRelatedProperties } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import AnimatedSection from "@/components/AnimatedSection";
import CTABanner from "@/components/CTABanner";

const PropertyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const property = slug ? getPropertyBySlug(slug) : undefined;
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [tourForm, setTourForm] = useState({ date: "", time: "", name: "", phone: "", email: "", message: "" });

  const related = property ? getRelatedProperties(property.slug) : [];

  if (!property) return <Navigate to="/properties" replace />;

  const gallery = property.gallery?.length ? property.gallery : [property.image];

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submit - could wire to API later
  };

  return (
    <main>
      {/* Top bar: Back + Title + Actions */}
      <div className="border-b border-border bg-card/80">
        <div className="container-custom py-6">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div>
              <h1 className="font-heading font-bold text-2xl md:text-3xl text-foreground">{property.title}</h1>
              <p className="flex items-center gap-2 text-muted-foreground text-sm mt-2">
                <MapPin className="w-4 h-4 shrink-0" />
                {property.address}
              </p>
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full">
                  • {property.status}
                </span>
                <span className="text-muted-foreground text-sm">Recently listed</span>
                <span className="text-muted-foreground text-sm">{property.area}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button type="button" className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label="Save">
                <Heart className="w-5 h-5 text-muted-foreground" />
              </button>
              <button type="button" className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label="Share">
                <Share2 className="w-5 h-5 text-muted-foreground" />
              </button>
              <button type="button" className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label="Print">
                <Printer className="w-5 h-5 text-muted-foreground" />
              </button>
              <p className="font-heading font-bold text-xl md:text-2xl text-accent">{property.price}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <section className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3 relative aspect-[16/10] rounded-2xl overflow-hidden bg-muted">
            <img
              src={gallery[selectedImageIndex]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
              {property.type}
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {gallery.slice(0, 4).map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedImageIndex(i)}
                className={`aspect-[16/10] rounded-xl overflow-hidden border-2 transition-colors ${
                  selectedImageIndex === i ? "border-accent" : "border-transparent hover:border-border"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content: Info + Sidebar */}
      <section className="container-custom pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Overview, Details, Location */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedSection>
              <div className="glass-card p-6">
                <div className="flex flex-wrap gap-6 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Maximize className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Area (Sqft)</p>
                      <p className="font-heading font-bold">{property.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Home className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Type</p>
                      <p className="font-heading font-bold">{property.category}</p>
                    </div>
                  </div>
                </div>
                <h2 className="font-heading font-bold text-lg mb-3">Overview</h2>
                <p className="text-muted-foreground leading-relaxed">{property.overview}</p>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="glass-card p-6">
                <h2 className="font-heading font-bold text-lg mb-4">Details</h2>
                <ul className="grid sm:grid-cols-2 gap-3 text-sm">
                  <li className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Area (Sqft)</span>
                    <span className="font-medium">{property.area}</span>
                  </li>
                  <li className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Status</span>
                    <span className="font-medium">{property.status}</span>
                  </li>
                  {property.baths && (
                    <li className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Baths</span>
                      <span className="font-medium">{property.baths}</span>
                    </li>
                  )}
                  <li className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-medium text-accent">{property.price}</span>
                  </li>
                  {property.beds && (
                    <li className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Beds</span>
                      <span className="font-medium">{property.beds}</span>
                    </li>
                  )}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="glass-card p-6">
                <h2 className="font-heading font-bold text-lg mb-4">Location</h2>
                <p className="text-muted-foreground text-sm mb-4">{property.address}</p>
                <a
                  href="https://www.google.com/maps/search/Indore+Madhya+Pradesh"
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent text-sm font-medium hover:underline inline-block mb-4"
                >
                  View larger map
                </a>
                <div className="rounded-xl overflow-hidden border border-border">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117757.50994949046!2d75.78224239999999!3d22.7195687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Property location"
                    className="w-full"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Schedule Tour + Contact */}
          <div className="space-y-6">
            <AnimatedSection>
              <div className="glass-card p-6 sticky top-24">
                <h2 className="font-heading font-bold text-lg mb-4">Schedule A Tour</h2>
                <form onSubmit={handleTourSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="date"
                        value={tourForm.date}
                        onChange={(e) => setTourForm((f) => ({ ...f, date: e.target.value }))}
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="time"
                        value={tourForm.time}
                        onChange={(e) => setTourForm((f) => ({ ...f, time: e.target.value }))}
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Name"
                    value={tourForm.name}
                    onChange={(e) => setTourForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={tourForm.phone}
                    onChange={(e) => setTourForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={tourForm.email}
                    onChange={(e) => setTourForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                  <textarea
                    placeholder="Message"
                    value={tourForm.message}
                    onChange={(e) => setTourForm((f) => ({ ...f, message: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                  <button type="submit" className="btn-accent w-full inline-flex items-center justify-center gap-2">
                    Submit a tour request <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="glass-card p-6">
                <h2 className="font-heading font-bold text-lg mb-4">Contact Shree Rajvansh Real Estate</h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    123 MG Road, Indore, Madhya Pradesh 452001
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <a href="tel:+919876543210" className="hover:text-accent transition-colors">+91 98765 43210</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent shrink-0" />
                    <a href="mailto:info@shreerajvansh.com" className="hover:text-accent transition-colors">info@shreerajvansh.com</a>
                  </li>
                </ul>
                <Link to="/contact" className="inline-flex items-center gap-2 text-accent font-medium text-sm mt-4 hover:underline">
                  View contact page <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Related properties */}
      {related.length > 0 && (
        <section className="section-padding bg-warm">
          <div className="container-custom">
            <h2 className="font-heading font-bold text-xl mb-6">Related Properties</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((prop) => (
                <AnimatedSection key={prop.slug}>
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
          </div>
        </section>
      )}

      <CTABanner />
    </main>
  );
};

export default PropertyDetail;
