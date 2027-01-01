/**
 * Q3. Nested Object - Employee Location 🏢
 * ------------------------------------------------------------
 * Create an object `employee` with nested properties:
 *   - name (string)
 *   - department (object) with:
 *       - name (string)
 *       - location (string)
 *   - salary (number)
 * 
 * Write a function getEmployeeLocation(employee) that takes the
 * employee object and returns the location of the department.
 * 
 * Example:
 *   const employee = {
 *     name: "Alice",
 *     department: {
 *       name: "Engineering",
 *       location: "Building A, Floor 3"
 *     },
 *     salary: 75000
 *   };
 *   getEmployeeLocation(employee) => "Building A, Floor 3"
 * 
 * Logic:
 *   - Access the nested property using dot chaining:
 *     employee.department.location.
 *   - Return the location string.
 * ------------------------------------------------------------
 */

// TODO: Write the getEmployeeLocation function here

function getEmployeeLocation(employee) {
    // Write your logic here
    let location=employee.department.location;
    return location;
}

// Test cases
const employee1 = {
    name: "Alice",
    department: {
        name: "Engineering",
        location: "Building A, Floor 3"
    },
    salary: 75000
};
console.log("Employee location:", getEmployeeLocation(employee1));
// Expected output: Employee location: Building A, Floor 3

const employee2 = {
    name: "Bob",
    department: {
        name: "Marketing",
        location: "Building B, Floor 1"
    },
    salary: 60000
};
console.log("Employee location:", getEmployeeLocation(employee2));
// Expected output: Employee location: Building B, Floor 1
