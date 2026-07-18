export type DiagnosticSeverity = "error" | "warning";
export type ConformanceStatus = "conformant" | "conformant-with-warnings" | "non-conformant" | "unresolvable" | "unsupported";

export interface DiagramDiagnostic {
  code: string;
  severity: DiagnosticSeverity;
  category: string;
  message: string;
  sourcePath: string | null;
  location: string | null;
  elementId: string | null;
  semanticId: string | null;
  expected: unknown;
  actual: unknown;
  remediation: string | null;
  documentation: string | null;
}

export interface DiagramRegistry {
  raw: unknown;
  version: string;
  entries: DiagramSemanticEntry[];
  byId: Map<string, DiagramSemanticEntry>;
  aliases: Map<string, string>;
  diagnostics: DiagramDiagnostic[];
}

export interface DiagramSemanticEntry {
  id: string;
  version: string;
  canonicalName: string;
  displayName: string;
  description: string;
  semanticCategory: string;
  semanticKind: "node" | "relationship" | "composition" | "annotation";
  domainStatus: string;
  canonicalModelReference: string;
  aliases: string[];
  allowedDiagramTypes: string[];
  visualBinding: DiagramVisualBinding;
  relationshipConstraints?: Record<string, unknown>;
  accessibilityLabel: string;
  accessibilityDescription: string;
  lifecycleStatus: string;
  sourceReferences: string[];
  tags: string[];
}

export interface DiagramVisualBinding {
  id: string;
  semanticColorRole: string;
  visualPrimitive: string;
  preferred: boolean;
  printFallback: string;
  grayscaleFallback: string;
}

export interface DiagramManifest {
  schemaVersion: string;
  identity: Record<string, unknown>;
  classification: Record<string, unknown>;
  semantics: Record<string, unknown>;
  accessibility: Record<string, unknown>;
  outputs: Record<string, unknown>;
  provenance: Record<string, unknown>;
}

export const runtimeVersion: string;
export const manifestSchemaVersion: string;
export const sidecarVersion: string;
export function parseManifestText(text: string, sourcePath?: string | null): { ok: boolean; manifest: DiagramManifest | null; diagnostics: DiagramDiagnostic[] };
export function parseManifestFile(filePath: string): { ok: boolean; manifest: DiagramManifest | null; diagnostics: DiagramDiagnostic[] };
export function validateManifestStructure(manifest: DiagramManifest): DiagramDiagnostic[];
export function createRegistry(registry: unknown): DiagramRegistry;
export function loadRegistryFromPath(registryPath: string): DiagramRegistry;
export function findDefaultRegistryPath(startDir?: string): string | null;
export function resolveSemanticId(registry: DiagramRegistry, semanticId: string): Record<string, unknown>;
export function resolveVisualBinding(entry: DiagramSemanticEntry): Record<string, unknown>;
export function resolveDiagram(manifest: DiagramManifest, registry: DiagramRegistry): Record<string, unknown>;
export function validateManifest(manifest: DiagramManifest, registry: DiagramRegistry): { manifestId: string | null; status: ConformanceStatus; diagnostics: DiagramDiagnostic[]; resolved: unknown };
export function generateAccessibilityModel(manifest: DiagramManifest, resolved: unknown): Record<string, unknown>;
export function generateSidecar(manifest: DiagramManifest, registry: DiagramRegistry, validationResult?: unknown): Record<string, unknown>;
export function enrichSvg(svgText: string, manifest: DiagramManifest, sidecar: unknown): { ok: boolean; svg: string; diagnostics: DiagramDiagnostic[] };
export function formatDiagnostics(diagnostics: DiagramDiagnostic[], format?: "text" | "json"): string;
export function stableStringify(value: unknown): string;
export function hashContent(value: unknown): string;
export function readManifestAndValidate(filePath: string, registry: DiagramRegistry): Record<string, unknown>;
export function listJsonFiles(directory: string): string[];
