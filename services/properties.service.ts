import { prisma } from "@/lib/prisma"

export async function getProperties() {
  return prisma.villa.findMany({
    orderBy: { createdAt: "desc" }
  })
}

export async function getPropertyById(id: string) {
  return prisma.villa.findUnique({
    where: { id }
  })
}

export async function createProperty(data: {
  name: string
  address: string
  price: number
  status?: "available" | "booked"
  capacity: number
  description?: string
  facilities?: string[]
  photos?: string[]

}) {
  return prisma.villa.create({ data })
}

export async function updateProperty(
  id: string,
  data: any
) {
  return prisma.villa.update({
    where: { id },
    data
  })
}

export async function deleteProperty(id: string) {
  return prisma.villa.delete({
    where: { id }
  })
}