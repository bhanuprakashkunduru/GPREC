/**
 * Q4. Separate Fruits and Vegetables 🧺
 * ------------------------------------------------------------
 * Separate the given items into two different arrays:
 *   - Fruits:   🍏 🍎 🥭 🍑
 *   - Vegetables: 🥕 🍅
 * 
 * Logic:
 *   - Define a list of items that are classified as vegetables.
 *   - Loop through the basket and, for each item, check whether it
 *     appears in the vegetable list (using a nested loop / conditionals).
 *   - Push vegetables into the vegetables array and everything else
 *     into the fruits array.
 * ------------------------------------------------------------
 */

let items = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];

// Items classified as vegetables.
let vegetableList = ["🥕", "🍅"];

let fruitBasket = [];
let vegetableBasket = [];

// TODO: Write your logic here


console.log("Fruits:  ", fruitBasket.join(" "));
console.log("Vegetables:", vegetableBasket.join(" "));

// Expected output:
// Fruits:   🍏 🍎 🥭 🍑
// Vegetables: 🥕 🍅
