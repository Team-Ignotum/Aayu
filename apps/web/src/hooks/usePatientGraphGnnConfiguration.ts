"use client";

import { useSyncExternalStore } from "react";

import {
  getServerGnnConfigurationDemoSnapshot,
  getGnnConfigurationDemoSnapshot,
  parseGnnConfigurationDemoDraft,
  subscribeToGnnConfigurationDemo,
} from "@/lib/patient-graph-gnn-configuration-store";

export function usePatientGraphGnnConfiguration() {
  const serialized = useSyncExternalStore(
    subscribeToGnnConfigurationDemo,
    getGnnConfigurationDemoSnapshot,
    getServerGnnConfigurationDemoSnapshot,
  );
  return parseGnnConfigurationDemoDraft(serialized);
}
