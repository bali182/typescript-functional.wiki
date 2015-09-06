###Signature
`any(predicate: (input: T) => boolean): boolean`

Returns `true`, if the `Sequence`, contains any elements, that matches the given `predicate`.

###Examples

####1. Check if there are any even numbers in a range.
```ts
var hasEvenNumbers: boolean = Sequences.range(1, 5)
	.any(num => num % 2 == 0);

expect(hasEvenNumbers).toBe(true);
```

####2. Check if there are any empty Strings in an array
```ts
var hasEmptyStrings: boolean = Sequences.ofArray(["A", "B", "C", "D", "E"])
	.any(str => !str)
	
expect(hasEmptyStrings).toBe(false);
```

####2. Check if people have any adults (older than 21)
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

var hasAdults: boolean = Sequences.ofValues(bob, katy, george, alice)
	.any(person => person.age > 21)
	
expect(hasYoungerThanTen).toBe(false);
```