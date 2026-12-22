const cookAsync = (food: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (food === "") {
				reject(new Error("No food"))
			}
			resolve(`${food} is ready`)
		}, 1000)
	})
}

cookAsync("rice")
	.then((res) => {
		console.log(res)
		return cookAsync("chicken")
	})
	.then((chicken) => console.log(chicken))
	.catch((err) => err.message)

cookAsync("")
	.then((res) => console.log(res))
	.catch((err) => console.log(err.message))

const makeLunch = async () => {
	try {
		const rice = await cookAsync("rice")
		console.log(rice)

		const chicken = await cookAsync("chicken")
		console.log(chicken)

		const nothing = await cookAsync("")
		console.log(nothing) // never runs: the line above throws
	} catch (error) {
		console.log(error instanceof Error ? error.message : error)
	}
}

makeLunch()
