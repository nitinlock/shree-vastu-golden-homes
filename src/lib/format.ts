/** ₹ amounts in Indian style: lakhs (L) and crores (Cr), whole rupees below one lakh. */
export function formatINR(amount: number): string {
  if (amount >= 1_00_00_000) return `₹${trim(amount / 1_00_00_000)} Cr`;
  if (amount >= 1_00_000) return `₹${trim(amount / 1_00_000)} L`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

function trim(n: number): string {
  return Number(n.toFixed(2)).toString();
}
