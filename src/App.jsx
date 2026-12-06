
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
    <div className="min-h-screen overflow-hidden bg-[#fafaf8]">
      {/* HERO */}
      <section id="home" className="relative">
        <div className="relative min-h-[620px] overflow-hidden bg-[#193c32] md:min-h-[660px]">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90"
            alt="Beautiful modern luxury home"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />

          <div className="relative mx-auto flex min-h-[620px] max-w-[1440px] items-center px-5 py-20 md:min-h-[660px] md:px-10 lg:px-16">
            <div className="max-w-[760px]">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#f1dfbf] backdrop-blur-sm">
                <Sparkles size={13} />
                A smarter way to find home
              </div>

              <h1 className="font-display text-[48px] font-medium leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[76px]">
                Find a place
                <br />
                <span className="italic text-[#e3c38e]">to call your own.</span>
              </h1>

              <p className="mt-6 max-w-[510px] text-sm leading-7 text-white/75 md:text-base">
                Discover beautiful properties, compare your options and make
                confident real estate decisions with HomeValue.
              </p>

              <div className="mt-10 max-w-[680px] rounded-2xl bg-white p-3 shadow-2xl shadow-black/20">
                <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
                  {["Buy", "Rent", "Sell"].map((item, index) => (
                    <button
                      key={item}
                      className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                        index === 0
                          ? "bg-[#193c32] text-white"
                          : "text-[#879087] hover:bg-[#f1f3ef]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={handleSearch}
                  className="flex flex-col gap-3 border-t border-[#eeefeb] pt-3 sm:flex-row sm:items-center"
                >
                  <div className="flex flex-1 items-center gap-3 px-3">
                    <MapPin className="shrink-0 text-[#b18b52]" size={20} />
                    <div className="flex-1">
                      <label className="block text-[9px] font-bold uppercase tracking-[1.4px] text-[#929a93]">
                        Location or property
                      </label>
                      <input
                        value={query}
                        onChange={(e) => {
                          setQuery(e.target.value);
                          if (!e.target.value) setSearchApplied(false);
                        }}
                        placeholder="City, neighbourhood or keyword"
                        className="mt-1 w-full bg-transparent text-sm text-[#193c32] outline-none placeholder:text-[#a9aea8]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#193c32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#285447]"
                  >
                    <Search size={17} />
                    Search Properties
                  </button>
                </form>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-white/75">
                <span className="flex items-center gap-2">
                  <Check size={15} className="text-[#e3c38e]" />
                  Curated listings
                </span>
                <span className="flex items-center gap-2">
                  <Check size={15} className="text-[#e3c38e]" />
                  Smarter price insights
                </span>
                <span className="flex items-center gap-2">
                  <Check size={15} className="text-[#e3c38e]" />
                  Easy comparisons
                </span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 right-0 hidden w-[230px] border-l border-t border-white/20 bg-white/10 p-6 text-white backdrop-blur-md md:block">
            <p className="font-display text-3xl">01 / 04</p>
            <p className="mt-2 text-[10px] uppercase tracking-[2px] text-white/65">
              Your next chapter starts here
            </p>
          </div>
        </div>

        {/* TRUST STRIP */}
        <div className="border-b border-[#eae9e4] bg-white">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-7 px-5 py-8 md:grid-cols-4 md:px-10 lg:px-16">
            {[
              ["500+", "Properties to explore"],
              ["20+", "Neighbourhoods"],
              ["Smart", "Price insights"],
              ["Easy", "Property comparison"],
            ].map(([number, label]) => (
              <div key={label} className="text-center md:text-left">
                <p className="font-display text-2xl font-semibold text-[#193c32] md:text-3xl">
                  {number}
                </p>
                <p className="mt-1 text-[11px] text-[#89938c]">{label}</p>
              </div>
            ))}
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
      <section id="about" className="bg-[#eef1eb] py-20 md:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-10 lg:grid-cols-2 lg:px-16">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
              alt="Elegant modern living room"
              className="h-[390px] w-full rounded-2xl object-cover md:h-[510px]"
            />
            <div className="absolute -bottom-6 right-4 rounded-xl bg-white p-5 shadow-xl md:-right-6 md:p-7">
              <div className="flex items-center gap-2 text-[#b18b52]">
                <TrendingUp size={19} />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Smarter decisions
                </span>
              </div>
              <p className="mt-2 font-display text-2xl text-[#193c32]">
                Know before
                <br />
                you invest.
              </p>
            </div>
          </div>

          <div className="pt-4 lg:pl-10">
            <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#b18b52]">
              Why HomeValue
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-[#193c32] md:text-5xl">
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
                    <h3 className="text-sm font-bold text-[#193c32]">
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
        <div className="relative mx-auto max-w-[1312px] overflow-hidden rounded-[28px] bg-[#193c32] px-7 py-14 md:px-14 md:py-20">
          <div className="absolute -right-20 -top-32 h-[380px] w-[380px] rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-16 h-[250px] w-[250px] rounded-full border border-white/10" />

          <div className="relative max-w-[670px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.8px] text-[#e3c38e]">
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

            <button className="mt-9 rounded-full bg-[#e3c38e] px-7 py-4 text-xs font-bold text-[#193c32] transition hover:bg-white">
              Try Price Predictor <ArrowRight className="ml-2 inline" size={16} />
            </button>

            <p className="mt-4 text-[10px] text-white/40">
              Estimates are indicative and not a guaranteed market valuation.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#122d25] text-white">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 md:grid-cols-2 md:px-10 lg:grid-cols-4 lg:px-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#e3c38e]">
                <Building2 size={21} />
              </div>
              <span className="text-xl font-bold">
                HomeValue<span className="text-[#e3c38e]">.</span>
              </span>
            </div>
            <p className="mt-5 max-w-[350px] text-xs leading-6 text-white/50">
              A smarter way to discover properties, understand prices and find
              the place that feels like home.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-[#e3c38e]">
              Explore
            </h4>
            <div className="mt-5 space-y-3 text-xs text-white/55">
              <a href="#properties" className="block hover:text-white">Properties</a>
              <a href="#about" className="block hover:text-white">About HomeValue</a>
              <a href="#predictor" className="block hover:text-white">Price Predictor</a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-[#e3c38e]">
              Get in touch
            </h4>
            <p className="mt-5 text-xs leading-6 text-white/55">
              Have questions or feedback?
              <br />
              We'd love to hear from you.
            </p>
            <a href="mailto:hello@homevalue.example" className="mt-3 inline-block text-xs text-white hover:text-[#e3c38e]">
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
