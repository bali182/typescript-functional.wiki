###Signature
`tail(): Sequence<T>`

Returns a new `Sequence`, which contains all the elements of the original, except the first one.

###Examples

####1. Tail of a range
```ts
var tailOfRange: Sequence<number> = Sequences.range(1, 5)
	.tail();

expect(tailOfRange.toArray()).toEqual([2, 3, 4, 5]);
```

####2. Tail of tail of array twice
```ts
var tailOfTailOfStrings: Sequence<number> = Sequences.ofArray([
	"A", "B", "C", "D", "E"
]).tail().tail();
	
expect(tailOfTailOfStrings.toArray()).toEqual(["C", "D", "E"]);
```

####3. Tail of people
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
	.tail();
	
expect(adults.toArray()).toEqual([katy, george, alice]);
```