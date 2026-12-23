import { db } from "./db/index"
import { usersTable } from "./db/schema/users"

const main = async () => {
	const [created] = await db
		.insert(usersTable)
		.values([
			{ name: "Rahim", age: 30, email: "rahim@example.com" },
			{
				name: "Karim",
				age: 28,
				email: "karim@example.com",
				phone: "+8801700000000",
			},
		])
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
