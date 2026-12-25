import type { NewUser } from "../../db/schema/users"
import * as userRepository from "./user.repository" //namespace import

export const getAllUsers = () => {
	return userRepository.getAll()
}

export const getUserById = (id: number) => {
	return userRepository.findById(id)
}

export const createUser = (payload: NewUser) => {
	return userRepository.create(payload)
}
