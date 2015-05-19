###Signature
`flatten<R>(streamify: (input: T) => Stream<R>): Stream<R>;`

Returns a new `Stream`, which first uses the `streamify` function on all elements to transform them to `Stream`s, then concatenates those streams together.

###Examples

####1. Concatenating array of arrays
```ts
var array: Array<Array<string>> = [
	["A", "B"],
	["C"],
	["D", "E"],
];
var original: Stream<Array<string>> = Streams.ofArray(array);
var flattened: Stream<string> = original.flatten(array => Streams.ofArray(array));

expect(flattened.toArray()).toEqual(["A", "B", "C", "D", "E"]);
```

####2. Put all the children in a single Stream
```ts
var people: { name: string, children: Array<string> } = [
	{name : "Bob", children: ["Robert", "Amanda"]}
	{name : "Katy", children: ["George"]}
	{name : "George", children: []}
	{name : "Alice", children: ["Ed", "Nucky"]}
];

var allChildren: Stream<string> = Arrays.stream(people)
	.flatten(person => Arrays.stream(person.children))
	
expect(allChildren.toArray()).toEqual([
	"Robert", "Amanda", "George", "Ed", "Nucky"
]);
```