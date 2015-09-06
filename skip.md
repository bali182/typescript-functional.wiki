###Signature
`skip(amount: number): Sequence<T>`

Returns a new `Sequence`, which skips the `amount` of elements given as parameter.

###Examples

####1. Skipping numbers from a range
```ts
var evenNumbers: Sequence<number> = Sequences.range(1, 5)
	.skip(2);

expect(evenNumbers.toArray()).toEqual([3, 4, 5]);
```

####2. Skipping from an array
```ts
var nonEmptyStrings: Sequence<number> = Sequences.ofArray([
	"A", "B", "C", "D", "E"
]).skip(3)
	
expect(nonEmptyStrings.toArray()).toEqual(["D", "E"]);
```

####3. Skipping from values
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
	.skip(1)
	
expect(adults.toArray()).toEqual([katy, george, alice]);
```