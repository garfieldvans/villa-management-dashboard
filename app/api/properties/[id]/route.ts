import { prisma } from "@/lib/prisma"
import { deleteProperty, getPropertyById, updateProperty } from "@/services/properties.service"
import { NextResponse } from "next/server"
import { updateVillaSchema } from "@/schemas/property.schema"

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {

  const { id } = await context.params

  try {

    const villa = await prisma.villa.findUnique({
      where: { id }
    })

    if (!villa) {
      return NextResponse.json(
        { message: "Villa not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(villa)

  } catch (error) {

    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    )

  }

}

export async function PUT(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {

    const { id } = await context.params


    const formData = await req.formData()

    const data = JSON.parse(formData.get("data") as string)
    const photos = formData.getAll("photos").filter(
        (file) => file instanceof File && file.size > 0
    ) as File[]

    // Zod validation
    const validation = updateVillaSchema.safeParse(data)
    
    if (!validation.success) {
      const errors = validation.error.issues.map(err => ({
        path: err.path.join("."),
        message: err.message
      }))
      return NextResponse.json(
        { message: "Validation failed", errors },
        { status: 400 }
      )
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

    const property = await updateProperty(id, {
        ...validation.data,
        ...(photoUrls.length > 0 && { photos: photoUrls })
    })

    return NextResponse.json(property)
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {

  const { id } = await context.params

  const property = await deleteProperty(id)

  return NextResponse.json(property)
}