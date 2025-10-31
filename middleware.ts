import { NextResponse, NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  // Always allow requests - no auth middleware blocking
  return NextResponse.next()
}

export const config = {
  matcher: [
    // Match nothing to disable completely
  ]
}



