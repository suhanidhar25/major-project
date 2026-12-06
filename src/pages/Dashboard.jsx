import {
  ArrowRight,
  BedDouble,
  Building2,
  GitCompareArrows,
  Heart,
  MapPin,
  Settings2,
  Eye,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import properties from "../data/properties";
import useAuth from "../context/useAuth";

const formatPrice = (amount) =>
  `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

function PropertyRow({ property, action }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-[#e9ebe5] bg-white p-3 sm:flex-row sm:items-center">
      <img
        src={property.image}
        alt={property.name}
        className="h-40 w-full rounded-xl object-cover sm:h-[104px] sm:w-36"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-bold uppercase tracking-[1.7px] text-[#a17c46]">
          {property.type}
        </p>
        <Link
          to={`/properties/${property.id}`}
          className="mt-1 block truncate font-display text-xl text-[#193c32] hover:text-[#a17c46]"
        >
          {property.name}
        </Link>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#89938c]">
          <MapPin size={13} /> {property.location}
        </p>
        <div className="mt-2 flex items-center gap-3 text-[11px] text-[#77847b]">
          <span className="font-bold text-[#193c32]">{formatPrice(property.price)}</span>
          <span className="flex items-center gap-1">
            <BedDouble size={13} /> {property.beds} beds
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:flex-col">
        {action}
        <Link
          to={`/properties/${property.id}`}
          className="rounded-full border border-[#dce3dc] px-4 py-2 text-xs font-semibold text-[#193c32] transition hover:border-[#193c32]"
        >
          View
        </Link>
      </div>
    </article>
  );
}

function Dashboard({ savedProperties, onSave, recentViewed, selectedProperties }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const savedListings = savedProperties
    .map((id) => properties.find((property) => property.id === id))
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-[#fafaf8] pb-20">
      <div className="mx-auto max-w-[1280px] px-5 py-9 md:px-10 md:py-12 lg:px-16">
        <section className="relative overflow-hidden rounded-[28px] bg-[#193c32] px-6 py-9 text-white md:px-10 md:py-12">
          <div className="absolute -right-10 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-20 h-60 w-60 rounded-full border border-white/10" />
          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[2.4px] text-[#e3c38e]">
                Your HomeValue
              </p>
              <h1 className="mt-3 font-display text-4xl font-medium md:text-5xl">
                Welcome home, {user.name.split(/\s+/)[0]}.
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
                Keep your favourite homes, comparisons and property journey all
                in one place.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigate("/");
                logout();
              }}
              className="w-fit rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              Log out
            </button>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Your property activity">
          {[
            { label: "Saved properties", value: savedListings.length, icon: <Heart size={18} /> },
            { label: "Recently viewed", value: recentViewed.length, icon: <Eye size={18} /> },
            { label: "In comparisons", value: selectedProperties.length, icon: <GitCompareArrows size={18} /> },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-[#e9ebe5] bg-white p-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf1eb] text-[#193c32]">
                {stat.icon}
              </span>
              <div>
                <p className="font-display text-2xl text-[#193c32]">{stat.value}</p>
                <p className="mt-0.5 text-xs text-[#89938c]">{stat.label}</p>
              </div>
            </div>
          ))}
        </section>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.8fr)]">
          <div className="space-y-10">
            <section id="saved" className="scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#b18b52]">
                    Your shortlist
                  </p>
                  <h2 className="mt-2 font-display text-3xl text-[#193c32]">
                    My Wishlist
                  </h2>
                </div>
                {savedListings.length > 0 && (
                  <Link
                    to="/#properties"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#193c32] hover:text-[#a17c46]"
                  >
                    Explore more <ArrowRight size={14} />
                  </Link>
                )}
              </div>

              {savedListings.length ? (
                <div className="mt-5 space-y-3">
                  {savedListings.map((property) => (
                    <PropertyRow
                      key={property.id}
                      property={property}
                      action={
                        <button
                          type="button"
                          onClick={() => onSave(property.id)}
                          className="rounded-full border border-[#eadedb] px-4 py-2 text-xs font-semibold text-[#8a554c] transition hover:bg-[#fdf5f3]"
                          aria-label={`Remove ${property.name} from wishlist`}
                        >
                          Remove
                        </button>
                      }
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-3xl border border-dashed border-[#d8dfd7] bg-white px-6 py-12 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#edf1eb] text-[#193c32]">
                    <Heart size={23} />
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-[#193c32]">
                    Your next favourite is out there
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#89938c]">
                    Save a property while exploring and it will be waiting here
                    when you come back.
                  </p>
                  <Link
                    to="/#properties"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#193c32] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#285447]"
                  >
                    Explore properties <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </section>

            <section aria-labelledby="recent-heading">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#b18b52]">
                    Pick up where you left off
                  </p>
                  <h2 id="recent-heading" className="mt-2 font-display text-3xl text-[#193c32]">
                    Recently viewed
                  </h2>
                </div>
              </div>
              {recentViewed.length ? (
                <div className="mt-5 space-y-3">
                  {recentViewed.map((property) => (
                    <PropertyRow key={property.id} property={property} action={null} />
                  ))}
                </div>
              ) : (
                <p className="mt-5 rounded-2xl border border-[#e9ebe5] bg-white p-5 text-sm text-[#89938c]">
                  Properties you visit will appear here.
                </p>
              )}
            </section>
          </div>

          <aside className="space-y-5">
            <section
              id="comparisons"
              className="scroll-mt-24 rounded-2xl border border-[#e9ebe5] bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf1eb] text-[#193c32]">
                  <GitCompareArrows size={18} />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#a17c46]">
                    Side by side
                  </p>
                  <h2 className="font-display text-xl text-[#193c32]">My Comparisons</h2>
                </div>
              </div>
              {selectedProperties.length ? (
                <ul className="mt-4 divide-y divide-[#eff0eb]">
                  {selectedProperties.map((property) => (
                    <li key={property.id} className="flex items-center gap-3 py-3">
                      <img
                        src={property.image}
                        alt=""
                        className="h-12 w-14 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <Link
                          to={`/properties/${property.id}`}
                          className="block truncate text-xs font-semibold text-[#193c32] hover:text-[#a17c46]"
                        >
                          {property.name}
                        </Link>
                        <p className="mt-1 text-[10px] text-[#89938c]">
                          {formatPrice(property.price)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-6 text-[#89938c]">
                  Add homes to compare their prices and features here.
                </p>
              )}
              <Link
                to="/compare"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#193c32] hover:text-[#a17c46]"
              >
                Open comparison <ArrowRight size={14} />
              </Link>
            </section>

            <section
              id="settings"
              className="scroll-mt-24 rounded-2xl border border-[#e9ebe5] bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7f1e7] text-[#a17c46]">
                  <Settings2 size={18} />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#a17c46]">
                    Account
                  </p>
                  <h2 className="font-display text-xl text-[#193c32]">Account Settings</h2>
                </div>
              </div>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#929a93]">
                    Full name
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#34483c]">{user.name}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#929a93]">
                    Email address
                  </dt>
                  <dd className="mt-1 break-all text-sm font-medium text-[#34483c]">
                    {user.email}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#929a93]">
                    Phone number
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#34483c]">{user.phone}</dd>
                </div>
              </dl>
              <p className="mt-5 flex items-start gap-2 border-t border-[#eff0eb] pt-4 text-[10px] leading-5 text-[#89938c]">
                <Building2 size={14} className="mt-0.5 shrink-0 text-[#b18b52]" />
                Demo profile stored in this browser only.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
