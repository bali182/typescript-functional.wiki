###Signature
`last(): Optional<T>`

Returns the last element in the `Stream` wrapped in an `Optional` if there is any, and an empty `Optional`, if the `Stream` is empty.

###Examples

####1. Last from a range
```ts
var one: Optional<number> = Streams.range(1, 5)
	.last();

expect(one.isPresent()).toBe(true);
expect(one.get()).toBe(5);
```

####2. Last from an array
```ts
var letterA: Optional<number> = Streams.ofArray(
	["A", "B", "C", "D", "E"]
).last()
	
expect(letterA.isPresent()).toBe(true);
expect(letterA.get()).toBe("E");
```

####3. Last from empty
```ts
var empty: Optional<string> = Streams.empty<string>().last();
expect(empty.isPresent()).toBe(false);
expect(() => empty.get()).toThrow();
```