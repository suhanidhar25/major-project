import { ArrowRight, GitCompareArrows } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import useComparison from "../context/useComparison";

function ComparisonDock() {
  const { selectedIds, maxProperties } = useComparison();
  const location = useLocation();

  if (
    selectedIds.length < 2 ||
    location.pathname === "/compare" ||
    ["/login", "/register", "/forgot-password"].includes(location.pathname)
  ) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <Link
        to="/compare"
        className="flex w-full max-w-[500px] items-center justify-between gap-5 rounded-2xl bg-[#0F3D3A] px-5 py-4 text-white shadow-[0_16px_45px_rgba(16,39,31,0.28)] transition hover:-translate-y-0.5 hover:bg-[#1A504A]"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#FEFFC9]">
            <GitCompareArrows size={19} />
          </span>
          <span>
            <span className="block text-sm font-bold">Compare properties</span>
            <span className="mt-0.5 block text-[11px] text-white/65">
              {selectedIds.length} of {maxProperties} selected
            </span>
          </span>
        </span>
        <ArrowRight size={19} className="shrink-0 text-[#FEFFC9]" />
      </Link>
    </div>
  );
}

export default ComparisonDock;
