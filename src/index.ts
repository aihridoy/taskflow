import { eq } from "drizzle-orm"
import { db } from "./db/index"
import { usersTable } from "./db/schema/users"

// Type of one row in the users table
type User = typeof usersTable.$inferSelect

const main = async () => {
	// Insert users
	// const [created] = await db
	// 	.insert(usersTable)
	// 	.values([
	// 		{ name: "Rahim", age: 30, email: "rahim@example.com" },
	// 		{
	// 			name: "Karim",
	// 			age: 28,
	// 			email: "karim@example.com",
	// 			phone: "+8801700000000",
	// 		},
	// 	])
	// 	.returning()
	// console.log("Created:", created)

	// Get all users
	// const users: User[] = await db.select().from(usersTable)
	// console.log("All users:", users)
	//
	// Get one user by email
	// const [user]: User[] = await db
	// 	.select()
	// 	.from(usersTable)
	// 	.where(eq(usersTable.email, "sara@example.com"))
	//
	// if (!user) {
	// 	console.log("User not found")
	// } else {
	// 	console.log("One user:", user)
	// }

	// Update one user
	const [updated]: User[] = await db
		.update(usersTable)
		.set({ age: 25 })
		.where(eq(usersTable.email, "sara@example.com"))
		.returning()

	if (!updated) {
		console.log("No user to update")
	} else {
		console.log("Updated:", updated)
	}

	// Delete one user
	const [deleted]: User[] = await db
		.delete(usersTable)
		.where(eq(usersTable.email, "rahim@example.com"))
		.returning()

	if (!deleted) {
		console.log("No user to delete")
	} else {
		console.log("Deleted:", deleted)
	}

	await db.$client.end()
}

main()

// Previous code: database connection test
// const main = async () => {
// 	try {
// 		const result = await db.execute<{ now: Date }>("select now()")
// 		console.log("Database connected successfully!")
// 		console.log(result.rows)
// 	} catch (error) {
// 		console.error("Database connection failed:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }
//
// main()
