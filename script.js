let num1 = 10
let num2 = 5 

console.log(num1 + num2)
console.log(num1 - num2)
console.log(num1 * num2)
console.log(num1 / num2)
console.log(num1 % num2)



let age = 16

if (age >= 18) {
    console.log("თქვენ ზრდასრული ხართ")
} else {
    console.log("თქვენ არასრულწლოვანი ხართ")
}



let score = 85

if (score >= 90 && score <= 100) {
    console.log("A")
} else if (score >= 80 && score <= 89) {
    console.log("B")
} else if (score >= 70 && score <= 79) {
    console.log("C")
} else {
    console.log("F")
}



let price = 15;
let quantity = 10;
let total = price * quantity;

if (total > 100) {
  total = total - total * 0.1;
}

console.log(`პროდუქტის საერთო ფასი არის ${total} ლარი`);



let a = 5;
let b = -2;
let c = 10;

console.log("სამივე დადებითია?", a > 0 && b > 0 && c > 0);
console.log("ერთ-ერთი უარყოფითია?", a < 0 || b < 0 || c < 0);



let username = "nika";
let password = "12345";

let correctUser = "nika";
let correctPass = "12345";

if (username === correctUser && password === correctPass) {
  console.log("შესვლა წარმატებით დასრულდა");
} else {
  console.log("შესვლა ვერ მოხერხდა");
}



let celsius = 20;

if (celsius < 15) {
  console.log("cold");
} else if (celsius >= 15 && celsius <= 25) {
  console.log("warm");
} else {
  console.log("hot");
}

let fahrenheit = celsius * 9 / 5 + 32;
console.log(`${celsius}°C is equal to ${fahrenheit}°F`);