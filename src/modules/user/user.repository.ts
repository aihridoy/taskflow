import { db } from "../../db"
import { usersTable } from "../../db/schema/users"

export const getAll = () => {
	return db.select().from(usersTable)
}
