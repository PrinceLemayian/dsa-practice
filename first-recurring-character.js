function firstRecurringChar(str) {
  const seen = new Set();

  for (const char of str) {
    if (seen.has(char)) {
      return char;
    }

    seen.add(char);
  }

  return null;
}

console.log(firstRecurringChar("ABCA")); // A
console.log(firstRecurringChar("BCABA")); // B
console.log(firstRecurringChar("ABC")); // null
