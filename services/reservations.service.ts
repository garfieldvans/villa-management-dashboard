import {prisma} from "@/lib/prisma"

export async function isDateAvailable(
  villaId: string,
  checkIn: Date,
  checkOut: Date
) {

  const existing = await prisma.reservation.findFirst({
    where: {
      villaId,
      AND: [
        { checkIn: { lt: checkOut } },
        { checkOut: { gt: checkIn } }
      ]
    }
  })

  return !existing
}


export async function createReservation(data: {
  villaId: string
  guestName: string
  guestContact: string | null
  checkIn: Date
  checkOut: Date
  status?: "confirmed" | "checked-in" | "checked-out" | "cancelled" | null
}) {

  return prisma.reservation.create({
    data
  })

}


export async function getReservationsByVilla(villaId: string) {

  return prisma.reservation.findMany({
    where: { villaId },
    orderBy: { checkIn: "asc" }
  })

}

export async function deleteReservation(id: string) {

  return prisma.reservation.delete({
    where: { id }
  })
}