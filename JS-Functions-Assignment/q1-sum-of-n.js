/**
 * Q1. Sum of First N Natural Numbers 🔢
 * ------------------------------------------------------------
 * Write a function sumOfN(n) that returns the sum of all natural
 * numbers from 1 to n.
 * 
 * Example:
 *   sumOfN(5) => 1 + 2 + 3 + 4 + 5 = 15
 *   sumOfN(10) => 55
 * 
 * Logic:
 *   - Initialize a variable `sum` to 0.
 *   - Loop from 1 to n (inclusive), adding each number to `sum`.
 *   - Return `sum`.
 * ------------------------------------------------------------
 */

// TODO: Write the sumOfN function here

function sumOfN(n) {
    // Write your logic here
    let sum=0;
    for(let i=1;i<=n;i++)
    {
        sum+=i;
    }
    return sum;
}

// Test cases
console.log("Sum of 1 to 5:", sumOfN(5));
// Expected output: Sum of 1 to 5: 15

console.log("Sum of 1 to 10:", sumOfN(10));
// Expected output: Sum of 1 to 10: 55

console.log("Sum of 1 to 100:", sumOfN(100));
// Expected output: Sum of 1 to 100: 5050
