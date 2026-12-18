// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

const isEvenFriends = friends % 2 === 0;
const isExactSplit = leftover === 0;
const canPay = wallet >= share && bill > 0;

console.log("share:", share);
console.log("leftover:", leftover);
console.log("even friends:", isEvenFriends);
console.log("exact split:", isExactSplit);
console.log("can pay:", canPay);

console.log(Number("ten"));
// Number("ten") returns NaN because "ten" cannot be converted into a valid number.






share: 21
leftover: 3
even friends: true
exact split: false
can pay: true
NaN
