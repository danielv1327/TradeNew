// PostCSS configuration for Tailwind and Autoprefixer.  This file
// uses CommonJS syntax because the project is configured for ES
// modules and Vite expects a CommonJS postcss config when "type"
// is set to "module" in package.json.

module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}