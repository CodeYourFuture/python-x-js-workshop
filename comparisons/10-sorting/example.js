// 1 - sorting an array of numbers in descending order

const nums = [5, 11, 19, 2, -4, 2];
nums.sort((a, b) => b - a);
console.log(nums);

// 2 - sorting an array of strings by their length

const names = ["Liam", "Poonam", "Jemima", "Tavie", "Lucille"];
names.sort((nameA, nameB) => nameA.length - nameB.length);
console.log(names);
