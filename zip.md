###Signature
`zip<R, E>(other: Sequence<R>, zipper: (first: T, second: R) => E): Sequence<E>;`

Returns a new `Sequence`, which merges the contents of the original `Sequence` with another `Sequence` using a `zipper` function.

###Examples

####1. Zip 2 string Sequences
```ts
var firstNames: Sequence<string> = Sequences.ofValues("George", "Sarah")
var lastNames: Sequence<string> = Sequences.ofValues("Bush", "Johnson")
var fullNames: Sequence<string> = firstNames.zip(
	lastNames, 
	(first, last) => first + " " + last
);

expect(fullNames.toArray()).toEqual(["George Bush", "Sarah Johnson"]);
```

####2. Zip using object creation
```ts
class Person {
	public name: String
	public age: number
	
	constructor(name: String, age: number) {
		this.name = name;
		this.age = age;
	}
}

var ages: Sequence<number> = Sequences.ofValues(22, 20, 18, 30);
var names: Sequence<string> = Sequences.ofValues(
	"Bob", "Katy", "George", "Alice"
);

var people: Sequence<Person> = names.zip(
	age, 
	(name, age) => new Person(name, age)
);

expect(people.map(p => p.name).toArray()).toEqual([
	"Bob", "Katy", "George", "Alice"
]);
expect(people.map(p => p.age).toArray()).toEqual([22, 20, 18, 30]);
```