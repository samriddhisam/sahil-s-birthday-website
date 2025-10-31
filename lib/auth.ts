import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma, isPrismaAvailable } from './prisma'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        try {
          // Always use hardcoded admin credentials for now
          // This prevents Prisma errors
          if (credentials?.email === 'admin@sahil-birthday.com' && credentials?.password === 'admin123') {
            return {
              id: 'admin-1',
              email: 'admin@sahil-birthday.com',
              name: 'Admin User',
              role: 'ADMIN',
            }
          }

          // Try database lookup if available
          if (isPrismaAvailable()) {
            if (!credentials?.email || !credentials?.password) {
              return null
            }

            const user = await prisma.user.findUnique({
              where: {
                email: credentials.email
              }
            })

            if (!user) {
              return null
            }

            const isPasswordValid = await bcrypt.compare(
              credentials.password,
              user.password
            )

            if (!isPasswordValid) {
              return null
            }

            return {
              id: user.id,
              email: user.email,
              name: user.name || 'User',
              role: user.role,
            }
          }

          return null
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET || 'sahil-birthday-secret-key-2024-samriddhi-love-development-key',
  debug: false,
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token && token.sub) {
        session.user.id = token.sub as string
        session.user.role = (token.role as string) || 'USER'
      }
      return session
    }
  },
  pages: {
    signIn: '/admin/login',
  }
}

// Extend the built-in session types
declare module 'next-auth' {
  interface User {
    role?: string
  }
  interface Session {
    user: {
      id: string
      email: string
      name?: string
      role?: string
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role?: string
  }
}


