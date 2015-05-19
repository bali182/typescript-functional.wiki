###Signature
`head(): Optional<T>`

Returns the first element in the `Stream` wrapped in an `Optional` if there is any, and an empty `Optional`, if the `Stream` is empty.

###Examples

####1. Head from a range
```ts
var one: Optional<number> = Streams.range(1, 5)
	.head();

expect(one.isPresent()).toBe(true);
expect(one.get()).toBe(1);
```

####2. Head from an array
```ts
var letterA: Optional<number> = Streams.ofArray(["A", "B", "C", "D", "E"])
	.head()
	
expect(letterA.isPresent()).toBe(true);
expect(letterA.get()).toBe("A");
```

####3. Head of empty
```ts
var empty: Optional<string> = Streams.empty<string>().head();
expect(empty.isPresent()).toBe(false);
expect(() => empty.get()).toThrow();
```