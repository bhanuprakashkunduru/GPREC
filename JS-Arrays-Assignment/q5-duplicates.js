/**
 * Q5. Find Duplicate Fruits 🔁
 * ------------------------------------------------------------
 * Given the array:
 *   let fruits = ["🍏", "🍎", "🥭", "🍏", "🍅", "🍎"];
 * 
 * Tasks:
 *   - Count the frequency of each fruit.
 *   - Display only the duplicate fruits and their counts.
 *   - Do NOT use external libraries.
 * 
 * Logic:
 *   - Use an object as a frequency map: key = fruit, value = count.
 *   - Loop through the array and increment the count for each fruit.
 *   - After counting, loop through the map and print only fruits
 *     whose count is greater than 1.
 * ------------------------------------------------------------
 */

let fruits = ["🍏", "🍎", "🥭", "🍏", "🍅", "🍎"];

// Step 1: Count the frequency of each fruit.
let frequency = {};



// TODO: Write your logic here
for(let i=0;i<fruits.length;i++)
{
  if(Object.hasOwn(frequency,fruits[i]))
  {
    frequency[fruits[i]]+=1;
  }
  else{
    frequency[fruits[i]]=1;
  }
}

for(let item in frequency)
{
    if(frequency[item]>1)
    {
        console.log(`${item} = ${frequency[item]} times`)
    }
}




// Expected output:
// 🍏 = 2 times
// 🍎 = 2 times
