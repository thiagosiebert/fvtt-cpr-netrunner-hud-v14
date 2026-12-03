import { SYSTEM_ID, TESTED_SYSTEM_VERSION } from "./constants";

export interface SystemInfo {
  id: string;
  version: string;
}

export type CompatibilityResult =
  | { status: "supported" }
  | { status: "untested-version"; tested: string; found: string }
  | { status: "wrong-system"; found: string };

export function checkSystemCompatibility(system: SystemInfo): CompatibilityResult {
  if (system.id !== SYSTEM_ID) return { status: "wrong-system", found: system.id };
  const normalized = system.version.replace(/^v/i, "");
  if (normalized === "0.92.4" || /^1\.0\.\d+/.test(normalized)) {
    return { status: "supported" };
  }
  return { status: "untested-version", tested: TESTED_SYSTEM_VERSION, found: system.version };
}
