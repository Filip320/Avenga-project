// 1 human year = 7 dog years
function humanToDogAge(humanYears) {
  return humanYears * 7;
}

// Bonus: dog to human conversion
function dogToHumanAge(dogYears) {
  return dogYears / 7;
}

console.log(humanToDogAge(3));  // 21
console.log(dogToHumanAge(21)); // 3

// Or one function that handles both directions:
function convertAge(age, direction) {
  if (direction === "humanToDog") {
    return age * 7;
  } else if (direction === "dogToHuman") {
    return age / 7;
  }
  return "Invalid direction. Use 'humanToDog' or 'dogToHuman'.";
}

console.log(convertAge(5, "humanToDog")); // 35
console.log(convertAge(35, "dogToHuman")); // 5