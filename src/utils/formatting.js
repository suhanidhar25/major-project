export function formatIndianCurrency(amount) {
  if (amount >= 10000000) {
    const crores = amount / 10000000;
    return `₹${crores.toLocaleString("en-IN", {
      minimumFractionDigits: crores % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })} Cr`;
  }

  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs.toLocaleString("en-IN", {
      minimumFractionDigits: lakhs % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })} lakh`;
  }

  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}
