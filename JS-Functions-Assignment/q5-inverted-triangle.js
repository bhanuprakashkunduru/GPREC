/**
 * Q5. V-Shaped Star Pattern (V) ⭐
 * ------------------------------------------------------------
 * Write a function printVPattern(rows) that prints a V-shaped
 * pattern using asterisks (*).
 *
 * The first row has one asterisk on the left and one on the right.
 * Each subsequent row increases the number of asterisks on both
 * sides by one.
 *
 * The spaces between the left and right sides decrease in
 * every row until they meet at the bottom.
 *
 * Example for rows = 5:
 *
 * *        *
 * **      **
 * ***    ***
 * ****  ****
 * **********
 *
 * Example for rows = 3:
 *
 * *    *
 * **  **
 * ******
 *
 * Logic:
 *   - Loop through each row from 1 to rows.
 *   - Print stars on the left side equal to the current row.
 *   - Print spaces between the two sides.
 *   - Print stars on the right side equal to the current row.
 *   - In the last row, print stars continuously.
 *   - Build each row as a string and print it.
 * ------------------------------------------------------------
 */

// TODO: Write the printVPattern function here

function printVPattern(rows) {
    // Write your logic here
    
    for(let i=rows;i>=1;i--){
        let row="";
        for(let star=0;star<rows-i+1;star++){
            row+="*";
        }
        for(let space=1;space<=(2*i)-2;space++){
            row+=" ";
        }
        for(let star=0;star<rows-i+1;star++){
            row+="*";
        }
        console.log(row);
    }
}

// Test cases
console.log("V Pattern of 5 rows:");
printVPattern(5);

// Expected output:
// *        *
// **      **
// ***    ***
// ****  ****
// **********

console.log("\nV Pattern of 3 rows:");
printVPattern(3);

// Expected output:
// *    *
// **  **
// ******
