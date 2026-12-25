import type { Request, Response } from "express"
import * as userService from "./user.service"

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUser(req.body)

	if (!result.ok) {
		res.status(409).json({
			success: false,
			message: result.message,
		})
		return
	}

	res.status(201).json({
		success: true,
		message: "User created successfully",
		data: result.data,
	})
}
