import { motion } from "framer-motion";
import partner1 from "@/assets/partners/partner-1.svg";
import partner3 from "@/assets/partners/partner-3.svg";
import partner4 from "@/assets/partners/partner-4.svg";
import rrCity from "@/assets/partners/rr-city.png";
import bcmGroup from "@/assets/partners/bcm-group.png";
import hilink from "@/assets/partners/hilink.jpg";

const BORDER_COLORS = [
  "border-amber-500",
  "border-orange-500",
  "border-rose-500",
  "border-teal-500",
  "border-blue-500",
  "border-emerald-500",
];

const partners = [
  { src: partner1, name: "Partner" },
  { src: partner3, name: "Partner" },
  { src: partner4, name: "Partner" },
  { src: rrCity, name: "R.R. City" },
  { src: bcmGroup, name: "BCM Group" },
  { src: hilink, name: "Hi-Link Group" },
];

const PartnersSection = () => {
  const duplicated = [...partners, ...partners];

  return (
    <section className="section-padding bg-background">
      <div className="container-custom text-center">
        <motion.h2
          className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-10 md:mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
        >
          Trusted by the Bangalore&apos;s best
        </motion.h2>

        <div className="relative w-full overflow-hidden">
          <div className="flex items-center gap-8 md:gap-10 lg:gap-12 animate-partners-scroll w-max">
            {duplicated.map((partner, i) => {
              const colorClass = BORDER_COLORS[i % BORDER_COLORS.length];
              return (
              <div
                key={`${partner.name}-${i}`}
                className={`shrink-0 w-28 h-28 md:w-36 md:h-36 rounded-full border-4 ${colorClass} bg-card flex items-center justify-center p-3 shadow-lg hover:shadow-xl transition-all duration-300`}
              >
                <div className="w-full h-full rounded-full flex items-center justify-center overflow-hidden min-w-0 min-h-0">
                  <img
                    src={partner.src}
                    alt={partner.name}
                    className="w-full h-full object-contain object-center"
                  />
                </div>
              </div>
            );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
