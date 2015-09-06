###Signature
`filter(predicate: (input: T) => boolean): Sequence<T>`

Returns a new `Sequence`, which will only contain the elements, for wich the parameter function `predicate` returns `true`.

###Examples

####1. Finding even numbers in a range
```ts
var evenNumbers: Sequence<number> = Sequences.range(0, 10)
	.filter(num => num % 2 === 0)

expect(evenNumbers.toArray()).toEqual([0, 2, 4, 6, 8, 10]);
```

####2. Finding non-empty Strings
```ts
var nonEmptyStrings: Sequence<string> = Sequences.ofValues("A", "", null, "B")
	.filter(str => !!(str))
	
expect(nonEmptyStrings.toArray()).toEqual(["A", "B"]);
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
	.filter(person => person.age >= 21)
	
expect(adults.toArray()).toEqual([bob, alice]);
```