import { z } from "zod"

export const createReservationSchema = z.object({
  villaId: z.string().min(1, "Villa ID is required"),
  guestName: z.string().min(1, "Guest name is required"),
  guestContact: z.string().optional(),
  checkIn: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Check-in date must be a valid date"
  }),
  checkOut: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Check-out date must be a valid date"
  }),
  status: z.enum(["checked-in", "checked-out", "confirmed", "cancelled"]).optional()
}).refine((data) => new Date(data.checkIn) < new Date(data.checkOut), {
  message: "Check-out must be after check-in",
  path: ["checkOut"]
})

export const updateReservationSchema = z.object({
  villaId: z.string().min(1).optional(),
  guestName: z.string().min(1).optional(),
  guestContact: z.string().optional(),
  checkIn: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Check-in date must be a valid date"
  }).optional(),
  checkOut: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Check-out date must be a valid date"
  }).optional(),
  status: z.enum(["checked-in", "checked-out", "confirmed", "cancelled"]).optional()
})

export type CreateReservationInput = z.infer<typeof createReservationSchema>
export type UpdateReservationInput = z.infer<typeof updateReservationSchema>