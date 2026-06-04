// 1. Introduction to JavaScript
// addMarks(a, b, c, d,...copy);
let names = ["ali", "awad", "john"];
let teachersData = {
  teacherName: "Hamid",
  Score: [20, 10, 30],
  age: 50,
  address: {
    street: "street 1",
    // city: "Islamabad",
  },
};

console.log("Nullish coaleasing", teachersData?.address?.city ?? "lahore");

let studentsMarks = {
  name: "ali",
  marks: [20, 10, 30],
  age: 40,
};
const newCombinedObjects = {
  teacherName: "Owais",
  ...studentsMarks,
};

if (a == 10 || b == 15) {
}

// console.log(newCombinedObjects);

// const original = [1, 2, 3];
// const copy = [...original, 4]; // [1, 2, 3]

// console.log(copy);
// console.log("marks are ", marksAre);

// console.log(names[2]);

// for (let i = 0; i < 10; i++) {
//   console.log(i++);
// }
// let a = 10;
// let b = 20;
// const result = 50;

// function addMarks(a, b, result) {
//   const result = a + b;
//   this.result;

//   return result;
// }

// 6. Objects
// Object creation
// Object properties
// Object methods
// this keywordß
// Object freezing/sealing
// Property descriptors

// 7. Arrays
// Creating arrays
// Array methods
// push
// pop
// shift
// unshift
// slice
// splice
// Iteration methods
// forEach
// map
// filter
// reduce
// find
// some
// every
// Array destructuring
// Multidimensional arrays

// 8. Strings
// String methods
// Template literals
// String interpolation
// String searching
// String manipulation

// 10. Dates and Time
// Date object
// Date methods
// Formatting dates
// Timestamps
// 11. Error Handling
// Errors
// try
// catch
// finally
// throw
// Custom errors
// 12. DOM (Document Object Model)
// DOM introduction
// Selecting elements
// Traversing DOM
// Creating elements
// Updating elements
// Removing elements
// Manipulating attributes
// Manipulating classes
// DOM performance basics
// 13. Events
// Event handling
// Event listeners
// Event object
// Event bubbling
// Event capturing
// Event delegation
// Form events
// Keyboard events
// Mouse events
// 14. Asynchronous JavaScript
// Synchronous vs asynchronous
// Web APIs
// Callback queue
// Event loop
// Call stack revisited
// Callbacks
// Callback hell
// Promises
// Promise chaining
// Promise methods
// Async/Await
// Error handling in async code
// 15. Advanced JavaScript
// Closures
// Prototype
// Prototype chain
// Constructor functions
// Classes
// Inheritance
// Encapsulation
// Polymorphism
// Static methods
// Private fields
// 16. Modules
// Why modules?
// Export
// Import
// Named exports
// Default exports
// Module organization
// 17. Collections
// Set
// Map
// WeakSet
// WeakMap
// 18. Iterators and Generators
// Iterables
// Iterators
// Generator functions
// yield
// 19. Memory Management
// Stack memory
// Heap memory
// Garbage collection
// Memory leaks
// 20. Browser APIs
// Local Storage
// Session Storage
// Cookies
// Fetch API
// Geolocation API
// History API
// Clipboard API
// Web Workers
// 21. Networking
// HTTP basics
// REST APIs
// JSON
// AJAX
// Fetch API
// CORS
// Authentication basics
// WebSockets
// 22. JavaScript Design Patterns
// Module Pattern
// Singconston Pattern
// Factory Pattern
// Observer Pattern
// Strategy Pattern
// MVC basics
// 23. Testing
// Unit testing
// Integration testing
// Mocking
// Assertions
// Test-driven development (TDD)
// 24. JavaScript Runtime Deep Dive
// Event loop internals
// Microtasks
// Macrotasks
// Rendering pipeline
// Execution phases
// 25. Modern JavaScript Features (ES6+)
// Let and Const
// Arrow functions
// Template literals
// Destructuring
// Spread and Rest
// Modules
// Classes
// Promises
// Async/Await
// Optional chaining
// Nullish coalescing
// Dynamic imports
// 26. JavaScript Ecosystem
// Package managers
// npm
// Yarn
// Bundlers
// Webpack
// Vite
// Linting
// ESLint
// Formatting
// Prettier
// 27. Frameworks & Libraries (After Mastering JavaScript)
// React
// Vue.js
// Angular
// Next.js
// Express.js
