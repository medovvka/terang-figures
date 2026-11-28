export function groupThousands(value) {
  const sign = value < 0 ? "−" : "";
  const digits = Math.abs(Math.round(value)).toString();
  return sign + digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function oneDecimal(value) {
  const sign = value < 0 ? "−" : "";
  return sign + Math.abs(value).toFixed(1);
}

export function signedPercent(value) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return sign + Math.abs(value).toFixed(2) + "%";
}
