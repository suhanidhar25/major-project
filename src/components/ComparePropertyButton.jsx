import { ArrowLeftRight } from "lucide-react";
import useComparison from "../context/useComparison";

function ComparePropertyButton({ propertyId, className = "" }) {
  const { selectedIds, toggleProperty, maxProperties } = useComparison();
  const isSelected = selectedIds.includes(propertyId);
  const isFull = !isSelected && selectedIds.length >= maxProperties;

  return (
    <button
      type="button"
      onClick={() => toggleProperty(propertyId)}
      disabled={isFull}
      aria-pressed={isSelected}
      aria-label={
        isSelected
          ? "Remove property from comparison"
          : isFull
            ? `Comparison limit reached: ${maxProperties} properties`
            : "Add property to comparison"
      }
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
        isSelected
          ? "border-[#0F3D3A] bg-[#0F3D3A] text-white"
          : isFull
            ? "cursor-not-allowed border-[#e6e8e2] bg-[#f5f6f2] text-[#a2aaa3]"
            : "border-[#FEFFC9] text-[#FEFFC9] hover:border-[#0F3D3A] hover:bg-[#0F3D3A] hover:text-white"
      } ${className}`}
    >
      <ArrowLeftRight size={14} />
      {isSelected ? "Added to compare" : isFull ? "Compare limit reached" : "Compare"}
    </button>
  );
}

export default ComparePropertyButton;
