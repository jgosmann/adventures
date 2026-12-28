import dsv from "@rollup/plugin-dsv"

export default {
  stories: ["../src/components/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  typescript: {
    reactDocgen: false,
  },
  staticDirs: ["../public", "../test/static"],
  viteFinal: async config => {
    config.plugins ??= []
    config.plugins.push(dsv())
    return config
  },
}
