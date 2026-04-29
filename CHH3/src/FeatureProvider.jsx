import { FeatureContext } from "./FeatureContext";
import { featureConfig } from "./featureConfig";

export default function FeatureProvider({ plan, children }) {
  const value = featureConfig[plan] || {};

  return (
    <FeatureContext.Provider value={value}>
      {children}
    </FeatureContext.Provider>
  );
}