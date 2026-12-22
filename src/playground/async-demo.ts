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
