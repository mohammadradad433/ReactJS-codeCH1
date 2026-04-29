import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import FeatureProvider from "./FeatureProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <FeatureProvider plan="pro">
    <App />
  </FeatureProvider>
);