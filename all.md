###Signature
`all(predicate: (input: T) => boolean): boolean`

Returns `true`, if the `Sequence`, all the elements in the stream match the given `predicate`.

###Examples

####1. Check if all the elements are even numbers in a range.
```ts
var allEvenNumbers: boolean = Sequences.range(1, 5)
	.all(num => num % 2 == 0);

expect(hasEvenNumbers).toBe(false);
```

####2. Check if all the Strings are non-empty
```ts
var allNonEmpty: boolean = Sequences.ofArray(["A", "B", "C", "D", "E"])
	.all(str => !!str)
	
expect(hasEmptyStrings).toBe(true);
```

####2. Check if all the People are adults (over 21)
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

var allAdults: boolean = Sequences.ofValues(bob, katy, george, alice)
	.any(person => person.age > 21)
	
expect(hasYoungerThanTen).toBe(false);
```