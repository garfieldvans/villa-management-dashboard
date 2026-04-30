import { NextResponse } from "next/server"
import {
  createReservation,
  isDateAvailable
} from "@/services/reservations.service"
import { prisma } from "@/lib/prisma"

export async function GET() {

  const reservations = await prisma.reservation.findMany({
    include: {
      villa: true
    },
    orderBy: {
      checkIn: "desc"
    }
  })

  return NextResponse.json(reservations)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const { villaId, checkIn, checkOut, guestName, guestContact, status } = body

    const available = await isDateAvailable(
      villaId,
      new Date(checkIn),
      new Date(checkOut)
    )

    if (!available) {
      return NextResponse.json(
        { message: "Tanggal sudah dibooking" },
        { status: 400 }
      )
    }

    const reservation = await createReservation({
      villaId,
      guestName,
      guestContact,
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      status,
    })

    return NextResponse.json(reservation)

  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}