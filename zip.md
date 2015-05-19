###Signature
`zip<R, E>(other: Stream<R>, zipper: (first: T, second: R) => E): Stream<E>;`

Returns a new `Stream`, which merges the contents of the original `Stream` with another `Stream` using a `zipper` function.

###Examples

####1. Zip 2 string Streams
```ts
var firstNames: Stream<string> = Streams.ofValues("George", "Sarah")
var lastNames: Stream<string> = Streams.ofValues("Bush", "Johnson")
var fullNames: Stream<string> = firstNames.zip(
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

var ages: Stream<number> = Streams.ofValues(22, 20, 18, 30);
var names: Stream<string> = Streams.ofValues(
	"Bob", "Katy", "George", "Alice"
);

var people: Stream<Person> = names.zip(
	age, 
	(name, age) => new Person(name, age)
);

expect(people.map(p => p.name).toArray()).toEqual([
	"Bob", "Katy", "George", "Alice"
]);
expect(people.map(p => p.age).toArray()).toEqual([22, 20, 18, 30]);
```