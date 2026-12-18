/**
 * Maintenance Middleware
 *
 * While MAINTENANCE is on, every /api request ends here with 503. The
 * maintenance screen alone only hides the interface; the endpoints behind it
 * would keep answering.
 */

import { defineEventHandler, setResponseStatus } from "h3";
import { MAINTENANCE } from "../../utils/maintenance";

export default defineEventHandler((event) => {
  if (!MAINTENANCE) return;
  if (!event.path.startsWith("/api/") && event.path !== "/api") return;

  setResponseStatus(event, 503, "Service Unavailable");
  return { error: "maintenance", message: "Offline for maintenance." };
});
