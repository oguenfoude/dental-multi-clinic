export function hexToRgbTriplet(hex: string) {
  const sanitized = hex.replace("#", "");
  const value = sanitized.length === 3
    ? sanitized.split("").map((char) => char + char).join("")
    : sanitized;

  const int = Number.parseInt(value, 16);
  const red = (int >> 16) & 255;
  const green = (int >> 8) & 255;
  const blue = int & 255;

  return `${red} ${green} ${blue}`;
}
