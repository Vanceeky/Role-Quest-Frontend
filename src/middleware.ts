import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Define role-based protected routes
const roleRoutes: Record<string, string[]> = {
  admin: ['/admin'],
  merchant: ['/merchant'],
  leader: ['/leader'],
  member: ['/dashboard'],
}

// Middleware function
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Get cookies
  const token = request.cookies.get('access_token')?.value
  const accountType = request.cookies.get('account_type')?.value

  // If no token → redirect to login
  if (!token && isProtectedRoute(pathname)) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', pathname) // so we can redirect back after login
    return NextResponse.redirect(loginUrl)
  }

  // If logged in but trying to access a route not allowed for their role
  if (accountType && !canAccess(pathname, accountType)) {
    return NextResponse.redirect(new URL('/403', request.url)) // Forbidden page
  }

  return NextResponse.next()
}

// Helper: check if path is in protected routes
function isProtectedRoute(pathname: string): boolean {
  return Object.values(roleRoutes).some((routes) =>
    routes.some((route) => pathname.startsWith(route))
  )
}

// Helper: check if a user role can access this path
function canAccess(pathname: string, role: string): boolean {
  const routes = roleRoutes[role.toLowerCase()]
  if (!routes) return false
  return routes.some((route) => pathname.startsWith(route))
}

// Run middleware only on these routes
export const config = {
  matcher: [
    '/admin/:path*',
    '/merchant/:path*',
    '/leader/:path*',
    '/dashboard/:path*',
  ],
}
