import React from "react";
import { i18next } from "@translations/i18next";
import { ColorPicker } from "./ColorPicker";

export const SampleDetailsSection = {
  key: "sample-details",
  label: i18next.t("Sample details"),
  component: () => (
    <React.Fragment>
      <ColorPicker fieldPath="metadata.sample_colour"/>
    </React.Fragment>
  ),
  includesPaths: ["metadata.sample_colour"],
};