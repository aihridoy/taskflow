const cookAsync = (food: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (food === "") {
				reject("No food is cooked")
			}
			resolve(`Cooked ${food}`)
		}, 1000)
	})
}

const cookTogether = async () => {
	const [rice, dal] = await Promise.all([cookAsync("rice"), cookAsync("dal")])
	console.log(rice, dal)
}

cookTogether()
