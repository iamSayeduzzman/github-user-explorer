// A small, illustrative subset of GitHub's linguist language colors.
// Falls back to a neutral gray for anything not listed, since covering
// every language GitHub recognizes isn't necessary for this UI's purpose.
const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Go: '#00add8',
  Rust: '#dea584',
  Ruby: '#701516',
  PHP: '#4f5d95',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Shell: '#89e051',
  Vue: '#41b883',
};

export function getLanguageColor(language) {
  return LANGUAGE_COLORS[language] || '#8b949e';
}
