import { useMemo, useState } from "react";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import properties from "../data/properties";
import PropertyCard from "./PropertyCard";

const categories = ["All Properties", "Apartments", "Villas", "Independent Houses"];
const types = ["All types", "Apartment", "Villa", "Independent House"];
const bedroomOptions = ["Any", "1", "2", "3", "4+"];

const matchesCount = (value, threshold) =>
  value === "Any" || (value === "4+" ? threshold >= 4 : threshold >= Number(value));

function PropertyExplorer({
  query,
  setQuery,
  searchApplied,
  setSearchApplied,
  savedProperties,
  onSave,
}) {
  const [activeCategory, setActiveCategory] = useState("All Properties");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    minimum: "",
    maximum: "",
    bedrooms: "Any",
    bathrooms: "Any",
    type: "All types",
    location: "",
    sort: "",
  });

  const filteredProperties = useMemo(() => {
    const searchText = searchApplied ? query.trim().toLowerCase() : "";
    const locationText = filters.location.trim().toLowerCase();
    const minimum = filters.minimum === "" ? 0 : Number(filters.minimum) * 100000;
    const maximum = filters.maximum === "" ? Infinity : Number(filters.maximum) * 100000;

    return properties
      .filter((property) => {
        const searchableText = [
          property.name,
          property.location,
          property.neighbourhood,
          property.type,
        ]
          .join(" ")
          .toLowerCase();
        const matchesSearch = !searchText || searchableText.includes(searchText);
        const matchesCategory =
          activeCategory === "All Properties" ||
          (activeCategory === "Apartments" && property.type === "Apartment") ||
          (activeCategory === "Villas" && property.type === "Villa") ||
          (activeCategory === "Independent Houses" &&
            property.type === "Independent House");
        const matchesLocation =
          !locationText ||
          `${property.location} ${property.neighbourhood}`.toLowerCase().includes(locationText);

        return (
          matchesSearch &&
          matchesCategory &&
          property.price >= minimum &&
          property.price <= maximum &&
          matchesCount(filters.bedrooms, property.beds) &&
          matchesCount(filters.bathrooms, property.baths) &&
          (filters.type === "All types" || property.type === filters.type) &&
          matchesLocation
        );
      })
      .sort((first, second) =>
        filters.sort === "low"
          ? first.price - second.price
          : filters.sort === "high"
            ? second.price - first.price
            : 0,
      );
  }, [activeCategory, filters, query, searchApplied]);

  const clearAll = () => {
    setActiveCategory("All Properties");
    setFilters({
      minimum: "",
      maximum: "",
      bedrooms: "Any",
      bathrooms: "Any",
      type: "All types",
      location: "",
      sort: "",
    });
    setQuery("");
    setSearchApplied(false);
  };

  const updateFilter = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }));

  return (
    <section
      id="properties"
      className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-20 md:px-10 md:py-28 lg:px-16"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#b18b52]">
            Handpicked for you
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#193c32] md:text-5xl">
            Explore properties
          </h2>
          <p className="mt-3 max-w-[480px] text-sm leading-6 text-[#858e87]">
            Find a space that matches your lifestyle, your plans and your budget.
          </p>
        </div>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#193c32] transition hover:text-[#b18b52]"
        >
          View all properties <ArrowRight size={16} />
        </button>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Property categories">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                activeCategory === category
                  ? "bg-[#193c32] text-white"
                  : "border border-[#e6e8e2] bg-white text-[#7d887f] hover:border-[#193c32] hover:text-[#193c32]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setFiltersOpen((open) => !open)}
          aria-expanded={filtersOpen}
          aria-controls="advanced-filters"
          className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
            filtersOpen
              ? "border-[#193c32] bg-[#193c32] text-white"
              : "border-[#e6e8e2] bg-white text-[#536258] hover:border-[#193c32]"
          }`}
        >
          <SlidersHorizontal size={15} />
          Advanced filters
        </button>
      </div>

      {filtersOpen && (
        <div
          id="advanced-filters"
          className="mt-5 grid gap-4 rounded-2xl border border-[#e8ebe5] bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
        >
          <label className="text-[11px] font-semibold text-[#536258]">
            Minimum budget (₹ lakh)
            <input
              type="number"
              min="0"
              value={filters.minimum}
              onChange={(event) => updateFilter("minimum", event.target.value)}
              placeholder="No minimum"
              className="mt-2 w-full rounded-xl border border-[#e6e8e2] px-3 py-2.5 text-sm font-normal text-[#193c32] outline-none focus:border-[#193c32]"
            />
          </label>
          <label className="text-[11px] font-semibold text-[#536258]">
            Maximum budget (₹ lakh)
            <input
              type="number"
              min="0"
              value={filters.maximum}
              onChange={(event) => updateFilter("maximum", event.target.value)}
              placeholder="No maximum"
              className="mt-2 w-full rounded-xl border border-[#e6e8e2] px-3 py-2.5 text-sm font-normal text-[#193c32] outline-none focus:border-[#193c32]"
            />
          </label>
          <label className="text-[11px] font-semibold text-[#536258]">
            Bedrooms
            <select
              value={filters.bedrooms}
              onChange={(event) => updateFilter("bedrooms", event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#e6e8e2] bg-white px-3 py-2.5 text-sm font-normal text-[#193c32] outline-none focus:border-[#193c32]"
            >
              {bedroomOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "Any" ? "Any number" : `${option} or more`}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[11px] font-semibold text-[#536258]">
            Bathrooms
            <select
              value={filters.bathrooms}
              onChange={(event) => updateFilter("bathrooms", event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#e6e8e2] bg-white px-3 py-2.5 text-sm font-normal text-[#193c32] outline-none focus:border-[#193c32]"
            >
              {bedroomOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "Any" ? "Any number" : `${option} or more`}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[11px] font-semibold text-[#536258]">
            Property type
            <select
              value={filters.type}
              onChange={(event) => updateFilter("type", event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#e6e8e2] bg-white px-3 py-2.5 text-sm font-normal text-[#193c32] outline-none focus:border-[#193c32]"
            >
              {types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[11px] font-semibold text-[#536258]">
            Location
            <input
              type="text"
              value={filters.location}
              onChange={(event) => updateFilter("location", event.target.value)}
              placeholder="City or neighbourhood"
              className="mt-2 w-full rounded-xl border border-[#e6e8e2] px-3 py-2.5 text-sm font-normal text-[#193c32] outline-none focus:border-[#193c32]"
            />
          </label>
          <label className="text-[11px] font-semibold text-[#536258]">
            Sort by price
            <select
              value={filters.sort}
              onChange={(event) => updateFilter("sort", event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#e6e8e2] bg-white px-3 py-2.5 text-sm font-normal text-[#193c32] outline-none focus:border-[#193c32]"
            >
              <option value="">Recommended</option>
              <option value="low">Low to High</option>
              <option value="high">High to Low</option>
            </select>
          </label>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#e9ebe5] pb-4">
        <p className="text-sm text-[#77847b]" aria-live="polite">
          <span className="font-semibold text-[#193c32]">{filteredProperties.length}</span>{" "}
          {filteredProperties.length === 1 ? "property" : "properties"} found
          {searchApplied && query.trim() && (
            <span> for “{query.trim()}”</span>
          )}
        </p>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-semibold text-[#a17c46] underline underline-offset-4 hover:text-[#193c32]"
        >
          Clear all filters
        </button>
      </div>

      {searchApplied && query.trim() && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#edf1eb] px-3 py-1.5 text-xs text-[#536258]">
          Search: {query.trim()}
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSearchApplied(false);
            }}
            aria-label="Clear search"
            className="rounded-full p-0.5 hover:bg-white"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {filteredProperties.length > 0 ? (
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              saved={savedProperties.includes(property.id)}
              onSave={onSave}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-2xl border border-dashed border-[#d9ded7] bg-white px-6 py-16 text-center">
          <Search className="mx-auto text-[#a5afa6]" size={30} />
          <h3 className="mt-4 font-display text-2xl text-[#193c32]">
            No properties match those filters
          </h3>
          <p className="mt-2 text-sm text-[#89938c]">
            Try broadening your search or clearing some filters.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 rounded-full bg-[#193c32] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#285447]"
          >
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
}

export default PropertyExplorer;
