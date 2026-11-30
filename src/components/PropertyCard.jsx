import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Ruler } from "lucide-react";
import { Link } from "react-router-dom";
import ComparePropertyButton from "./ComparePropertyButton";

const formatPrice = (amount) =>
  `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

function PropertyCard({ property, saved, onSave }) {
  return (
    <article className="property-card group overflow-hidden rounded-2xl border border-[#eeede8] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(30,50,40,0.09)]">
      <div className="relative h-[245px] overflow-hidden">
        <img
          src={property.image}
          alt={property.name}
          loading="lazy"
          className="property-image h-full w-full object-cover"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-bold tracking-[1.5px] text-[#193c32]">
          {property.tag}
        </div>
        <button
          type="button"
          onClick={() => onSave(property.id)}
          aria-label={saved ? `Remove ${property.name} from wishlist` : `Save ${property.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition ${
            saved
              ? "bg-[#193c32] text-white"
              : "bg-white/95 text-[#193c32] hover:bg-[#193c32] hover:text-white"
          }`}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-[#193c32]/90 px-3 py-1.5 text-[11px] text-white backdrop-blur">
          <MapPin size={12} />
          {property.location}
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[1.6px] text-[#a18a66]">
              {property.type}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#193c32]">
              {property.name}
            </h3>
          </div>
          <ArrowUpRight
            size={19}
            className="mt-1 shrink-0 text-[#9b9f96] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b18b52]"
          />
        </div>

        <div className="mt-5 flex items-center gap-4 border-y border-[#f0efeb] py-3 text-[11px] text-[#737d76]">
          <span className="flex items-center gap-1.5">
            <BedDouble size={15} /> {property.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath size={15} /> {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Ruler size={14} /> {property.area.toLocaleString("en-IN")} sq.ft.
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] text-[#929a93]">Listed at</p>
            <p className="mt-0.5 text-lg font-bold text-[#193c32]">
              {formatPrice(property.price)}
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <ComparePropertyButton propertyId={property.id} className="w-full px-2 text-[10px]" />
          <Link
            to={`/properties/${property.id}`}
            className="inline-flex items-center justify-center rounded-full border border-[#dce3dc] px-2 py-2.5 text-xs font-semibold text-[#193c32] transition hover:border-[#193c32] hover:bg-[#193c32] hover:text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
