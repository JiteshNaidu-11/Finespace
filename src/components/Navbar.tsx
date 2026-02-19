import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.jpeg";
import path from "path";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },

    // {label: "Services", path: "/services"},
  { label: "Properties", path: "/properties" },
  
    { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:block bg-primary text-primary-foreground text-sm">
        <div className="container-custom flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="w-3.5 h-3.5" />
              +91 98451 93411
            </a>
            <a href="mailto:finespacerealty@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Mail className="w-3.5 h-3.5" />
              finespacerealty@gmail.com
            </a>
          </div>
          <p>Bangalore's Trusted Real Estate Partner</p>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-card/95 backdrop-blur-xl shadow-lg border-b border-border/50"
            : "bg-card/80 backdrop-blur-md"
        }`}
      >
        <div className="container-custom flex items-center justify-between h-20 md:h-24">
          <Link to="/" className="flex items-center shrink-0">
            <img src={logo} alt="Finespace Realty" className="h-20 md:h-24 w-auto object-contain" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? "text-accent bg-accent/10"
                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-accent ml-3 text-sm py-2.5 px-5">
              Get in Touch
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile menu - full overlay matching design */}
      <AnimatePresence>
        {isOpen && (
          <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
          />
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-0 z-50 md:hidden flex flex-col bg-stone-50 shadow-2xl overflow-hidden"
          >
            {/* Header: logo + close */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-stone-200/80 bg-stone-50">
              <Link to="/" onClick={() => setIsOpen(false)} className="shrink-0">
                <img src={logo} alt="Shree Rajvansh Real Estate" className="h-16 w-auto object-contain" />
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="shrink-0 w-10 h-10 rounded-lg bg-stone-200/90 flex items-center justify-center text-foreground hover:bg-stone-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav links + CTA */}
            <nav className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`py-2.5 text-base font-medium transition-colors text-stone-800 ${
                    location.pathname === link.path
                      ? "text-accent"
                      : "hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-accent text-center w-full py-3.5 rounded-xl font-semibold mt-2"
              >
                Get in Touch
              </Link>
            </nav>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
