// using global variables inside functions

let country = "United Kingdom";

// we expect this function to update the above `country` variable to "Switzerland"
function goOnHoliday() {
  country = "Switzerland";
}

goOnHoliday();

console.log(country);
