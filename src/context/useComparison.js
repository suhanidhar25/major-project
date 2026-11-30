import { useContext } from "react";
import { ComparisonContext } from "./comparisonStore";

function useComparison() {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error("useComparison must be used within a ComparisonProvider.");
  }
  return context;
}

export default useComparison;
