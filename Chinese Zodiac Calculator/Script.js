let input = prompt("Enter a year:")
let year = parseInt(input)

let zodiacSigns = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"]

let index = (year - 4) % 12

console.log(year + " is the year of the " + zodiacSigns[index])