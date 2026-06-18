export function formatAnswer(text) {
  // Split numbered or dash points
  if (text.includes("1.") || text.includes("- ")) {
    return text
      .replace(/\d+\.\s/g, "\n• ")
      .replace(/-\s/g, "\n• ");
  }
  return text;
}
