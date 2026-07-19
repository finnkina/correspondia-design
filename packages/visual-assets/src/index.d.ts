export type LifecycleState = "proposed" | "exploratory" | "experimental" | "active" | "restricted" | "deprecated" | "retired" | "rejected" | "deferred";

export interface VisualMetaphor {
  id: string;
  name: string;
  lifecycle: LifecycleState;
  meaning: string;
  supportedConcepts: string[];
  unsupportedMeanings: string[];
}

export interface VisualIcon {
  id: string;
  name: string;
  category: string;
  semanticPurpose: string;
  associatedConcepts: string[];
  associatedMetaphor: string | null;
  availableOpticalSizes: number[];
  lifecycle: LifecycleState;
}

export interface VisualIllustration {
  id: string;
  name: string;
  family: string;
  purpose: string;
  associatedConcepts: string[];
  associatedMetaphors: string[];
  accessibilityText: string;
  lifecycle: LifecycleState;
}

export declare const visualAssetsVersion: string;
export declare const metaphors: VisualMetaphor[];
export declare const icons: VisualIcon[];
export declare const illustrations: VisualIllustration[];
export declare function getVisualAssetRegistry(): Record<string, unknown>;
export declare function getIcon(id: string): VisualIcon | null;
export declare function getIllustration(id: string): VisualIllustration | null;
export declare function getMetaphor(id: string): VisualMetaphor | null;
export declare function listIcons(category?: string): VisualIcon[];
export declare function listIllustrations(family?: string): VisualIllustration[];
export declare function listMetaphors(lifecycle?: LifecycleState): VisualMetaphor[];
export declare function createAssetReference(id: string): Record<string, string>;
