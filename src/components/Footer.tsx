import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, ArrowUp } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <img src={logo} alt="Finespace Realty" className="h-20 md:h-24 w-auto object-contain" />
            </Link>
            <p className="text-sm opacity-70 leading-relaxed mb-4">
              Your trusted partner in real estate since 2004. Providing comprehensive property solutions in Bangalore and beyond
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {["Home", "About Us", "Properties", "Blog", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" us", "").replace(" ", "-")}`} className="opacity-70 hover:opacity-100 hover:text-accent transition-all">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Property Types</h4>
            <ul className="space-y-2.5 text-sm">
              {["Residential Plots", "Commercial Plots", "Flats & Apartments", "Farm House", "Villas", "Office Space"].map((item) => (
                <li key={item}>
                  <Link to="/properties" className="opacity-70 hover:opacity-100 hover:text-accent transition-all">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                <span className="opacity-70">92/93 Pearl Plaza, Frazer Town
Bengaluru, Karnataka 560005</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:+91 9845193411" className="opacity-70 hover:opacity-100 transition-opacity">+91 9845193411</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:finespacerealty@gmail.com" className="opacity-70 hover:opacity-100 transition-opacity">finespacerealty@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm opacity-60">
          <p>© 2023 Finespace Realty. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="#" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
            <Link to="#" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <button onClick={scrollToTop} className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-accent text-accent-foreground shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center">
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
};

export default Footer;
