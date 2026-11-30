import { useState } from "react";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Check,
  Heart,
  MapPin,
  Phone,
  Ruler,
  Share2,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import properties from "../data/properties";
import ComparePropertyButton from "../components/ComparePropertyButton";
import useComparison from "../context/useComparison";

const formatPrice = (amount) =>
  `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

function PropertyDetailsPage({ savedProperties, onSave }) {
  const { propertyId } = useParams();
  const property = properties.find((item) => item.id === Number(propertyId));
  const [activeImage, setActiveImage] = useState(0);
  const { selectedIds } = useComparison();

  if (!property) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fafaf8] px-5">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#b18b52]">
            Listing unavailable
          </p>
          <h1 className="mt-3 font-display text-4xl text-[#193c32]">
            We couldn’t find that property
          </h1>
          <Link
            to="/#properties"
            className="mt-6 inline-flex rounded-full bg-[#193c32] px-6 py-3 text-sm font-semibold text-white"
          >
            Back to properties
          </Link>
        </div>
      </main>
    );
  }

  const isSaved = savedProperties.includes(property.id);
  const gallery = property.gallery || [property.image];

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <header className="sticky top-0 z-40 border-b border-[#eae9e4] bg-[#fafaf8]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193c32] font-display text-xl text-[#e7c995]">
              H
            </span>
            <span className="text-xl font-bold tracking-tight text-[#193c32]">
              HomeValue<span className="text-[#bd9860]">.</span>
            </span>
          </Link>
          <Link
            to="/#properties"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#193c32] transition hover:text-[#b18b52]"
          >
            <ArrowLeft size={16} /> Back to properties
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 py-8 md:px-10 md:py-12">
        <div className="grid gap-3 md:grid-cols-[1.7fr_1fr]">
          <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-[#e8ebe5] md:min-h-[500px]">
            <img
              src={gallery[activeImage]}
              alt={`${property.name} interior view ${activeImage + 1}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-[1.4px] text-[#193c32]">
              {property.tag}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
            {gallery.slice(1, 3).map((image, index) => (
              <button
                type="button"
                key={image}
                onClick={() => setActiveImage(index + 1)}
                aria-label={`View property image ${index + 2}`}
                className={`group relative min-h-[145px] overflow-hidden rounded-2xl bg-[#e8ebe5] md:min-h-0 ${
                  activeImage === index + 1 ? "ring-2 ring-[#b18b52]" : ""
                }`}
              >
                <img
                  src={image}
                  alt={`${property.name} view ${index + 2}`}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_350px]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#b18b52]">
              {property.type}
            </p>
            <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-4xl font-medium text-[#193c32] md:text-5xl">
                  {property.name}
                </h1>
                <p className="mt-3 flex items-center gap-2 text-sm text-[#77847b]">
                  <MapPin size={16} className="text-[#b18b52]" />
                  {property.location} · {property.neighbourhood}
                </p>
              </div>
              <p className="text-2xl font-bold text-[#193c32]">
                {formatPrice(property.price)}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-[#e8ebe5] bg-white p-5">
              {[
                {
                  key: "bedrooms",
                  icon: <BedDouble size={18} />,
                  label: `${property.beds} Bedrooms`,
                },
                {
                  key: "bathrooms",
                  icon: <Bath size={18} />,
                  label: `${property.baths} Bathrooms`,
                },
                {
                  key: "area",
                  icon: <Ruler size={18} />,
                  label: `${property.area.toLocaleString("en-IN")} sq.ft.`,
                },
              ].map(({ key, icon, label }) => (
                <div key={key} className="flex flex-col items-center gap-2 text-center">
                  <span className="text-[#a7824d]">{icon}</span>
                  <span className="text-xs font-semibold text-[#536258]">{label}</span>
                </div>
              ))}
            </div>

            <section className="mt-10">
              <h2 className="font-display text-2xl text-[#193c32]">
                About this property
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#77847b]">
                {property.description}
              </p>
            </section>

            <section className="mt-10">
              <h2 className="font-display text-2xl text-[#193c32]">Amenities</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 rounded-xl border border-[#e8ebe5] bg-white p-4 text-sm text-[#536258]"
                  >
                    <Check size={16} className="shrink-0 text-[#b18b52]" />
                    {amenity}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-10 rounded-2xl border border-[#e8ebe5] bg-white p-6 md:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#b18b52]">
                Compare homes
              </p>
              <h2 className="mt-2 font-display text-2xl text-[#193c32]">
                Keep your shortlist side by side
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#77847b]">
                Add this home to your comparison shortlist to review its price,
                size and room count alongside other properties.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ComparePropertyButton propertyId={property.id} />
                {selectedIds.length >= 2 && (
                  <Link
                    to="/compare"
                    className="rounded-full bg-[#193c32] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#285447]"
                  >
                    Compare {selectedIds.length} properties
                  </Link>
                )}
              </div>
              {selectedIds.length > 0 && (
                <p className="mt-3 text-xs text-[#89938c]" aria-live="polite">
                  {selectedIds.length} of 3 properties in your comparison
                </p>
              )}
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-[#e8ebe5] bg-white p-6 shadow-[0_12px_36px_rgba(30,50,40,0.06)] lg:sticky lg:top-24">
            <p className="text-xs font-semibold text-[#89938c]">Listed price</p>
            <p className="mt-1 font-display text-3xl text-[#193c32]">
              {formatPrice(property.price)}
            </p>
            <div className="mt-6 grid gap-3">
              <button
                type="button"
                onClick={() => onSave(property.id)}
                aria-pressed={isSaved}
                className={`flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition ${
                  isSaved
                    ? "bg-[#edf1eb] text-[#193c32]"
                    : "bg-[#193c32] text-white hover:bg-[#285447]"
                }`}
              >
                <Heart size={17} fill={isSaved ? "currentColor" : "none"} />
                {isSaved ? "Saved to wishlist" : "Save property"}
              </button>
              <a
                href="tel:+913300000000"
                className="flex items-center justify-center gap-2 rounded-full border border-[#dce3dc] px-5 py-3.5 text-sm font-semibold text-[#193c32] transition hover:border-[#193c32]"
              >
                <Phone size={16} /> Contact owner
              </a>
            </div>
            <div className="mt-6 border-t border-[#eef0eb] pt-5">
              <p className="text-sm font-bold text-[#193c32]">Aarav Realty</p>
              <p className="mt-1 text-xs leading-5 text-[#89938c]">
                Property owner · Usually responds within a day
              </p>
              <a
                href="mailto:owner@homevalue.example?subject=Property%20enquiry"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#a17c46] hover:text-[#193c32]"
              >
                <Share2 size={14} /> Email owner
              </a>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default PropertyDetailsPage;
