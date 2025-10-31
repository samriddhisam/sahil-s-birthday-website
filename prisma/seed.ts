import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@sahil-birthday.com' },
    update: {},
    create: {
      email: 'admin@sahil-birthday.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  console.log({ adminUser })

  // Create image segments for the website
  const segments = [
    {
      name: 'hero-banner',
      displayName: 'Hero Banner',
      description: 'Main hero banner image on the homepage',
      maxImages: 1,
    },
    {
      name: 'sahil-profile',
      displayName: 'Sahil Profile Images',
      description: 'Profile images of Sahil used across the site',
      maxImages: 5,
    },
    {
      name: 'family-photos',
      displayName: 'Family Photos',
      description: 'Family photos for the memories section',
      maxImages: 20,
    },
    {
      name: 'friends-photos',
      displayName: 'Friends Photos',
      description: 'Photos with friends',
      maxImages: 15,
    },
    {
      name: 'samriddhi-photos',
      displayName: 'Samriddhi Photos',
      description: 'Photos of Samriddhi and couple photos',
      maxImages: 10,
    },
    {
      name: 'spiritual-images',
      displayName: 'Spiritual Images',
      description: 'Spiritual and religious images',
      maxImages: 10,
    },
    {
      name: 'dream-visuals',
      displayName: 'Dream Visuals',
      description: 'Images representing future dreams and aspirations',
      maxImages: 15,
    },
    {
      name: 'work-images',
      displayName: 'Work & Career Images',
      description: 'Professional and work-related images',
      maxImages: 10,
    },
    {
      name: 'travel-photos',
      displayName: 'Travel Photos',
      description: 'Travel and adventure photos',
      maxImages: 20,
    },
    {
      name: 'footer-elements',
      displayName: 'Footer Elements',
      description: 'Images used in the footer section',
      maxImages: 5,
    },
  ]

  for (const segment of segments) {
    await prisma.imageSegment.upsert({
      where: { name: segment.name },
      update: {},
      create: segment,
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })



