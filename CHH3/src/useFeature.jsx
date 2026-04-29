import { useContext } from "react";
import { FeatureContext } from "./FeatureContext";

export default function useFeature(key) {
  const features = useContext(FeatureContext);
  return !!features?.[key];
}