import { z } from "zod"

export const createVillaSchema = z.object({
  name: z.string().min(3),
  address: z.string().min(3),
  price: z.coerce.number().min(1),
  capacity: z.coerce.number().min(1),
  description: z.string().optional(),
  facilities: z.array(z.string()).optional(),
  photos: z.array(z.string()).optional(),
  status: z.enum(["available", "booked"]).optional()
})

export const updateVillaSchema = z.object({
  name: z.string().min(3).optional(),
  address: z.string().min(3).optional(),
  price: z.coerce.number().min(1).optional(),
  capacity: z.coerce.number().min(1).optional(),
  description: z.string().optional(),
  facilities: z.array(z.string()).optional(),
  photos: z.array(z.string()).optional(),
  status: z.enum(["available", "booked"]).optional()
})

export type CreateVillaInput = z.infer<typeof createVillaSchema>
export type UpdateVillaInput = z.infer<typeof updateVillaSchema>