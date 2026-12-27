import * as userRepository from "./user.repository" //namespace import
import type {
	CreateUserInputType,
	UpdateUserInputType,
} from "./user.validation"

export const getAllUsers = () => {
	return userRepository.getAll()
}

export const getUserById = (id: number) => {
	return userRepository.findById(id)
}

export const createUser = async (payload: CreateUserInputType) => {
	const existing = await userRepository.findByEmail(payload.email)
	if (existing) {
		return {
			ok: false as const,
			error: "Email already used",
		}
	}
	const user = await userRepository.create(payload)

	return {
		ok: true as const,
		data: user,
	}
}

export const updateUser = async (id: number, payload: UpdateUserInputType) => {
	const existing = await userRepository.findById(id)

	if (!existing) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		}
	}

	if (payload.email !== undefined) {
		const emailOwner = await userRepository.findByEmail(payload.email)

		if (emailOwner && emailOwner.id !== id) {
			return {
				ok: false as const,
				reason: "TAKEN_EMAIL" as const,
				error: "Email already used",
			}
		}
	}

	const updated = await userRepository.update(id, payload)

	if (!updated) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		}
	}

	return {
		ok: true as const,
		data: updated,
	}
}

export const deleteUser = (id: number) => {
	return userRepository.remove(id)
}
