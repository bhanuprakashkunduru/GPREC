/**
 * Q4. Hollow Square Pattern □
 * ------------------------------------------------------------
 * Write a function printHollowSquare(size) that prints a hollow
 * square of the given size using asterisks (*).
 * 
 * The border of the square is made of *, and the inside is empty
 * (filled with spaces).
 * 
 * Example for size = 5:
// Hollow square of size 5:
// 🍏 🍏 🍏 🍏 🍏
// 🍏           🍏
// 🍏           🍏
// 🍏           🍏
// 🍏 🍏 🍏 🍏 🍏


//  * Example for size = 3:
// Hollow square of size 3:
// 🍏 🍏 🍏
// 🍏     🍏
// 🍏 🍏 🍏 
 * Logic:
 *   - Loop through each row from 0 to size-1.
 *   - For the first and last row, print size asterisks.
 *   - For middle rows, print * at the start and end, with spaces
 *     in between.
 *   - Build each row as a string and print it.
 * ------------------------------------------------------------
 */

// TODO: Write the printHollowSquare function here

function printHollowSquare(size) {
    // Write your logic here
    let row = "";
    for (let i = 0; i < size; i++) {
        if (i == 0 || i == size - 1) {
                for (let k = 0; k < size; k++) {
                    row += "🍏";
                }
                console.log(row);
                row = "";
            }
        else{
        for (let j = 0; j < size; j++) {
            
            if (j === 0 || j === size - 1) {
                row += "🍏 ";
            }
            else{
                row+="  ";
            }
        }
        console.log(row);
        row="";
    }
    }

}

// Test cases
console.log("Hollow square of size 5:");
printHollowSquare(5);
// Hollow square of size 5:
// 🍏 🍏 🍏 🍏 🍏
// 🍏           🍏
// 🍏           🍏
// 🍏           🍏
// 🍏 🍏 🍏 🍏 🍏




console.log("\nHollow square of size 3:");
printHollowSquare(3);
// Hollow square of size 3:
// 🍏 🍏 🍏
// 🍏     🍏
// 🍏 🍏 🍏
