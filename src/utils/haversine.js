// src/utils/haversine.js

/**
 * Calculates the straight-line distance between two coordinates
 * using the Haversine formula.
 * @returns distance in kilometres
 */
export function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

/**
 * Returns temples within a given radius, sorted by distance, excluding self.
 * @param {object} currentTemple - temple with lat/lng
 * @param {array}  allTemples    - full temples array
 * @param {number} radiusKm      - search radius in km
 * @returns array of { ...temple, distanceKm }
 */
export function getNearbyTemples(currentTemple, allTemples, radiusKm = 50) {
  return allTemples
    .filter((t) => t.id !== currentTemple.id)
    .map((t) => ({
      ...t,
      distanceKm: haversineDistance(
        currentTemple.lat,
        currentTemple.lng,
        t.lat,
        t.lng
      ),
    }))
    .filter((t) => t.distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}