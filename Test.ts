class Person {
	constructor(
		public name: String, 
		public age: number,
		public children?: Array<string>
	) { 
		this.children = children || [] 
	}
}