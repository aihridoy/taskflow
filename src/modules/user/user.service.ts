import type { NewUser } from "../../db/schema/users"
import * as userRepository from "./user.repository" //namespace import

export const getAllUsers = () => {
	return userRepository.getAll()
}

export const getUserById = (id: number) => {
	return userRepository.findById(id)
}

export const createUser = async (payload: NewUser) => {
	const existing = await userRepository.findByEmail(payload.email)
	if (existing) {
		return {
			ok: false as const,
			message: "Email already used",
		}
	}
	const user = await userRepository.create(payload)

	return {
		ok: true as const,
		data: user,
	}
}
