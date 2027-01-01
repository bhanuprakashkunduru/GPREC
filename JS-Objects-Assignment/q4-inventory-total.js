/**
 * Q4. Inventory Total using Object.values 📦
 * ------------------------------------------------------------
 * Create an object `inventory` where keys are item names and
 * values are their quantities:
 *   - apple: 50
 *   - banana: 30
 *   - orange: 40
 * 
 * Write a function getTotalItems(inventory) that returns the sum
 * of all quantities in the inventory object using Object.values().
 * 
 * Example:
 *   const inventory = {
 *     apple: 50,
 *     banana: 30,
 *     orange: 40
 *   };
 *   getTotalItems(inventory) => 120
 * 
 * Logic:
 *   - Use Object.values(inventory) to get an array of all quantities.
 *   - Loop through the array and add each quantity to a total.
 *   - Return the total.
 * ------------------------------------------------------------
 */

// TODO: Write the getTotalItems function here

function getTotalItems(inventory) {
    // Write your logic here
    let total=0;
    let value="";
    for(let i of Object.values(inventory))
    {
        total+=i;
    }
    return total;
}

// Test cases
const inventory1 = {
    apple: 50,
    banana: 30,
    orange: 40
};
console.log("Total items:", getTotalItems(inventory1));
// Expected output: Total items: 120

const inventory2 = {
    pen: 100,
    notebook: 60,
    marker: 25
};
console.log("Total items:", getTotalItems(inventory2));
// Expected output: Total items: 185
