// Challenge 3: Even or Odd Checker

let evenCount = 0;
let oddCount = 0;

for (let number = 1; number <= 20; number++) {
    if (number % 2 === 0) {
    console.log(number + " is even");
    evenCount++;
    } else {
    console.log(number + " is odd");
    oddCount++;
    }
}
console.log("");

console.log("Total even numbers between 1 and 20:", evenCount);
console.log("Total odd numbers between 1 and 20:", oddCount);

