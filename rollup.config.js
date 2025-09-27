const babel = require('@rollup/plugin-babel');
const terser = require('@rollup/plugin-terser');
const scss = require('rollup-plugin-scss');
const pkg = require('./package.json'); // require() xử lý file JSON một cách tự nhiên

const isProduction = process.env.NODE_ENV === 'production';

// Thay thế export default bằng module.exports
module.exports = {
    input: 'src/js/index.js',
    output: [
        {
            file: pkg.main,
            format: 'cjs',
            sourcemap: !isProduction,
        },
        {
            file: pkg.module,
            format: 'es',
            sourcemap: !isProduction,
        },
        {
            name: 'AOSTN823',
            file: pkg.browser,
            format: 'umd',
            sourcemap: !isProduction,
            plugins: [isProduction && terser()],
        },
    ],
    plugins: [
        scss({
            output: 'dist/aos-tn823.min.css',
            outputStyle: 'compressed',
            sourceMap: !isProduction,
        }),
        babel({
            babelHelpers: 'bundled',
            exclude: 'node_modules/**',
        }),
    ],
};