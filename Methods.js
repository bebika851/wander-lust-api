const num = [1, 2, 3, 4, 5];
const double = num.map((number) => number * 2);
console.log("double: ", double);
console.log("num: ", num);

const fruits = ["apple", "banana", "grape", "kiwi"];
const filteredFruits = fruits.filter((fruit) => fruit.length > 4);
console.log("filteredFruits: ", filteredFruits);

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 },
];
const user = users.find((user) => user.name === "Bob");
console.log("users:", user);

const tasks = [
  { id: 1, title: "Task 1", completed: true },
  { id: 2, title: "Task 2", completed: false },
  { id: 3, title: "Task 3", completed: true },
];

const index = tasks.findIndex((task) => task.id === 2);

console.log("index: ", index);

//for each do somethingfor each item

const hobby = ["travelling", "dancing", "sketching"];

hobby.forEach((hobbies) => {
  console.log("hobbies: ", hobbies);
});

//some
const assignments = [
  { id: 1, title: "Assignment 1", completed: true },
  { id: 2, title: "Assignment 2", completed: false },
  { id: 3, title: "Assignment 3", completed: true },
];
const hasCompletedAssignments = assignments.some(
  (assignment) => assignment.completed === true,
);
console.log("hasCompletedAssignments: ", hasCompletedAssignments);

const designs = [{ completed: true }, { completed: true }, { completed: true }];
const allCompleted = designs.every((design) => design.completed);
console.log("allCompleted: ", allCompleted);

//reduce
//reduce takes an array and combines it into one final value.

const expenses = [100, 200, 300, 400];
const totalExpenses = expenses.reduce((sum, expense) => {
  return sum + expense;
}, 0);
console.log("totalExpenses: ", totalExpenses);

//includes
const roles = ["admin", "editor", "subscriber"];
console.log(roles.includes("editor")); // true

//sort
//ascending order
const values = [5, 2, 8, 1, 4];
values.sort((a, b) => a - b);
console.log("values: ", values);

//descending order
const values2 = [5, 2, 8, 1, 4];
values2.sort((a, b) => b - a);
console.log("values2: ", values2);

//slice
// takes a portion
const money = [100, 200, 300, 400, 500];
const slicedMoney = money.slice(1, 4);
console.log("slicedMoney: ", slicedMoney);
