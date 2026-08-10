/**
 * Analytics stubs for Google Analytics and Meta Pixel.
 * Load scripts only when public measurement IDs are present.
 */

export function getAnalyticsConfig() {
  return {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null,
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || null,
  };
}

export function isAnalyticsConfigured() {
  const config = getAnalyticsConfig();
  return Boolean(config.gaMeasurementId || config.metaPixelId);
}
