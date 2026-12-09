// accessing a key in an object

const cat = { name: "Bolin", age: 6, colour: "black" };

console.log(cat.name);

// what about a key that doesn't exist? What happens?

console.log(cat.surname);

// We can then do something like...
if (cat.surname) {
  console.log(`The cat has a full name! ${cat.name} ${cat.surname}`);
} else {
  console.log(`Alas, the cat only has one name: ${cat.name}`);
}
