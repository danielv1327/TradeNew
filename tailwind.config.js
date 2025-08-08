/**
 * Tailwind CSS configuration
 *
 * The content array tells Tailwind where to look for class names.  By
 * enumerating the HTML template and all of the files under the src
 * directory, unused styles can be purged during production builds.  The
 * theme section is left open for future extension – for example you
 * might choose to customise colours or typography.  No plugins are
 * configured by default.
 */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};