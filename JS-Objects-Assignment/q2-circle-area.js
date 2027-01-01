/**
 * Q2. Circle Object with Method ⭕
 * ------------------------------------------------------------
 * Create an object `circle` with the following:
 *   - A property `radius` (number).
 *   - A method `getArea()` that returns the area of the circle
 *     using the `this` keyword to access the radius.
 * 
 * Area of a circle = π × radius²  (use π = 3.14)
 * 
 * Example:
 *   const circle = {
 *     radius: 5,
 *     getArea() {
 *       return 3.14 * this.radius * this.radius;
 *     }
 *   };
 *   circle.getArea() => 78.5
 * 
 * Logic:
 *   - Define the object with a radius property and a getArea method.
 *   - Inside the method, use `this.radius` to refer to the object's
 *     own radius property.
 *   - Calculate and return 3.14 * radius * radius.
 * ------------------------------------------------------------
 */

// TODO: Write the circle object here

const circle = {
    radius: 0,
    getArea() {
        // Write your logic here
        let area=Math.round(Math.PI*this.radius*this.radius*100)/100;
        return area;
    }
};

// Test cases
circle.radius = 5;
console.log("Area of circle with radius 5:", circle.getArea());
// Expected output: Area of circle with radius 5: 78.5

circle.radius = 10;
console.log("Area of circle with radius 10:", circle.getArea());
// Expected output: Area of circle with radius 10: 314
