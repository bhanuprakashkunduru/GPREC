/**
 * Q1. Book Details Object 📖
 * ------------------------------------------------------------
 * Create an object `book` with the following properties:
 *   - title (string)
 *   - author (string)
 *   - year (number)
 *   - price (number)
 * 
 * Write a function getBookDetails(book) that takes a book object
 * and returns a formatted string containing all its details.
 * 
 * Example:
 *   const book = {
 *     title: "JavaScript: The Good Parts",
 *     author: "Douglas Crockford",
 *     year: 2008,
 *     price: 299
 *   };
 *   getBookDetails(book)
 *   // => "Title: JavaScript: The Good Parts | Author: Douglas Crockford | Year: 2008 | Price: ₹299"
 * 
 * Logic:
 *   - Access object properties using dot notation (book.title)
 *     or bracket notation (book["title"]).
 *   - Combine the property values into one descriptive string.
 *   - Return the formatted string.
 * ------------------------------------------------------------
 */

// TODO: Write the getBookDetails function here

function getBookDetails(book) {
    // Write your logic here
    ({ title,author,year,price } = book);
    let details=`Title: ${title} | Author: ${author} | Year: ${year} | Price: ${price}`
    return details;
}

// Test cases
const book1 = {
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    year: 2008,
    price: 299
};
console.log("Book details:", getBookDetails(book1));
// Expected output: Book details: Title: JavaScript: The Good Parts | Author: Douglas Crockford | Year: 2008 | Price: ₹299

const book2 = {
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
    price: 450
};
console.log("Book details:", getBookDetails(book2));
// Expected output: Book details: Title: Clean Code | Author: Robert C. Martin | Year: 2008 | Price: ₹450
