const balance = 1000; // hardcoded account money

function atm(amount) {
  if (amount > balance) {
    return "Not enough money";
  }
  const moneyLeft = balance - amount;
  return `You withdrew ${amount}. Money left: ${moneyLeft}`;
}

console.log(atm(200));  // You withdrew 200. Money left: 800
console.log(atm(1500)); // Not enough money