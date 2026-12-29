/**
 * Q3. Search for a Missing Fruit 🔎
 * ------------------------------------------------------------
 * Search for 🍇 in the fruit basket using a for loop.
 * 
 * Restrictions:
 *   - Do NOT use includes() or indexOf().
 *   - Use a plain for loop and conditional statements.
 * 
 * Logic:
 *   - Loop through every index of the array.
 *   - Compare each element with the target fruit using strict equality.
 *   - Track whether it was found and at what position.
 *   - After the loop, display availability and position.
 * ------------------------------------------------------------
 */

let fruits = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];
let target = "🍇";

let found = false;
let position = -1;

// Manual linear search using a for loop.


// TODO: Write your logic here
for(let i=0;i<fruits.length;i++){
    if(fruits[i]===target){
        found=true;
        position=i;
    }
}
    



// Display the result.
if (found) {
    console.log(`✅ ${target} is available at position ${position}.`);
} else {
    console.log(`❌ ${target} is not available in the fruit basket.`);
}

// Expected output: ❌ 🍇 is not available in the fruit basket.
