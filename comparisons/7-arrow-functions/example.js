// arrow functions

const shoutIntro = (name, age) =>
  `MY NAME IS ${name.toUpperCase()} AND I AM ${age} YEARS OLD!!`;

console.log(shoutIntro("Rayhaan", 35));

// what about if you wanted more lines in the function?

const shoutIntro2 = (name, age) => {
  const upperName = name.toUpperCase();
  return `MY NAME IS ${upperName} AND I AM ${age} YEARS OLD!!`;
};
