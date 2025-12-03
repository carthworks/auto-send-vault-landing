module.exports = {
  root: true,
  extends: ['next/core-web-vitals', 'plugin:react/recommended', 'prettier'],
  plugins: ['react-hooks'],
  rules: { 'react/react-in-jsx-scope': 'off' },
};
