const info = require('./appInfo.json');

module.exports = ({ config }) => ({
  ...config,
  name: info.name,
  slug: info.slug,
  android: { ...config.android, package: info.id },
  ios: { ...config.ios, bundleIdentifier: info.id },
});