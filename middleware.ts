
export { default } from "next-auth/middleware";

export const config = { 
  // Only protect routes starting with /app
  matcher: ["/app/:path*"] 
};
