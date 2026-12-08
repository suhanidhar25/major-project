
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import PropertyExplorer from "./components/PropertyExplorer";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import PropertyDetailsPage from "./pages/PropertyDetailsPage";
import ComparisonPage from "./pages/ComparisonPage";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ComparisonDock from "./components/ComparisonDock";
import ComparisonProvider from "./context/ComparisonProvider";
import properties from "./data/properties";
import AuthProvider from "./context/AuthContext";
import useComparison from "./context/useComparison";
import { formatIndianCurrency } from "./utils/formatting";

const SAVED_PROPERTIES_KEY = "homevalue-saved-properties";
const RECENTLY_VIEWED_KEY = "homevalue-recently-viewed";
const validPropertyIds = new Set(properties.map((property) => property.id));

function readPropertyIds(key, limit = properties.length) {
  try {
    const stored = window.localStorage.getItem(key);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      console.error(`Saved HomeValue data for "${key}" is not an array.`);
      return [];
    }
    return [...new Set(parsed.filter((id) => validPropertyIds.has(id)))].slice(
      0,
      limit,
    );
  } catch (error) {
    console.error(`Could not restore HomeValue data for "${key}".`, error);
    return [];
  }
}

function HomePage({ savedProperties, toggleSaved }) {
  const [query, setQuery] = useState("");
  const [searchApplied, setSearchApplied] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();
    setSearchApplied(true);
    document.getElementById("properties")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FEFFC9]">
      {/* HERO */}
      <section id="home" className="relative">
        <div className="border-y border-[#0F3D3A]/10 bg-[#FEFFC9]">
          <div className="mx-auto grid min-h-[520px] max-w-[1440px] items-center gap-10 px-5 py-12 md:px-10 lg:grid-cols-[0.86fr_1.14fr] lg:px-16">
            <div>
              <h1 className="font-display text-[43px] font-medium leading-[1.08] tracking-tight text-[#0F3D3A] sm:text-[56px]">
                Find stillness in spaces
                <br />
                built to endure.
              </h1>
              <p className="mt-5 max-w-[520px] text-sm leading-7 text-[#0F3D3A]/70">
                Curating timeless architectural estates, private sanctuaries,
                and coastal retreats for discerning buyers.
              </p>
              <div className="mt-8 max-w-[610px] rounded-xl bg-[#0F3D3A] p-3 shadow-[0_16px_32px_rgba(15,61,58,0.12)]">
                <form onSubmit={handleSearch} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
                  <label className="rounded-lg border border-white/15 px-3 py-2">
                    <span className="block text-[9px] text-white/55">Location</span>
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="City, PIN"
                      className="mt-1 w-full bg-transparent text-xs text-white outline-none placeholder:text-white/70"
                    />
                  </label>
                  <label className="rounded-lg border border-white/15 px-3 py-2">
                    <span className="block text-[9px] text-white/55">Property Type</span>
                    <span className="mt-1 block text-xs text-white/80">All Types</span>
                  </label>
                  <label className="rounded-lg border border-white/15 px-3 py-2">
                    <span className="block text-[9px] text-white/55">Price Range</span>
                    <span className="mt-1 block text-xs text-white/80">Up to ₹5 Cr</span>
                  </label>
                  <button type="submit" className="flex h-full items-center justify-center gap-2 rounded-lg bg-[#FEFFC9] px-4 text-xs font-bold text-[#0F3D3A]">
                    <Search size={15} />
                    <span className="hidden lg:inline">Search Properties</span>
                  </button>
                </form>
              </div>

              <div className="mt-8 grid max-w-[430px] grid-cols-3">
                {[
                  ["₹1.4 Cr+", "Closed Volume"],
                  ["320+", "Exclusive Estates"],
                  ["98%", "Client Retention"],
                ].map(([value, label]) => (
                  <div key={label} className="border-r border-[#0F3D3A]/15 last:border-r-0">
                    <p className="font-display text-2xl text-[#0F3D3A]">{value}</p>
                    <p className="mt-1 text-[10px] text-[#0F3D3A]/65">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=90"
                alt="Modern architectural residence with pool"
                className="h-[430px] w-full rounded-xl object-cover"
              />
              <div className="absolute bottom-5 right-5 w-[210px] rounded-xl bg-[#FEFFC9] p-4 shadow-xl">
                <p className="text-[8px] font-bold uppercase tracking-[1.4px] text-[#0F3D3A]/60">
                  Featured Residence
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0F3D3A]">The Cypress Pavilion</p>
                <p className="mt-1 text-[10px] text-[#0F3D3A]/65">New Town, Kolkata</p>
                <p className="mt-2 font-display text-sm text-[#0F3D3A]">{formatIndianCurrency(34500000)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PropertyExplorer
        query={query}
        setQuery={setQuery}
        searchApplied={searchApplied}
        setSearchApplied={setSearchApplied}
        savedProperties={savedProperties}
        onSave={toggleSaved}
      />

      {/* WHY HOMEVALUE */}
      <section id="about" className="bg-[#FEFFC9] py-20 md:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-10 lg:grid-cols-2 lg:px-16">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
              alt="Elegant modern living room"
              className="h-[390px] w-full rounded-2xl object-cover md:h-[510px]"
            />
            <div className="absolute -bottom-6 right-4 rounded-xl bg-white p-5 shadow-xl md:-right-6 md:p-7">
              <div className="flex items-center gap-2 text-[#0F3D3A]">
                <TrendingUp size={19} />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Smarter decisions
                </span>
              </div>
              <p className="mt-2 font-display text-2xl text-[#0F3D3A]">
                Know before
                <br />
                you invest.
              </p>
            </div>
          </div>

          <div className="pt-4 lg:pl-10">
            <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#0F3D3A]">
              Why HomeValue
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-[#0F3D3A] md:text-5xl">
              Real estate decisions, made a little easier.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#77847b]">
              Finding a property is more than browsing pictures. HomeValue
              brings listings, comparisons and intelligent price estimates
              together in one simple platform.
            </p>

            <div className="mt-9 space-y-7">
              {[
                {
                  icon: <ShieldCheck size={21} />,
                  title: "Make informed choices",
                  text: "Explore property information in one organised place.",
                },
                {
                  icon: <TrendingUp size={21} />,
                  title: "Understand property prices",
                  text: "Get estimated property values using our prediction model.",
                },
                {
                  icon: <Building2 size={21} />,
                  title: "Compare with confidence",
                  text: "Review multiple properties before making a decision.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#a7824d]">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0F3D3A]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#859087]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICE PREDICTOR CTA */}
      <section id="predictor" className="px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="relative mx-auto max-w-[1312px] overflow-hidden rounded-[28px] bg-[#0F3D3A] px-7 py-14 md:px-14 md:py-20">
          <div className="absolute -right-20 -top-32 h-[380px] w-[380px] rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-16 h-[250px] w-[250px] rounded-full border border-white/10" />

          <div className="relative max-w-[670px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.8px] text-[#FEFFC9]">
              <Sparkles size={14} /> Powered by machine learning
            </div>

            <h2 className="mt-7 font-display text-4xl font-medium leading-tight text-white md:text-6xl">
              What is your property really worth?
            </h2>

            <p className="mt-5 max-w-[520px] text-sm leading-7 text-white/65">
              Get an estimated property price using details such as location,
              area and number of bedrooms. Make your next move with better
              information.
            </p>

            <button className="mt-9 rounded-full bg-[#0F3D3A] px-7 py-4 text-xs font-bold text-white transition hover:bg-[#1A504A]">
              Try Price Predictor <ArrowRight className="ml-2 inline" size={16} />
            </button>

            <p className="mt-4 text-[10px] text-white/40">
              Estimates are indicative and not a guaranteed market valuation.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0F3D3A] text-white">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 md:grid-cols-2 md:px-10 lg:grid-cols-4 lg:px-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#FEFFC9]">
                <Building2 size={21} />
              </div>
              <span className="text-xl font-bold">
                HomeValue<span className="text-[#FEFFC9]">.</span>
              </span>
            </div>
            <p className="mt-5 max-w-[350px] text-xs leading-6 text-white/50">
              A smarter way to discover properties, understand prices and find
              the place that feels like home.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-[#FEFFC9]">
              Explore
            </h4>
            <div className="mt-5 space-y-3 text-xs text-white/55">
              <a href="#properties" className="block hover:text-white">Properties</a>
              <a href="#about" className="block hover:text-white">About HomeValue</a>
              <a href="#predictor" className="block hover:text-white">Price Predictor</a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-[#FEFFC9]">
              Get in touch
            </h4>
            <p className="mt-5 text-xs leading-6 text-white/55">
              Have questions or feedback?
              <br />
              We'd love to hear from you.
            </p>
            <a href="mailto:hello@homevalue.example" className="mt-3 inline-block text-xs text-white hover:text-[#FEFFC9]">
              Contact HomeValue
            </a>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-5 py-6 text-[10px] text-white/40 md:flex-row md:px-10 lg:px-16">
            <p>© 2026 HomeValue. All rights reserved.</p>
            <p>Designed to make property decisions smarter.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const [savedProperties, setSavedProperties] = useState(() =>
    readPropertyIds(SAVED_PROPERTIES_KEY),
  );
  const [recentViewedIds, setRecentViewedIds] = useState(() =>
    readPropertyIds(RECENTLY_VIEWED_KEY, 5),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        SAVED_PROPERTIES_KEY,
        JSON.stringify(savedProperties),
      );
    } catch (error) {
      console.error("Could not save your HomeValue wishlist.", error);
    }
  }, [savedProperties]);

  const match = location.pathname.match(/^\/properties\/(\d+)$/);
  const currentPropertyId = match ? Number(match[1]) : null;
  if (
    currentPropertyId &&
    validPropertyIds.has(currentPropertyId) &&
    recentViewedIds[0] !== currentPropertyId
  ) {
    setRecentViewedIds((current) => [
      currentPropertyId,
      ...current.filter((id) => id !== currentPropertyId),
    ].slice(0, 5));
  }

  useEffect(() => {
    try {
      window.localStorage.setItem(
        RECENTLY_VIEWED_KEY,
        JSON.stringify(recentViewedIds),
      );
    } catch (error) {
      console.error("Could not save your recently viewed properties.", error);
    }
  }, [recentViewedIds]);

  const toggleSaved = (id) => {
    setSavedProperties((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const detailsPage = (
    <PropertyDetailsPage
      savedProperties={savedProperties}
      onSave={toggleSaved}
    />
  );
  const showNavbar = !["/login", "/register", "/forgot-password"].includes(
    location.pathname,
  );
  const { selectedIds } = useComparison();

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              savedProperties={savedProperties}
              toggleSaved={toggleSaved}
            />
          }
        />
        <Route path="/properties/:propertyId" element={detailsPage} />
        <Route path="/compare" element={<ComparisonPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard
                savedProperties={savedProperties}
                onSave={toggleSaved}
                recentViewed={recentViewedIds
                  .map((id) => properties.find((property) => property.id === id))
                  .filter(Boolean)}
                selectedProperties={selectedIds
                  .map((id) => properties.find((property) => property.id === id))
                  .filter(Boolean)}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <Register />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <PublicOnlyRoute>
              <ForgotPassword />
            </PublicOnlyRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ComparisonDock />
    </>
  );
}

function App() {
  return (
    <ComparisonProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ComparisonProvider>
  );
}

export default App;
