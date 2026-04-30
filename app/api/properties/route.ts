import { createProperty, deleteProperty, getProperties } from "@/services/properties.service"
import { NextResponse } from "next/server"
import { createVillaSchema } from "@/schemas/property.schema"

export async function GET() {
  const data = await getProperties()
  return NextResponse.json(data)
}

export async function POST(req: Request) {

  const formData = await req.formData()

  const data = JSON.parse(formData.get("data") as string)
  const photos = formData.getAll("photos") as File[]

  // Zod validation
  const validation = createVillaSchema.safeParse(data)

  if (!validation.success) {
    const errors = validation.error.issues.map(err => ({
      path: err.path.join("."),
      message: err.message
    }))
    return NextResponse.json({ errors }, { status: 400 })
  }

  const photoUrls: string[] = []

  const fs = await import("fs/promises")

  for (const photo of photos) {

    const bytes = await photo.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const filename = `${Date.now()}-${photo.name}`
    const path = `./public/uploads/${filename}`

    await fs.writeFile(path, buffer)

    photoUrls.push(`/uploads/${filename}`)
  }

  const property = await createProperty({
    ...validation.data,
    photos: photoUrls
  })

  return NextResponse.json(property)
}
