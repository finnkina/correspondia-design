import { actionIcons, assetAudit, canonicalConcepts, consumerProofs, entityIcons, icons, illustrations, lifecycleStates, metaphorCompositions, metaphors, participantIndicators, release, statusIcons, visualAssetsVersion } from "./visual-assets-registry.js";

export { actionIcons, assetAudit, canonicalConcepts, consumerProofs, entityIcons, icons, illustrations, lifecycleStates, metaphorCompositions, metaphors, participantIndicators, release, statusIcons, visualAssetsVersion };

export function getVisualAssetRegistry() {
  return {
    version: visualAssetsVersion,
    lifecycleStates,
    canonicalConcepts,
    metaphors,
    metaphorCompositions,
    icons,
    illustrations,
    assetAudit,
    consumerProofs,
    release
  };
}

export function getIcon(id) {
  return icons.find((icon) => icon.id === id) ?? null;
}

export function getIllustration(id) {
  return illustrations.find((illustration) => illustration.id === id) ?? null;
}

export function getMetaphor(id) {
  return metaphors.find((metaphor) => metaphor.id === id) ?? null;
}

export function listIcons(category) {
  return category ? icons.filter((icon) => icon.category === category) : icons;
}

export function listIllustrations(family) {
  return family ? illustrations.filter((illustration) => illustration.family === family) : illustrations;
}

export function listMetaphors(lifecycle) {
  return lifecycle ? metaphors.filter((metaphor) => metaphor.lifecycle === lifecycle) : metaphors;
}

export function createAssetReference(id) {
  const icon = getIcon(id);
  if (icon) {
    return { type: "icon", id, sourceFile: `packages/visual-assets/icons/source/${id}.svg`, optimizedFile: `packages/visual-assets/icons/optimized/${id}.svg`, accessibility: icon.defaultAccessibility };
  }
  const illustration = getIllustration(id);
  if (illustration) {
    return { type: "illustration", id, sourceFile: `packages/visual-assets/illustrations/source/${id}.svg`, optimizedFile: `packages/visual-assets/illustrations/optimized/${id}.svg`, accessibility: illustration.accessibilityText };
  }
  throw new Error(`Unknown visual asset: ${id}`);
}

