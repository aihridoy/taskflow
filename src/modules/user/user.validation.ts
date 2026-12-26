import { z } from "zod"

export const createUserSchema = z.object({
	name: z
		.string({ error: "name must be text, 1-255 characters" })
		.trim()
		.min(1, { error: "name must be text, 1-255 characters" })
		.max(255, { error: "name must be text, 1-255 characters" }),
	age: z.int().min(0),
	email: z.email().max(255).toLowerCase(),
	phone: z.string().trim().min(1).max(20).optional(),
})
