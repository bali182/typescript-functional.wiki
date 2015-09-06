###Signature
`limit(amount: number): Sequence<T>`

Returns a new `Sequence`, which limits the element count to the `amount` of elements given as parameter.

###Examples

####1. Limit numbers from a range
```ts
var evenNumbers: Sequence<number> = Sequences.range(1, 5)
	.limit(3);

expect(evenNumbers.toArray()).toEqual([1, 2, 3]);
```

####2. Limit from an array
```ts
var nonEmptyStrings: Sequence<number> = Sequences.ofArray(["A", "B", "C", "D", "E"])
	.limit(2)
	
expect(nonEmptyStrings.toArray()).toEqual(["A", "B"]);
```

####3. Limit from values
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
	.limit(1)
	
expect(adults.toArray()).toEqual([bob]);
```