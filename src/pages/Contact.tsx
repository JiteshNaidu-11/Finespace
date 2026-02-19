import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import CTABanner from "@/components/CTABanner";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <main>
      {/* Hero */}
      <section className="bg-primary section-padding-sm">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
            <h1 className="heading-display text-primary-foreground mt-3 mb-4">Contact Us</h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Have a question or want to discuss your property needs? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Map & Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Map + Info */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatedSection>
                <div className="glass-card overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6042310724447!2d77.6121269748418!3d12.997146387320589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16f12c993c25%3A0xa5521d10bfc8c682!2s27%2C%20Ahmed%20Sait%20Rd%2C%20Frazer%20Town%2C%20Bengaluru%2C%20Karnataka%20560005!5e0!3m2!1sen!2sin!4v1771477701671!5m2!1sen!2sin"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Office Location"
                    className="rounded-t-2xl"
                  />
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-lg mb-4">Our Office</h3>
                    <ul className="space-y-4 text-sm">
                      <li className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">92/93 Pearl Plaza, Frazer Town
                        <br />Bengaluru, Karnataka 560005</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-accent shrink-0" />
                        <a href="tel:+919876543210" className="text-muted-foreground hover:text-accent transition-colors">+91 98451 93411</a>
                      </li>
                      <li className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-accent shrink-0" />
                        <a href="mailto:info@shreerajvansh.com" className="text-muted-foreground hover:text-accent transition-colors">finespacerealty@gmail.com</a>
                      </li>
                      <li className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-accent shrink-0" />
                        <span className="text-muted-foreground">Mon - Sat: 9.30 AM - 6.30 PM <br />Sunday: By Appointment</span>
                      </li>
                    </ul>
                    <a
                      href="https://maps.google.com/?q=Vijay+Nagar+Indore"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-accent mt-6 inline-flex items-center gap-2 text-sm w-full justify-center"
                    >
                      <MapPin className="w-4 h-4" /> Open in Google Maps
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="right">
                <div className="glass-card p-8">
                  <h3 className="font-heading font-bold text-2xl mb-2">Send Us a Message</h3>
                  <p className="text-muted-foreground text-sm mb-8">Fill out the form and our team will get back to you within 24 hours.</p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Phone</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Subject</label>
                        <select
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                        >
                          <option value="">Select subject</option>
                          <option>Property Inquiry</option>
                          <option>Selling Property</option>
                          <option>Investment Advisory</option>
                          <option>General Inquiry</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Message</label>
                      <textarea
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm resize-none"
                        placeholder="Tell us about your property requirements..."
                      />
                    </div>
                    <button type="submit" className="btn-accent w-full flex items-center justify-center gap-2 py-4 text-base">
                      <Send className="w-5 h-5" /> Send Message
                    </button>
                  </form>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
};

export default Contact;
