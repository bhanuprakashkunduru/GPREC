/**
 * Q5. User Profile Object 👤
 * ------------------------------------------------------------
 * Create an object `user` with the following properties:
 *   - name (string)
 *   - age (number)
 *   - email (string)
 * 
 * Write a function updateUser(user) that:
 *   - Adds a new property `city` with value "Bangalore".
 *   - Updates the `age` property by adding 1 to it.
 *   - Returns the updated user object.
 * 
 * Example:
 *   const user = {
 *     name: "John",
 *     age: 25,
 *     email: "john@example.com"
 *   };
 *   updateUser(user)
 *   // => { name: "John", age: 26, email: "john@example.com", city: "Bangalore" }
 * 
 * Logic:
 *   - Add a property: user.city = "Bangalore".
 *   - Update a property: user.age = user.age + 1.
 *   - Return the updated user object.
 * ------------------------------------------------------------
 */

// TODO: Write the updateUser function here

function updateUser(user) {
    // Write your logic here
    user.city="Banglore";
    user.age=user.age+1;
    return user;
}

// Test cases
const user1 = {
    name: "John",
    age: 25,
    email: "john@example.com"
};
console.log("Updated user:", updateUser(user1));
// Expected output: Updated user: { name: 'John', age: 26, email: 'john@example.com', city: 'Bangalore' }

const user2 = {
    name: "Sarah",
    age: 30,
    email: "sarah@example.com"
};
console.log("Updated user:", updateUser(user2));
// Expected output: Updated user: { name: 'Sarah', age: 31, email: 'sarah@example.com', city: 'Bangalore' }
