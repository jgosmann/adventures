import "normalize.css/normalize.css"
import "@fortawesome/fontawesome-svg-core/styles.css"
import "../src/base.css"
import "../src/global.css"
import "../src/styles.css"

export const parameters = {
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
}
