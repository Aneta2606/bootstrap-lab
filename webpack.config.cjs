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
        {
          // Plain CSS (e.g. @fontsource @font-face sheets) -> extracted into styles.css.
          test: /\.css$/i,
          use: [MiniCssExtractPlugin.loader, "css-loader"],
        },
        {
          // Self-hosted webfonts: emit the files next to the bundle.
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: "asset/resource",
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
