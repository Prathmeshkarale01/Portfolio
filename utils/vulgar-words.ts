// Minimal & Professional Spam Filter — No Abuse Words

export const vulgarWords = [
  // Spam / scam keywords
  "viagra",
  "casino",
  "lottery",
  "winner",
  "congratulations you won",
  "click here",
  "click here now",
  "free money",
  "get rich quick",
  "porn",
  "xxx",
  "xrated",
  "p0rn",
  "pawn",
  "porno",
  "pornography",
  "pornos",
];

// Checks if message contains any spam word
export function containsVulgarWords(text: string): boolean {
  const lowerText = text.toLowerCase();
  return vulgarWords.some((word) => {
    const regex = new RegExp(
      `\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
      "i"
    );
    return regex.test(lowerText);
  });
}

// Returns list of detected spam words
export function getVulgarWords(text: string): string[] {
  const lowerText = text.toLowerCase();
  return vulgarWords.filter((word) => {
    const regex = new RegExp(
      `\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
      "i"
    );
    return regex.test(lowerText);
  });
}
