console.log("Total price");

let phones = 30;
let price = 119.95;
let tax_rate = 5 / 100; // исто што и 0.05

let subtotal = phones * price;
let sum = subtotal + subtotal * tax_rate;

console.log(sum); // 3778.425