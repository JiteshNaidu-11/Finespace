import { motion } from "framer-motion";
import { MapPin, Maximize, BedDouble, Bath, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface PropertyCardProps {
  image: string;
  title: string;
  location: string;
  price: string;
  type: string;
  area: string;
  beds?: string;
  baths?: string;
  slug?: string;
}

const PropertyCard = ({ image, title, location, price, type, area, beds, baths, slug }: PropertyCardProps) => {
  const detailUrl = slug && slug !== "#" ? slug : null;
  const card = (
    <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500 border border-border/50 h-full flex flex-col"
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
        <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
          {type}
        </span>
        <span className="absolute bottom-4 left-4 font-heading font-bold text-xl text-card">
          {price}
        </span>
      </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-heading font-bold text-lg mb-1.5 text-foreground group-hover:text-accent transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
            <MapPin className="w-3.5 h-3.5" />
            {location}
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4 mt-auto">
            <div className="flex items-center gap-1.5">
              <Maximize className="w-3.5 h-3.5" />
              {area}
            </div>
            {beds && (
              <div className="flex items-center gap-1.5">
                <BedDouble className="w-3.5 h-3.5" />
                {beds}
              </div>
            )}
            {baths && (
              <div className="flex items-center gap-1.5">
                <Bath className="w-3.5 h-3.5" />
                {baths}
              </div>
            )}
            {detailUrl ? (
              <span className="ml-auto flex items-center gap-1 text-accent font-medium group-hover:gap-2 transition-all duration-300">
                Details <ArrowRight className="w-3.5 h-3.5" />
              </span>
            ) : null}
          </div>
        </div>
      </motion.div>
  );
  return detailUrl ? <Link to={detailUrl} className="block">{card}</Link> : card;
};

export default PropertyCard;
