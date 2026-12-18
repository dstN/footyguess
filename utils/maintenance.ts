/**
 * One switch for taking the site offline. While it is true, app.vue shows the
 * maintenance screen and server/middleware/00.maintenance.ts answers every
 * /api request with 503, so no data leaves the server.
 */
export const MAINTENANCE = true;
