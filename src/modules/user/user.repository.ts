import { eq } from "drizzle-orm"
import { db } from "../../db"
import { usersTable } from "../../db/schema/users"

export const getAll = () => {
	return db.select().from(usersTable)
}

export const findById = async (id: number) => {
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))
	return user
}

export const findByEmail = async (email: string) => {
	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.email, email))
	return user
}
