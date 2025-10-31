import { NextRequest, NextResponse } from 'next/server'

// Simplified auth handler - disabled to prevent errors
export async function GET(req: NextRequest) {
  return NextResponse.json({ 
    configured: false,
    message: 'Auth not configured. Use admin panel with hardcoded credentials.',
    adminCredentials: {
      email: 'admin@sahil-birthday.com',
      password: 'admin123'
    }
  })
}

export async function POST(req: NextRequest) {
  return NextResponse.json({ 
    configured: false,
    message: 'Auth not configured. Use admin panel with hardcoded credentials.',
    adminCredentials: {
      email: 'admin@sahil-birthday.com',
      password: 'admin123'
    }
  })
}


