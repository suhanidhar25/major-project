import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Ruler } from "lucide-react";
import { Link } from "react-router-dom";
import ComparePropertyButton from "./ComparePropertyButton";
import { formatIndianCurrency } from "../utils/formatting";

const formatPrice = formatIndianCurrency;

function PropertyCard({ property, saved, onSave }) {
  return (
    <article className="property-card group overflow-hidden rounded-2xl border border-[#0F3D3A]/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,61,58,0.12)]">
      <div className="relative h-[245px] overflow-hidden">
        <img
          src={property.image}
          alt={property.name}
          loading="lazy"
          className="property-image h-full w-full object-cover"
        />
        <div className="absolute left-4 top-4 rounded-full bg-[#FEFFC9] px-3 py-1.5 text-[9px] font-bold tracking-[1.5px] text-[#0F3D3A]">
          {property.tag}
        </div>
        <button
          type="button"
          onClick={() => onSave(property.id)}
          aria-label={saved ? `Remove ${property.name} from wishlist` : `Save ${property.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition ${
            saved
              ? "bg-[#0F3D3A] text-white"
              : "bg-white/95 text-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-white"
          }`}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-[#0F3D3A]/90 px-3 py-1.5 text-[11px] text-white backdrop-blur">
          <MapPin size={12} />
          {property.location}
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[1.6px] text-[#0F3D3A]/65">
              {property.type}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#0F3D3A]">
              {property.name}
            </h3>
          </div>
          <ArrowUpRight
            size={19}
            className="mt-1 shrink-0 text-[#0F3D3A]/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#0F3D3A]"
          />
        </div>

        <div className="mt-5 flex items-center gap-4 border-y border-[#0F3D3A]/10 py-3 text-[11px] text-[#0F3D3A]/70">
          <span className="flex items-center gap-1.5">
            <BedDouble size={15} /> {property.beds} BHK
          </span>
          <span className="flex items-center gap-1.5">
            <Bath size={15} /> {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Ruler size={14} /> {property.area.toLocaleString("en-IN")} sq. ft.
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] text-[#0F3D3A]/55">Listed at</p>
            <p className="mt-0.5 text-lg font-bold text-[#0F3D3A]">
              {formatPrice(property.price)}
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <ComparePropertyButton propertyId={property.id} className="w-full px-2 text-[10px]" />
          <Link
            to={`/properties/${property.id}`}
            className="inline-flex items-center justify-center rounded-full border border-[#0F3D3A]/20 px-2 py-2.5 text-xs font-semibold text-[#0F3D3A] transition hover:border-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
