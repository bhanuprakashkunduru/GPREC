/**
 * Q1. Reverse the Fruit Basket 🔄
 * ------------------------------------------------------------
 * Reverse the given array WITHOUT using the built-in reverse() method.
 * 
 * Logic:
 *   - Use two pointers: one at the start and one at the end.
 *   - Swap the elements at these pointers.
 *   - Move the pointers toward each other until they meet in the middle.
 *   - This reverses the array in-place.
 * ------------------------------------------------------------
 */

let fruits = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];

console.log("Original basket:", fruits.join(" "));







// Initialize two pointers
// TODO: Write your logic here
let i=0,j=fruits.length-1;
while(i<j){
let temp=fruits[i];
fruits[i]=fruits[j];
fruits[j]=temp;
i+=1;
j-=1;
}


console.log("Reversed basket:", fruits.join(" "));

// Expected output: 🍑 🍅 🥭 🍎 🍏 🥕
