export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function formatShortDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export const categoryIcons: Record<string, string> = {
  Food: "🍔",
  Transport: "🚗",
  Tech: "💻",
  Shopping: "🛍️",
  Entertainment: "🎬",
  Bills: "📋",
  Health: "🏥",
  Travel: "✈️",
  Salary: "💰",
  Freelance: "💼",
  Investment: "📈",
  Other: "📦",
};

export function getCategoryIcon(category: string): string {
  return categoryIcons[category] || "📦";
}
