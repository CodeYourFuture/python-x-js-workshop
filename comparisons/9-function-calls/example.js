// calling a function with variable number of arguments

function add(a, b) {
  return a + b;
}

console.log(add(7, 8));

// what happens if there's too many/too few arguments given?
console.log(add(7, 8, 1));
console.log(add(7));
