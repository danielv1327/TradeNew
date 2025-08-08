/**
 * PostCSS configuration
 *
 * PostCSS is used by Vite to transform CSS.  Here we register
 * Tailwind and Autoprefixer so that Tailwind classes are compiled
 * correctly and vendor prefixes are automatically applied where
 * necessary.
 */
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};