import { createRouteHandler } from "uploadthing/next";
 
import { ourFileRouter } from "./core";
 
// Export routes for Next App Router
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
  config: { //config options
 },
});

export const DELETE = createRouteHandler({
  router: ourFileRouter,
  config: { //config options
  },
});