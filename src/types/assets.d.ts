/**
 * Via Roma — module declarations for asset imports.
 */

// TopoJSON files imported as raw JSON modules.
declare module '*.topojson' {
  const value: unknown;
  export default value;
}

declare module '*.geojson' {
  const value: import('geojson').FeatureCollection;
  export default value;
}
