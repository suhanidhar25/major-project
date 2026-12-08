import { ArrowUpRight, Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import { formatIndianCurrency } from "../utils/formatting";

const formatPrice = formatIndianCurrency;
const formatPricePerFoot = (amount) =>
  `₹${Math.round(amount).toLocaleString("en-IN")}`;

function getHighlights(properties) {
  return {
    lowestPrice: Math.min(...properties.map((property) => property.price)),
    largestArea: Math.max(...properties.map((property) => property.area)),
    lowestPricePerFoot: Math.min(
      ...properties.map((property) => property.price / property.area),
    ),
  };
}

function isPricePerFootWinner(property, highlights) {
  return property.price / property.area === highlights.lowestPricePerFoot;
}

function Highlight({ active, children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${
        active ? "font-bold text-[#0F3D3A]" : "text-[#56645a]"
      }`}
    >
      {active && <Check size={14} className="text-[#a7824d]" />}
      {children}
      {active && (
        <span className="rounded-full bg-[#f5eddf] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#8e6d3e]">
          Best
        </span>
      )}
    </span>
  );
}

function PropertyActions({ property, onRemove }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <Link
        to={`/properties/${property.id}`}
        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0F3D3A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1A504A]"
      >
        View details <ArrowUpRight size={14} />
      </Link>
      <button
        type="button"
        onClick={() => onRemove(property.id)}
        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#e4e7e1] px-4 py-2.5 text-xs font-semibold text-[#6f7a71] transition hover:border-[#0F3D3A] hover:text-[#0F3D3A]"
      >
        <X size={14} /> Remove
      </button>
    </div>
  );
}

function PropertyComparisonTable({ properties, onRemove }) {
  const highlights = getHighlights(properties);
  const rows = [
    {
      label: "Location",
      render: (property) => `${property.location} · ${property.neighbourhood}`,
    },
    {
      label: "Price",
      render: (property) => (
        <Highlight active={property.price === highlights.lowestPrice}>
          {formatPrice(property.price)}
        </Highlight>
      ),
    },
    {
      label: "Property type",
      render: (property) =>
        property.type === "Independent House" ? "House" : property.type,
    },
    { label: "Configuration", render: (property) => `${property.beds} BHK` },
    { label: "Bathrooms", render: (property) => `${property.baths} bathrooms` },
    {
      label: "Area",
      render: (property) => (
        <Highlight active={property.area === highlights.largestArea}>
          {property.area.toLocaleString("en-IN")} sq. ft.
        </Highlight>
      ),
    },
    {
      label: "Price per sq. ft.",
      render: (property) => (
        <Highlight active={isPricePerFootWinner(property, highlights)}>
          {formatPricePerFoot(property.price / property.area)} / sq. ft.
        </Highlight>
      ),
    },
    {
      label: "Amenities",
      render: (property) => (
        <ul className="space-y-2">
          {property.amenities.map((amenity) => (
            <li key={amenity} className="flex items-start gap-2 text-xs leading-5 text-[#657168]">
              <Check size={14} className="mt-0.5 shrink-0 text-[#0F3D3A]" />
              {amenity}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-[#e6e8e2] bg-white shadow-[0_10px_35px_rgba(30,50,40,0.05)] md:block">
        <table className="w-full min-w-[980px] table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-[170px]" />
            {properties.map((property) => (
              <col key={property.id} />
            ))}
          </colgroup>
          <thead>
            <tr className="bg-[#f5f6f2]">
              <th className="p-5 text-[10px] font-bold uppercase tracking-[1.5px] text-[#89938c]">
                Feature
              </th>
              {properties.map((property) => (
                <th key={property.id} className="border-l border-[#e8ebe5] p-5 align-top">
                  <img
                    src={property.image}
                    alt={property.name}
                    loading="lazy"
                    className="h-36 w-full rounded-xl object-cover"
                  />
                  <p className="mt-4 font-display text-lg font-semibold text-[#0F3D3A]">
                    {property.name}
                  </p>
                  <PropertyActions property={property} onRemove={onRemove} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={row.label}
                className={`border-t border-[#e8ebe5] ${
                  rowIndex % 2 === 0 ? "bg-white" : "bg-[#fbfbf9]"
                }`}
              >
                <th className="p-5 text-xs font-bold text-[#536258]">{row.label}</th>
                {properties.map((property) => (
                  <td key={property.id} className="border-l border-[#e8ebe5] p-5 text-sm">
                    {row.render(property)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:hidden">
        {properties.map((property) => (
          <article
            key={property.id}
            className="overflow-hidden rounded-2xl border border-[#e6e8e2] bg-white shadow-[0_10px_35px_rgba(30,50,40,0.05)]"
          >
            <img
              src={property.image}
              alt={property.name}
              loading="lazy"
              className="h-52 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="font-display text-xl font-semibold text-[#0F3D3A]">
                {property.name}
              </h2>
              <PropertyActions property={property} onRemove={onRemove} />
              <dl className="mt-5 divide-y divide-[#eef0eb]">
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-xs font-semibold text-[#89938c]">Location</dt>
                  <dd className="max-w-[65%] text-right text-xs text-[#536258]">
                    {property.location} · {property.neighbourhood}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-xs font-semibold text-[#89938c]">Price</dt>
                  <dd className="text-right text-xs">
                    <Highlight active={property.price === highlights.lowestPrice}>
                      {formatPrice(property.price)}
                    </Highlight>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-xs font-semibold text-[#89938c]">Property type</dt>
                  <dd className="text-right text-xs text-[#536258]">
                    {property.type === "Independent House" ? "House" : property.type}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-xs font-semibold text-[#89938c]">Configuration</dt>
                  <dd className="text-right text-xs text-[#536258]">{property.beds}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-xs font-semibold text-[#89938c]">Bathrooms</dt>
                  <dd className="text-right text-xs text-[#536258]">{property.baths}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-xs font-semibold text-[#89938c]">Area</dt>
                  <dd className="text-right text-xs">
                    <Highlight active={property.area === highlights.largestArea}>
                      {property.area.toLocaleString("en-IN")} sq. ft.
                    </Highlight>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-xs font-semibold text-[#89938c]">Price per sq. ft.</dt>
                  <dd className="text-right text-xs">
                    <Highlight active={isPricePerFootWinner(property, highlights)}>
                      {formatPricePerFoot(property.price / property.area)} / sq. ft.
                    </Highlight>
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="mb-2 text-xs font-semibold text-[#89938c]">Amenities</dt>
                  <dd>
                    <ul className="grid grid-cols-2 gap-2">
                      {property.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-start gap-1.5 text-[11px] leading-5 text-[#657168]">
                          <Check size={13} className="mt-0.5 shrink-0 text-[#0F3D3A]" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default PropertyComparisonTable;
