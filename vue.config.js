module.exports = {
	publicPath: '/',
	filenameHashing: false,

  css: {
      loaderOptions: {
          sass: {
            additionalData: ' @import "@/assets/scss/main.scss";'
          }
      }
  },

  devServer: {
      port: 8081
  },

  pluginOptions: {
    svgSprite: {
      /*
      * The directory containing your SVG files.
      */
      dir: "src/assets/icons",
      /*
      * The regex that will be used for the Webpack rule.
      */
      test: /\.(svg)(\?.*)?$/,
      /*
      * @see https://github.com/kisenka/svg-sprite-loader#configuration
      */
      loaderOptions: {
          extract: true,
          spriteFilename: "img/icons.[hash:8].svg", // or 'img/icons.svg' if filenameHashing == false
      },
      /*
      * @see https://github.com/kisenka/svg-sprite-loader#configuration
      */
      pluginOptions: {
          plainSprite: true,
      },
    },
  },

  // chainWebpack: config => {
  //   config.module.rule("svg-sprite").test(/\.svg$/).use("svgo-loader").loader("svgo-loader")
  // }
}