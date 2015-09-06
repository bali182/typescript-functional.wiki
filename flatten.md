###Signature
`flatten<R>(streamify: (input: T) => Sequence<R>): Sequence<R>;`

Returns a new `Sequence`, which first uses the `streamify` function on all elements to transform them to `Sequence`s, then concatenates those streams together.

###Examples

####1. Concatenating array of arrays
```ts
var array: Array<Array<string>> = [
	["A", "B"],
	["C"],
	["D", "E"],
];
var original: Sequence<Array<string>> = Sequences.ofArray(array);
var flattened: Sequence<string> = original.flatten(array => Sequences.ofArray(array));

expect(flattened.toArray()).toEqual(["A", "B", "C", "D", "E"]);
```

####2. Put all the children in a single Sequence
```ts
var people: { name: string, children: Array<string> } = [
	{name : "Bob", children: ["Robert", "Amanda"]}
	{name : "Katy", children: ["George"]}
	{name : "George", children: []}
	{name : "Alice", children: ["Ed", "Nucky"]}
];

var allChildren: Sequence<string> = Arrays.stream(people)
	.flatten(person => Arrays.stream(person.children))
	
expect(allChildren.toArray()).toEqual([
	"Robert", "Amanda", "George", "Ed", "Nucky"
]);
```