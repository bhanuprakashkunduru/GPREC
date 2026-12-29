/**
 * Q2. Factorial of a Number 🧮
 * ------------------------------------------------------------
 * Write a function factorial(n) that returns the factorial of n.
 * 
 * Factorial of n = n × (n-1) × (n-2) × ... × 1
 * 
 * Examples:
 *   factorial(5) => 5 × 4 × 3 × 2 × 1 = 120
 *   factorial(0) => 1  (by convention)
 *   factorial(1) => 1
 * 
 * Logic:
 *   - Handle base cases: if n is 0 or 1, return 1.
 *   - Use a loop from 2 to n multiplying the result, OR use recursion.
 *   - Return the result.
 * ------------------------------------------------------------
 */

// TODO: Write the factorial function here

function factorial(n) {
    // Write your logic here
    let i,result=1;
    if(n===0 || n===1){
        return 1;
    }
    for(i=n;i>=1;i--){
        result*=i;
    }
    return result;
}

// Test cases
console.log("Factorial of 5:", factorial(5));
// Expected output: Factorial of 5: 120

console.log("Factorial of 0:", factorial(0));
// Expected output: Factorial of 0: 1

console.log("Factorial of 7:", factorial(7));
// Expected output: Factorial of 7: 5040
