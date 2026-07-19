export type ComponentMaturity = "proposed" | "experimental" | "beta" | "stable" | "deprecated" | "retired";
export type ComponentCategory = "foundation" | "typography" | "action" | "form" | "navigation" | "data-display" | "feedback" | "overlay" | "disclosure" | "diagram";

export interface ComponentRegistryEntry {
  id: string;
  name: string;
  category: ComponentCategory;
  exportName: string;
  purpose: string;
  package: string;
  maturity: ComponentMaturity;
  owner: string;
  steward: string;
  versionIntroduced: string;
  tokenDependencies: string[];
  semanticDependencies: string[];
  supportedThemes: string[];
  supportedViewports: string[];
  states: string[];
  variants: string[];
  testStatus: string;
}

export interface ComponentDiagnostic {
  severity: "warning" | "error";
  message: string;
}

export declare const componentLibraryVersion: string;
export declare const components: ComponentRegistryEntry[];
export declare function getComponentRegistry(): { version: string; release: unknown; components: ComponentRegistryEntry[]; consumerAudit: unknown[] };
export declare function getComponent(id: string): ComponentRegistryEntry | null;
export declare function getComponentByExport(exportName: string): ComponentRegistryEntry | null;
export declare function listComponents(filter?: Partial<Pick<ComponentRegistryEntry, "category" | "maturity">>): ComponentRegistryEntry[];
export declare function validateComponentProps(componentId: string, props?: Record<string, unknown>): ComponentDiagnostic[];
export declare function renderComponent(componentId: string, props?: Record<string, unknown>, children?: string): string;
export declare function createProofOfConsumptionSnippet(repository: string, componentIds: string[]): { repository: string; package: string; version: string; imports: string[]; componentIds: string[] };
