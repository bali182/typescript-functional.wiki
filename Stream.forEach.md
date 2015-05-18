##Stream.forEach()
###Signature
`forEach(consumer: (input: T) => void): void`

Iterates on the contents of the `Stream`, and calls the consumer function with each element.

###Examples

####1. Iterating on a range
```ts
Streams.range(0, 10).forEach(num -> {
	console.log(num); // Logs 0, 1, 2 ... 10
})
```

####2. Iterating values
```ts
Streams.ofValues("A", "B", "C").forEach(num -> {
	console.log(num); // Logs A, B, C
});
```

####2. Printing names of people
```ts
class Person {
	public name: String
	public age: number
	
	constructor(name: String, age: number) {
		this.name = name;
		this.age = age;
	}
}

var bob = new Person("Bob", 22);
var katy = new Person("Katy", 20);
var george = new Person("George", 18);
var alice = new Person("Alice", 30);

Stream<Person> adults = Streams.ofValues(bob, katy, george, alice).forEach(person => {
	console.log(person.name);
})
```