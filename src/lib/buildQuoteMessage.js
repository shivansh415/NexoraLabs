export function buildQuoteMessage({ name, businessType, services, budget }) {
  const lines = [
    `Hi, I'd like a quote from Nexora Labs.`,
    name && `Name: ${name}`,
    businessType && `Business: ${businessType}`,
    services?.length && `Interested in: ${services.join(", ")}`,
    budget && `Budget range: ${budget}`,
  ].filter(Boolean);
  return lines.join("\n");
}
