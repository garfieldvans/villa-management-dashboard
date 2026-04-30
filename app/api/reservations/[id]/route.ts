import { prisma } from "@/lib/prisma"
import { deleteReservation } from "@/services/reservations.service"
import { NextResponse } from "next/server"

export async function DELETE(
    request: Request,
    context: { params: Promise<{ id: string }> }
) {

    const { id } = await context.params

    await prisma.reservation.delete({
        where: {
            id
        }
    })

    return NextResponse.json({ message: "Deleted" })
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {

  const body = await request.json()

  // Validate villaId
  if (!body.villaId) {
    return NextResponse.json(
      { message: "villaId is required" },
      { status: 400 }
    )
  }

  const { id } = await context.params

  const overlapping = await prisma.reservation.findFirst({
    where: {
      villaId: body.villaId,
      id: {
        not: id
      },
      AND: [
        { checkIn: { lt: new Date(body.checkOut) } },
        { checkOut: { gt: new Date(body.checkIn) } }
      ]
    }
  })

  if (overlapping) {
    return NextResponse.json(
      { message: "Villa already booked for these dates" },
      { status: 400 }
    )
  }

  try {

    const reservation = await prisma.reservation.update({
      where: {
        id
      },
      data: {
        guestName: body.guestName,
        guestContact: body.guestContact,
        checkIn: new Date(body.checkIn),
        checkOut: new Date(body.checkOut),
        status: body.status
      }
    })

    return NextResponse.json(reservation)

  } catch (error) {

    return NextResponse.json(
      { message: "Failed to update reservation" },
      { status: 500 }
    )

  }
}