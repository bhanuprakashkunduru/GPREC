/**
 * Q3. Fibonacci Series 🌀
 * ------------------------------------------------------------
 * Write a function fibonacciSeries(n) that returns an array containing
 * the first n numbers of the Fibonacci series.
 * 
 * The Fibonacci series starts with 0 and 1, and each subsequent
 * number is the sum of the previous two numbers:
 *   0, 1, 1, 2, 3, 5, 8, 13, 21, ...
 * 
 * Examples:
 *   fibonacciSeries(5) => [0, 1, 1, 2, 3]
 *   fibonacciSeries(10) => [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
 * 
 * Logic:
 *   - Handle edge cases: if n <= 0 return [], if n === 1 return [0].
 *   - Start the series with [0, 1].
 *   - Loop from 2 to n-1, pushing the sum of the last two elements.
 *   - Return the series array.
 * ------------------------------------------------------------
 */

// TODO: Write the fibonacciSeries function here

function fibonacciSeries(n) {
    // Write your logic here
    let series=[];
    a=0,b=1;
    series=[a,b];
    for(let i=2;i<n;i++)
    {
        let c=a+b;
        series.push(c);
        a=b;
        b=c;
    }
    return series;
}

// Test cases
console.log("Fibonacci series of 5 terms:", fibonacciSeries(5).join(", "));
// Expected output: Fibonacci series of 5 terms: 0, 1, 1, 2, 3

console.log("Fibonacci series of 10 terms:", fibonacciSeries(10).join(", "));
// Expected output: Fibonacci series of 10 terms: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
