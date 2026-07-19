import { components, componentLibraryVersion, consumerAudit, release } from "./component-registry.js";

const byId = new Map(components.map((component) => [component.id, component]));
const byExport = new Map(components.map((component) => [component.exportName, component]));

const voidElements = new Set(["input", "br", "hr", "img", "meta", "link"]);

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function attrs(attributes = {}) {
  return Object.entries(attributes)
    .filter(([, value]) => value !== false && value !== null && value !== undefined)
    .map(([key, value]) => (value === true ? key : `${key}="${escapeHtml(value)}"`))
    .join(" ");
}

function node(tagName, attributes = {}, children = "") {
  const renderedAttributes = attrs(attributes);
  const open = renderedAttributes ? `<${tagName} ${renderedAttributes}>` : `<${tagName}>`;
  if (voidElements.has(tagName)) return renderedAttributes ? `<${tagName} ${renderedAttributes}>` : `<${tagName}>`;
  return `${open}${Array.isArray(children) ? children.join("") : children}</${tagName}>`;
}

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function componentClass(component, props = {}) {
  return cx("cds-component", `cds-${component.id.replace("component.", "").replaceAll(".", "-")}`, props.className);
}

export function getComponentRegistry() {
  return {
    version: componentLibraryVersion,
    release,
    components,
    consumerAudit
  };
}

export function getComponent(id) {
  return byId.get(id) ?? null;
}

export function getComponentByExport(exportName) {
  return byExport.get(exportName) ?? null;
}

export function listComponents(filter = {}) {
  return components.filter((component) => {
    if (filter.category && component.category !== filter.category) return false;
    if (filter.maturity && component.maturity !== filter.maturity) return false;
    return true;
  });
}

export function validateComponentProps(componentId, props = {}) {
  const component = getComponent(componentId);
  const diagnostics = [];
  if (!component) return [{ severity: "error", message: `Unknown component id: ${componentId}` }];
  if (component.category === "action" && component.id.includes("icon-button") && !props["aria-label"]) {
    diagnostics.push({ severity: "error", message: "Icon Button requires an aria-label." });
  }
  if (component.category === "form" && component.id.includes("input") && !props.id && !props["aria-label"]) {
    diagnostics.push({ severity: "warning", message: `${component.name} should provide id plus Label or an aria-label.` });
  }
  if (component.category === "diagram" && !props["data-diagram-source"] && component.maturity === "stable") {
    diagnostics.push({ severity: "warning", message: `${component.name} should preserve data-diagram-source traceability when used with real diagrams.` });
  }
  if (props.style) diagnostics.push({ severity: "error", message: "Inline style escape hatches require design review and are not part of the default component contract." });
  return diagnostics;
}

export function renderComponent(componentId, props = {}, children = "") {
  const component = getComponent(componentId);
  if (!component) throw new Error(`Unknown component id: ${componentId}`);
  const className = componentClass(component, props);
  const common = {
    class: className,
    "data-component-id": component.id,
    "data-component-maturity": component.maturity
  };

  switch (component.category) {
    case "action":
      return node("button", { ...common, type: props.type ?? "button", disabled: props.disabled, "aria-busy": props.loading || undefined, "aria-label": props["aria-label"] }, children || escapeHtml(props.label ?? component.name));
    case "form":
      if (component.id === "component.form.label") return node("label", { ...common, for: props.htmlFor }, children || escapeHtml(props.label ?? "Label"));
      if (component.id === "component.form.description") return node("p", { ...common, id: props.id }, children || escapeHtml(props.description ?? ""));
      if (component.id === "component.form.validation-message") return node("p", { ...common, id: props.id, role: props.tone === "error" ? "alert" : "status" }, children || escapeHtml(props.message ?? ""));
      if (component.id === "component.form.text-area") return node("textarea", { ...common, id: props.id, name: props.name, disabled: props.disabled, readonly: props.readOnly, "aria-invalid": props.invalid || undefined }, escapeHtml(props.value ?? ""));
      if (component.id === "component.form.select") return node("select", { ...common, id: props.id, name: props.name, disabled: props.disabled, "aria-invalid": props.invalid || undefined }, children);
      if (component.id === "component.form.checkbox") return node("input", { ...common, id: props.id, name: props.name, type: "checkbox", checked: props.checked, disabled: props.disabled });
      if (component.id === "component.form.switch") return node("button", { ...common, type: "button", role: "switch", "aria-checked": Boolean(props.checked), disabled: props.disabled }, children || escapeHtml(props.label ?? "Switch"));
      return node("input", { ...common, id: props.id, name: props.name, type: component.id === "component.form.secret-input" ? "password" : "text", value: props.value, disabled: props.disabled, readonly: props.readOnly, "aria-invalid": props.invalid || undefined, "aria-label": props["aria-label"] });
    case "navigation":
      if (component.id === "component.navigation.skip-link") return node("a", { ...common, href: props.href ?? "#main" }, children || "Skip to main content");
      return node("nav", { ...common, "aria-label": props["aria-label"] ?? component.name }, children);
    case "data-display":
      if (component.id === "component.data.table") return node("table", common, children);
      if (component.id === "component.data.list") return node(props.ordered ? "ol" : "ul", common, children);
      if (component.id === "component.data.description-list") return node("dl", common, children);
      if (component.id === "component.data.progress") return node("progress", { ...common, value: props.value, max: props.max ?? 100 }, children);
      return node("div", common, children || escapeHtml(props.label ?? component.name));
    case "feedback":
      return node("div", { ...common, role: props.role ?? (props.tone === "error" ? "alert" : "status"), "aria-live": props.live ?? "polite" }, children || escapeHtml(props.message ?? component.name));
    case "overlay":
      return node(component.id === "component.overlay.dialog" || component.id === "component.overlay.alert-dialog" ? "dialog" : "div", { ...common, role: props.role ?? "dialog", "aria-modal": props.modal ?? undefined }, children);
    case "typography":
      if (component.id === "component.typography.heading") return node(`h${props.level ?? 2}`, common, children || escapeHtml(props.text ?? component.name));
      if (component.id === "component.typography.link") return node("a", { ...common, href: props.href ?? "#" }, children || escapeHtml(props.text ?? "Link"));
      if (component.id === "component.typography.code") return node(props.block ? "pre" : "code", common, children || escapeHtml(props.code ?? ""));
      return node("p", common, children || escapeHtml(props.text ?? ""));
    case "diagram":
      return node("figure", { ...common, "data-diagram-source": props["data-diagram-source"] }, children);
    case "foundation":
    case "disclosure":
    default:
      return node(props.as ?? "div", common, children);
  }
}

export function createProofOfConsumptionSnippet(repository, componentIds) {
  return {
    repository,
    package: "@correspondia/design-system/components",
    version: componentLibraryVersion,
    imports: componentIds.map((id) => getComponent(id)?.exportName).filter(Boolean),
    componentIds
  };
}

export { components, componentLibraryVersion, consumerAudit, release };
