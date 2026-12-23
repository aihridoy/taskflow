import { db } from "./db/index"
import { usersTable } from "./db/schema/users"

const main = async () => {
	const [created] = await db
		.insert(usersTable)
		.values({ name: "Sara", age: 24, email: "sara@example.com" })
		.returning()
	console.log("Created:", created)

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
