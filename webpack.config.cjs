const path = require("path");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const autoprefixer = require("autoprefixer");

module.exports = (env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    mode: isProduction ? "production" : "development",
    entry: path.resolve(__dirname, "src", "js", "main.js"),
    output: {
      path: path.resolve(__dirname, "app", "dist"),
      filename: "bundle.js",
      // Cleans ONLY the output directory (app/dist).
      // app/index.html lives in app/, outside output.path, so it is preserved.
      clean: true,
    },
    devtool: isProduction ? false : "eval-source-map",
    module: {
      rules: [
        {
          test: /\.s[ac]ss$/i,
          use: [
            MiniCssExtractPlugin.loader,
            "css-loader",
            {
              loader: "postcss-loader",
              options: {
                postcssOptions: {
                  plugins: [autoprefixer()],
                },
              },
            },
            "sass-loader",
          ],
        },
      ],
    },
    plugins: [
      new MiniCssExtractPlugin({
        filename: "styles.css",
      }),
    ],
    devServer: {
      static: {
        directory: path.resolve(__dirname, "app"),
      },
      open: true,
      port: 8080,
      hot: true,
    },
  };
};
