const demo = document.getElementById('es6-demo');

// 1. Arrow function
const greet = name => `Hello, ${name}!`;
demo.innerHTML += `<p>${greet("Shravya")}</p>`;

// 2. let / const
let age = 20;
const pi = 3.14;
demo.innerHTML += `<p>Age: ${age}, Pi: ${pi}</p>`;

// 3. Template literals & Destructuring
const person = { firstName: "Shravya", lastName: "Shetty", age: 20 };
const { firstName, lastName, age: personAge } = person;
demo.innerHTML += `<p>${firstName} ${lastName} is ${personAge} years old.</p>`;

// 4. Spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
demo.innerHTML += `<p>Combined Array: ${combined}</p>`;

// 5. Rest operator
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
demo.innerHTML += `<p>Sum of 1,2,3,4: ${sum(1,2,3,4)}</p>`;

// 6. Promise & async/await
const fetchData = () => new Promise(resolve => setTimeout(() => resolve("Data Loaded!"), 1000));

async function loadData() {
  const data = await fetchData();
  demo.innerHTML += `<p>${data}</p>`;
}
loadData();

// 7. Optional: ES6 Module example
// Create math.js in same folder with: export const add = (a,b)=>a+b; export const multiply = (a,b)=>a*b;
import { add, multiply } from './math.js';
demo.innerHTML += `<p>Add: ${add(2,3)}</p>`;
demo.innerHTML += `<p>Multiply: ${multiply(2,3)}</p>`;