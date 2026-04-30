import { prisma } from "@/lib/prisma"
import { deleteReservation } from "@/services/reservations.service"
import { NextResponse } from "next/server"

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {

    await prisma.reservation.delete({
        where: {
            id: params.id
        }
    })

    return NextResponse.json({ message: "Deleted" })
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  const body = await request.json()

  const overlapping = await prisma.reservation.findFirst({
    where: {
      villaId: body.villaId,
      id: {
        not: (await params).id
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
        id: (await params).id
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