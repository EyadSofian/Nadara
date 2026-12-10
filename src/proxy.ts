import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip Next internals, API routes, static files and metadata routes.
  matcher: ["/((?!api|_next|_vercel|images|.*\\..*).*)"],
};
