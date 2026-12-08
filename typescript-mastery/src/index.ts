import "./2-sum-problem";

// group()  # -> {"a": ["ai", "api"], "b": ["bot"]}
const group: Array<string> = ["ai", "api", "bot"];
function test(arr: Array<string>) {
	const result: Record<string, Array<string>> = {};
	for (let word of arr) {
		console.log("word", word);
		const key: string = word[0] as string;
		if (result[key]) {
			result[key].push(word);
		} else {
			result[key] = [word];
		}
	}
	return result;
}
console.log(test(group));
