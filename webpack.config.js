const fs = require("fs");
const path = require("path");
const Dotenv = require("dotenv-webpack");

const isProduction = process.env.NODE_ENV === "production";

module.exports = {
  mode: isProduction ? "production" : "development",

  entry: {
    taskPane: "./src/addin/taskPane/taskPane.ts",
    dialog: "./src/addin/dialog/dialog.ts",
    help: "./src/addin/help.ts",
    guideline: "./src/addin/guideline.ts"
  },

  module: {
    rules: [
      {
        test: /\.ts$/,
        use: {
            loader: "ts-loader",
            options: {
                    configFile: path.resolve(__dirname, "./tsconfig.json")
            }
        },
        exclude: /node_modules/
      },
      {
        test: /\.css$/,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: {
              url: {
                filter: (url) => {
                  if (url.startsWith('/')) {
                    return false;
                  }
                  return true;
                }
              }
            }
          }
        ]
      }
    ]
  },

  resolve: {
    extensions: [".ts", ".js"]
  },

  plugins: [
    new Dotenv({
      path: process.env.NODE_ENV === "production"
        ? undefined
        : ".env.development",
      systemvars: true
    })
  ],



  output: {
    filename: "[name].js",
    path: isProduction
      ? path.resolve(__dirname, "production/dist")
      : path.resolve(__dirname, "public/dist")
  }
};