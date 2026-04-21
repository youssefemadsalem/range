//Implementation with Iterators
function range(start, end, step = 1) {
  let current = start;

  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      if (current < end) {
        const value = current;
        current += step;
        return { value: value, done: false };
      }
      return { value: undefined, done: true };
    },
  };
}

// Implementation with a function generator
function* rangeGenerator(start, end, step = 1) {
  for (let i = start; i < end; i += step) {
    yield i;
  }
}

console.log("--- Iterator ---");
const it = range(1, 5, 1);
console.log(it.next());
console.log([...range(1, 5, 1)]);

console.log("\n--- Generator ---");
for (const val of rangeGenerator(0, 10, 2)) {
  console.log(val);
}
