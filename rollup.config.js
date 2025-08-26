// rollup.config.js
import { terser } from '@rollup/plugin-terser';

export default {
  input: 'src/main.js', // Replace with your entry point
  output: {
    file: 'dist/bundle.js',
    format: 'umd'
  },
  plugins: [
    // other plugins...
    terser() // Use @rollup/plugin-terser here
  ]
};
