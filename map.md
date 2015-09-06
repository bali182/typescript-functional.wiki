###Signature
`map(mapper: (input: T) => R): Sequence<R>`

Returns a new `Sequence`, which contains the elements returned by the `mapper` function for each element of the original `Sequence`

###Examples

####1. Map numbers to string
```ts
var numbersAsString: Sequence<string> = Sequences.range(1, 5)
	.map(num => num.toString())

expect(numbersAsString.toArray()).toEqual(["1", "2", "3", "4", "5"]);
```

####2. Parse numbers from string
```ts
var numbers: Sequence<number> = Sequences.ofValues("1", "2", "3")
	.filter(str => parseInt(str))
	
expect(numbers.toArray()).toEqual([1, 2, 3]);
```

####2. Finding adult people (people, who are at least 21 years old)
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

var adults: Sequence<Person> = Sequences.ofValues(bob, katy, george, alice)
	.map(person => person.name)
	
expect(adults.toArray()).toEqual(["Bob", "Katy", "George", "Alice"]);
```