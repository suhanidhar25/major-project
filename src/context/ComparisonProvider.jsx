import { useEffect, useMemo, useState } from "react";
import properties from "../data/properties";
import { ComparisonContext, MAX_COMPARISON_PROPERTIES } from "./comparisonStore";

const STORAGE_KEY = "homevalue-comparison";
const propertyIds = new Set(properties.map((property) => property.id));

function readStoredProperties() {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      console.error("Saved property comparison data is not an array.");
      return [];
    }

    return [...new Set(parsed.filter((id) => propertyIds.has(id)))].slice(
      0,
      MAX_COMPARISON_PROPERTIES,
    );
  } catch (error) {
    console.error("Could not restore the saved property comparison.", error);
    return [];
  }
}

function ComparisonProvider({ children }) {
  const [selectedIds, setSelectedIds] = useState(readStoredProperties);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
    } catch (error) {
      console.error("Could not save the property comparison.", error);
    }
  }, [selectedIds]);

  const toggleProperty = (id) => {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((propertyId) => propertyId !== id);
      }
      if (!propertyIds.has(id) || current.length >= MAX_COMPARISON_PROPERTIES) {
        return current;
      }
      return [...current, id];
    });
  };

  const removeProperty = (id) => {
    setSelectedIds((current) => current.filter((propertyId) => propertyId !== id));
  };

  const clearComparison = () => setSelectedIds([]);

  const value = useMemo(
    () => ({
      selectedIds,
      toggleProperty,
      removeProperty,
      clearComparison,
      maxProperties: MAX_COMPARISON_PROPERTIES,
    }),
    [selectedIds],
  );

  return (
    <ComparisonContext.Provider value={value}>
      {children}
    </ComparisonContext.Provider>
  );
}

export default ComparisonProvider;
