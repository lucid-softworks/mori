/** @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = (config) => ({
  type: "widget",
  name: "MoriWidget",
  displayName: "Mori",
  deploymentTarget: "17.0",
  bundleIdentifier: ".widget",
  frameworks: ["WidgetKit", "SwiftUI"],
  colors: {
    $accent: "#e8e8e8",
    $widgetBackground: "#0a0a0a",
  },
  entitlements: {
    "com.apple.security.application-groups": [
      "group.works.lucidsoft.mori",
    ],
  },
});
