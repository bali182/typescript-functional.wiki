#Getting started
 - Clone the repository: `git clone https://github.com/bali182/typescript-functional`
 - Install Node and NPM if you haven't done so already
 - Navigate to the folder of the cloned repo
 - Install dependecies: `npm install`
 - Run build: `npm run build`
 - Tun tests: `npm test`

#Method reference

##Sequences
Provides static factory methods for creating sequences.

- `static ofIterator(iterator)` - Constructs a sequence based on an iterator.
- `static ofArray(array)` - Constructs a sequence based on an array.
- `static ofValue(value)` - Constructs a sequence based on a single value.
- `static ofValues(...values)` - Constructs a sequence based on the variadic arguments array.
- `static generate(supplier)` - Constructs an endless sequence, which uses the generator function, to supply its next element
- `static repeat(value)` - Constructs a sequence, which endlessly repeats the given value.
- `static range(from, to, delta = 1)` - Constructs a numeric sequence, which will cover the given range, `from` and `to` inclusive. Step is the given `delta`.
- `static concatenate(...sequences)` - Concatenates the given sequences, into a single, flat sequence.
- `static empty()` - Constructs an empty sequence, which emits no elements.

##Sequence
Interface, providing the basic methods, to comfortably work on data sequences, functional-style.

- `all(predicate)` - Returns true, if all the elements in the stream matches the given predicate. 
- `any(predicate)` - Returns true, if any of the elements in the stream matches the given predicate.
- `at(index)` - Returns the element at the given index, wrapped in an Optional. Empty Optional, if the index is out of range.
- `append(seqence)` - Returns a new sequence, which is the concatenation of the sequence, this method was called on, and the parameter.
- `average(toNumber)` - First maps the Sequence to numeric values, then returns the average of the mapped results.
- `collect(collector)` - Performs a collecting on the Sequence. More about this in the Collectors section.
- `count()` - Returns the amount of elements in the Sequence.
- `filter(predicate)` - Creates a new Sequence, which only contains the elements, for which the predicate function returns true.
- `findFirst(predicate)` - Returns the first element, that matches the given predicate, wrapped in an Optiona, or empty Optional, if none match.
- `findLast(predicate)` - Returns the last element, that matches the given predicate, wrapped in an Optiona, or empty Optional, if none match.
- `flatten(toSequenceMapper)` - Takes a function, which maps the elements of the Sequence to a Sequence of any type, and concatenates these returned Sequences into a single one. 
- `fold(reducer, initial)` - Performs a folding operation on this sequence. The reducer method gets called with each element, and the accumulated result of the reducer, starting with the initial value.
- `forEach(consumer)` - Passes each element in the Sequence to a consumer function.
- `head()` - Returns an Optional, which contains the first element of the Sequence, or is absent, if the Sequence was empty.
- `isConsumed()` - Returns, if the sequence was iterated (consumed) or not.
- `iterator()` - Returns a simplified, iterator form of this sequence.
- `last()` - Returns an Optional, which contains the last element of the Sequence, or is absent, if the Sequence wa empty.
- `limit(n)` - Creates a new Sequence, which will contain maximum n elements.
- `map(mapper)` - Creates a new Sequence, which maps each element in the Sequence to the return value of the mapper function.
- `max(comparator)` - Returns the maximum value in the Sequence, according to the given comparator.
- `min(comparator)` - Returns the minimum value in the Sequence, according to the given comparator.
- `partition(partitionSize)` - Return a sequence of sequences, where each sequence in the root sequence have at most `partitionSize` elements
- `peek(consumer)` - When iterated, the given function will be executed on each element, that this sequence emits.
- `reduce(reducer)` - Reduces the Sequence to a single element.
- `skip(n)` - Creates a new Sequence, which will skip n elements.
- `skipWhile(predicate)` - Returns a sequence, which will not contain the first elements of the original sequence, which match the given predicate.
- `sum(toNumber)` - First maps the Sequence to numeric values, then returns the sum of the mapped results.
- `tail()` - Returns a new Sequence, which contains all the elements in the original Sequence, except the very first one.
- `takeWhile(predicate)` - Returns the first elements of the sequence, matching the given predicate.
- `toArray()` - Puts all the elements in the Sequence to an array, and returns it.
- `zip(biFunction)` - Merges 2 Sequences into a single one, using the 2 argument function. 

##Optional
Utility class, for wraping data, that might not be there. Implements the `Sequence` interface.

- `isPresent()` - Returns true, if the `Optional` has a non-`null` and non-`undefined` value.
- `isAbsent()` - Returns true, if the `Optional` has a `null` or `undefined`.
- `get()` - Returns the wrapped value, if `#isPresent()` is `true`, throws an `Error` otherwise.
- `getOr(fallback)` - Returns the wrapped value, if present, the `fallback` value otherwise.
- `getOrUndefined()` - Returns the wrapped value, if present, `undefined` otherwise.
- `getOrNull()` - Returns the wrapped value, if present, `null` otherwise.
- `getOrThrow(error)` - Returns the wrapped value, if present, throws the given `Error` otherwise.
- `static of(input)` - Creates an Optional of a non-`null` value. Throws an `Error`, if `null` or `undefined` is given.
- `static ofNullable(input)` - Creates an Optional of a possible `null` or `undefined` value.
- `static empty()` - Creates an empty optional.

##Iterator
Simple, which supplies subsequent elements of a sequence of data.

- `next()` - The next element, if any, throw an `Error` if there are no more elements.
- `hasNext()` - Returns, if there are any next elements.

##Collector
Helps performing a special reduction (or with other words, folding), on a Sequence.
- `initial()` - Supplies the initial data.
- `accumulate(accumulated, next)` - Accumulates each new element.
- `finish(accumulated)` - Returns the finished data.
