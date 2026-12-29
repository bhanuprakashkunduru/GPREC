/**
 * Q2. Binary Search – Find the Fruit 🔍
 * ------------------------------------------------------------
 * Search for 🍅 using the Binary Search algorithm.
 * 
 * IMPORTANT: Binary search only works on a SORTED array.
 * Since emojis have no natural alphabetical order, we first define
 * a consistent fruit order, sort the basket accordingly, then apply
 * binary search manually.
 * 
 * Logic:
 *   1. Define a fixed order for all possible fruits.
 *   2. Sort the basket according to that order.
 *   3. Repeatedly find the middle element, compare it with the target,
 *      and eliminate the half that cannot contain the target.
 *   4. Return the index if found, otherwise -1.
 * ------------------------------------------------------------
 */

let fruits = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];
let target = "🍅";

// 1. Define a consistent fruit order (lowest to highest).
let fruitOrder = ["🍏", "🍎", "🍅", "🍑", "🥕", "🥭"];

// Build a lookup map: fruit -> its rank in the defined order.
let orderMap = {};
for (let i = 0; i < fruitOrder.length; i++) {
    orderMap[fruitOrder[i]] = i;
}

// 2. Sort the basket according to the defined order (copy, don't mutate original).
let sortedFruits = [...fruits].sort(function (a, b) {
    return orderMap[a] - orderMap[b];
});

console.log("Sorted basket:", sortedFruits.join(" "));


// TODO: Write your logic here



// 4. Display the result.
if (foundIndex !== -1) {
    console.log(`✅ ${target} found at index ${foundIndex} in the sorted basket.`);
} else {
    console.log(`❌ ${target} not found. Index: -1`);
}

// Expected output (with the order above):
// Sorted basket: 🍏 🍎 🍅 🍑 🥕 🥭
// ✅ 🍅 found at index 2 in the sorted basket.
