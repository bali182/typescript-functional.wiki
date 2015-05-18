Welcome to the wiki!

##Stream method reference

- `forEach(consumer)` - Passes each element in the Stream to a consumer function.
- `map(mapper)` - Creates a new Stream, which maps each element in the Stream to the return value of the mapper function.
- `filter(predicate)` - Creates a new Stream, which only contains the elements, for which the predicate function returns true.
- `limit(n)` - Creates a new Stream, which will contain maximum n elements.
- `skip(n)` - Creates a new Stream, which will skip n elements.
- `all(predicate)` - Returns true, if all the elements in the stream matches the given predicate. 
- `any()` - Returns true, if any of the elements in the stream matches the given predicate.
- `reduce(reducer, ?initial)` - Reduces the Stream to a single element.
- `head()` - Returns an Optional, which contains the first element of the Stream, or is absent, if the Stream was empty.
- `tail()` - Returns a new Stream, which contains all the elements in the original Stream, except the very first one.
- `last()` - Returns an Optional, which contains the last element of the Stream, or is absent, if the Stream wa empty.
- `collect(collector)` - Performs a collecting on the Stream. More about this in the Collectors section.
- `min(comparator)` - Returns the minimum value in the Stream, according to the given comparator.
- `max()` - Returns the maximum value in the Stream, according to the given comparator.
- `average(toNumber)` - First maps the Stream to numeric values, then returns the average of the mapped results.
- `sum(toNumber)` - First maps the Stream to numeric values, then returns the sum of the mapped results.
- `count()` - Returns the amount of elements in the Stream.
- `toArray()` - Puts all the elements in the Stream to an array, and returns it.
- `zip(biFunction)` - Merges 2 Streams into a single one, using the 2 argument function. 
- `flatten(toStreamMapper)` - Takes a function, which maps the elements of the Stream to a Stream of any type, and concatenates these returned Streams into a single one. 
