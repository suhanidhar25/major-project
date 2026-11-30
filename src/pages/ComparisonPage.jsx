import { ArrowLeft, ArrowRight, GitCompareArrows, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import PropertyComparisonTable from "../components/PropertyComparisonTable";
import properties from "../data/properties";
import useComparison from "../context/useComparison";

function ComparisonPage() {
  const { selectedIds, removeProperty, clearComparison, maxProperties } =
    useComparison();
  const selectedProperties = selectedIds
    .map((id) => properties.find((property) => property.id === id))
    .filter(Boolean);
  const hasEnoughProperties = selectedProperties.length >= 2;

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-20">
      <header className="border-b border-[#eae9e4] bg-white">
        <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 py-3 md:px-10 lg:px-16">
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
            <ArrowLeft size={16} /> Explore homes
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-14 lg:px-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[2.4px] text-[#b18b52]">
              <GitCompareArrows size={14} /> Your shortlist
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium text-[#193c32] md:text-5xl">
              Compare properties
            </h1>
            <p className="mt-3 max-w-[580px] text-sm leading-6 text-[#77847b]">
              Review prices, spaces and amenities side by side to find the home
              that fits your plans.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/#properties"
              className="inline-flex items-center gap-2 rounded-full bg-[#193c32] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#285447]"
            >
              <Plus size={15} /> Add more properties
            </Link>
            <button
              type="button"
              onClick={clearComparison}
              disabled={selectedProperties.length === 0}
              className="inline-flex items-center gap-2 rounded-full border border-[#e1e5de] px-5 py-3 text-xs font-semibold text-[#69756c] transition hover:border-[#b18b52] hover:text-[#193c32] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={14} /> Clear comparison
            </button>
          </div>
        </div>

        <div
          className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e8ebe5] bg-white px-5 py-4"
          aria-live="polite"
        >
          <p className="text-sm text-[#536258]">
            <span className="font-bold text-[#193c32]">{selectedProperties.length}</span>{" "}
            of {maxProperties} properties selected
          </p>
          {hasEnoughProperties ? (
            <a
              href="#comparison"
              className="inline-flex items-center gap-2 rounded-full bg-[#edf1eb] px-4 py-2.5 text-xs font-bold text-[#193c32] transition hover:bg-[#e3e9e1]"
            >
              Compare {selectedProperties.length} properties <ArrowRight size={14} />
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-[#f3f4f1] px-4 py-2.5 text-xs font-semibold text-[#9aa39b]"
            >
              Select at least 2 properties
            </span>
          )}
        </div>

        {selectedProperties.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[#d9ded7] bg-white px-6 py-16 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#edf1eb] text-[#193c32]">
              <GitCompareArrows size={24} />
            </span>
            <h2 className="mt-5 font-display text-2xl text-[#193c32]">
              Your comparison is ready to build
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#89938c]">
              Add up to three properties from the listings or a property details
              page. You’ll need at least two to compare them.
            </p>
            <Link
              to="/#properties"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#193c32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#285447]"
            >
              Explore properties <ArrowRight size={16} />
            </Link>
          </div>
        ) : selectedProperties.length === 1 ? (
          <div className="mt-8 grid gap-6 rounded-2xl border border-[#e8ebe5] bg-white p-5 sm:grid-cols-[220px_1fr] sm:items-center md:p-7">
            <img
              src={selectedProperties[0].image}
              alt={selectedProperties[0].name}
              className="h-48 w-full rounded-xl object-cover sm:h-40"
            />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[#b18b52]">
                Added to comparison
              </p>
              <h2 className="mt-2 font-display text-2xl text-[#193c32]">
                {selectedProperties[0].name}
              </h2>
              <p className="mt-2 text-sm text-[#77847b]">
                Add at least one more home to see the side-by-side comparison.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={`/properties/${selectedProperties[0].id}`}
                  className="rounded-full bg-[#193c32] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  View details
                </Link>
                <button
                  type="button"
                  onClick={() => removeProperty(selectedProperties[0].id)}
                  className="rounded-full border border-[#e1e5de] px-5 py-2.5 text-xs font-semibold text-[#69756c] hover:border-[#b18b52]"
                >
                  Remove
                </button>
                <Link
                  to="/#properties"
                  className="rounded-full border border-[#e1e5de] px-5 py-2.5 text-xs font-semibold text-[#193c32] hover:border-[#193c32]"
                >
                  Add another property
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <section id="comparison" className="mt-8 scroll-mt-6">
            <PropertyComparisonTable
              properties={selectedProperties}
              onRemove={removeProperty}
            />
            <p className="mt-4 text-xs leading-5 text-[#89938c]">
              Highlighted values mark the lowest price, largest floor area and
              lowest price per square foot among your selected homes.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default ComparisonPage;
