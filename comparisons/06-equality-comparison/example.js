// comparing two primitives

// strict equality
console.log("hey!" === "hey!");
console.log(5 === "5");

// loose equality
console.log(5 == "5");

// comparing non-primitives such as arrays
console.log([6, 7, 8] === [6, 7, 8]);
// this doesn't go quite as we may have imagined - https://stackoverflow.com/questions/21488340/object-and-primitive-type-equality

// NOTE: how could you check if two arrays contain the same thing?
// you could do it manually (how?) or use a tool from the Node library https://www.geeksforgeeks.org/node-js/node-js-util-isdeepstrictequal-method/
