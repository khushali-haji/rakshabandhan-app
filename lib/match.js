export function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

// Returns the smallest edit distance between `input` and any of `candidates`.
export function bestNameDistance(input, candidates) {
  const target = input.trim().toLowerCase();
  let best = Infinity;
  for (const raw of candidates) {
    const candidate = (raw || "").trim().toLowerCase();
    if (!candidate) continue;
    const distance = levenshtein(target, candidate);
    if (distance < best) best = distance;
  }
  return best;
}

function normalize(s) {
  return (s || "").trim().toLowerCase().replace(/\s+/g, " ");
}

// Some "person" cells combine two people, e.g. "Alice & Bob". Splits that
// into ["alice", "bob"] so either name can be checked on its own.
const NAME_DELIMITERS = /&|\+|\/|,|\band\b/gi;

export function splitPersonNames(personCell) {
  return normalize(personCell)
    .split(NAME_DELIMITERS)
    .map((s) => s.trim())
    .filter(Boolean);
}

// Same split as splitPersonNames, but keeps the original casing for display.
function splitPersonNamesRaw(personCell) {
  return (personCell || "")
    .split(NAME_DELIMITERS)
    .map((s) => s.trim())
    .filter(Boolean);
}

// Renders a "person" cell for display, joining a combined cell into
// "Alice and Bob" instead of whatever delimiter the sheet used.
export function formatPersonName(personCell) {
  const names = splitPersonNamesRaw(personCell);
  return names.length > 1 ? names.join(" and ") : (personCell || "").trim();
}

// True if `input` identifies the (possibly combined) `personCell`: the full
// combined name, either individual name, both names typed together (in any
// order), or a plain substring of the combined string.
export function personMatches(input, personCell) {
  const target = normalize(input);
  const full = normalize(personCell);
  if (!target || !full) return false;

  if (target === full || full.includes(target)) return true;

  const names = splitPersonNames(personCell);
  if (names.includes(target)) return true;

  const targetWords = target.split(" ").filter(Boolean);
  if (names.length > 1 && targetWords.length > 1) {
    const nameSet = new Set(names);
    if (targetWords.every((w) => nameSet.has(w))) return true;
  }

  return false;
}
