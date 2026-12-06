import {useEffect, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  GitCompareArrows,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Link,useLocation, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import useComparison from "../context/useComparison";

const links = [
  ["Home", "/#home"],
  ["Explore Properties", "/#properties"],
  ["About Us", "/#about"],
  ["Price Predictor", "/#predictor"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { selectedIds, maxProperties } = useComparison();
  const navigate = useNavigate();
  const location = useLocation();

useEffect(() => {
  if (!location.hash) return;

  const timer = setTimeout(() => {
    const id = location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, 100);

  return () => clearTimeout(timer);
}, [location]);
  const closeMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  const compareControl =
    selectedIds.length >= 2 ? (
      <Link
        to="/compare"
        className="rounded-full border border-[#dce3dc] px-4 py-2.5 text-xs font-semibold text-[#193c32] transition hover:border-[#193c32] hover:bg-[#edf0eb]"
      >
        Compare <span className="ml-1 text-[#a17c46]">{selectedIds.length}</span>
      </Link>
    ) : (
      <span className="rounded-full border border-[#e6e8e2] px-4 py-2.5 text-xs font-semibold text-[#98a198]">
        Compare {selectedIds.length}/{maxProperties}
      </span>
    );

  const handleLogout = () => {
    navigate("/");
    logout();
    setProfileOpen(false);
    setMenuOpen(false);
  };

  const accountLinks = (
    <>
      <Link
        to="/dashboard"
        onClick={closeMenus}
        className="flex items-center gap-3 px-4 py-3 text-sm text-[#536258] transition hover:bg-[#f4f5f1] hover:text-[#193c32]"
      >
        <LayoutDashboard size={16} /> My Dashboard
      </Link>
      <Link
        to="/dashboard#saved"
        onClick={closeMenus}
        className="flex items-center gap-3 px-4 py-3 text-sm text-[#536258] transition hover:bg-[#f4f5f1] hover:text-[#193c32]"
      >
        <Heart size={16} /> Saved Properties
      </Link>
      <Link
        to="/compare"
        onClick={closeMenus}
        className="flex items-center gap-3 px-4 py-3 text-sm text-[#536258] transition hover:bg-[#f4f5f1] hover:text-[#193c32]"
      >
        <GitCompareArrows size={16} /> My Comparisons
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        className="flex w-full items-center gap-3 border-t border-[#eeefeb] px-4 py-3 text-left text-sm text-[#8a554c] transition hover:bg-[#fdf5f3]"
      >
        <LogOut size={16} /> Log out
      </button>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#eae9e4] bg-[#fafaf8]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
        <Link to="/#home" onClick={closeMenus} className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193c32] text-[#e7c995]">
            <Building2 size={21} />
          </span>
          <span>
            <span className="block text-xl font-bold tracking-tight text-[#193c32]">
              HomeValue<span className="text-[#bd9860]">.</span>
            </span>
            <span className="block text-[9px] font-semibold uppercase tracking-[2.5px] text-[#89938c]">
              Find your place
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
          {links.map(([label, href], index) => (
            <Link
              key={label}
              to={href}
              onClick={closeMenus}
              className={`text-[13px] font-medium transition hover:text-[#b18b52] ${
                index === 0 ? "text-[#193c32]" : "text-[#737d76]"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {compareControl}
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-full border border-[#e6e8e2] bg-white py-1.5 pl-1.5 pr-3 text-left transition hover:border-[#b8c5b9]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#193c32] text-xs font-bold text-white">
                  {user.name
                    .split(/\s+/)
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
                <span className="max-w-28 truncate text-xs font-semibold text-[#193c32]">
                  {user.name}
                </span>
                <ChevronDown size={14} className="text-[#77847b]" />
              </button>
              {profileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+10px)] z-50 w-56 overflow-hidden rounded-xl border border-[#e8ebe5] bg-white py-2 shadow-xl"
                >
                  {accountLinks}
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#193c32] transition hover:bg-[#edf0eb]"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#193c32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#285447]"
              >
                Get Started <ArrowUpRight className="ml-1 inline" size={15} />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-lg p-2 text-[#193c32] lg:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#eae9e4] bg-[#fafaf8] px-6 py-5 lg:hidden">
          <nav aria-label="Mobile navigation">
            {links.map(([label, href]) => (
              <Link
                key={label}
                to={href}
                onClick={closeMenus}
                className="block border-b border-[#eeede8] py-3 text-sm font-medium text-[#193c32]"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3">{compareControl}</div>
          {user ? (
            <div className="mt-4 overflow-hidden rounded-xl border border-[#e8ebe5] bg-white">
              <div className="border-b border-[#eeefeb] px-4 py-3 text-sm font-semibold text-[#193c32]">
                Signed in as {user.name}
              </div>
              {accountLinks}
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/login"
                className="rounded-full border border-[#dce3dc] py-3 text-center text-sm font-semibold text-[#193c32]"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#193c32] py-3 text-center text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;
