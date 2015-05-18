##Stream.filter()
###Signature
`filter(predicate: (input: T) => boolean): Stream<T>`

Returns a new `Stream`, which will only contain the elements, for wich the parameter function `predicate` returns `true`.

###Examples

####1. Finding even numbers in a range
```ts
Stream<number> evenNumbers = Streams.range(0, 10)
	.filter(num => num % 2 === 0)
	.toArray();

expect(evenNumbers).toEqual([0, 2, 4, 6, 8, 10]);
```

####2. Finding non-empty Strings
```ts
Stream<number> nonEmptyStrings = Streams.ofValues("A", "B", "", undefined, "C")
	.filter(str => !!(str))
	.toArray();
	
expect(nonEmptyStrings).toEqual(["A", "B", "C"]);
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

Stream<Person> adults = Streams.ofValues(bob, katy, george, alice)
	.filter(person => person.age >= 21)
	.toArray();
	
expect(adults).toEqual([bob, alice]);
```