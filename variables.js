/*const vegetables = ["carrot", "broccoli", "spinach", "pepper", "tomato"];
console.log(vegetables[0]);

const actor = ["Zhang linghe", "huo minghao"];
actor.pop();
actor.push("Dylan wang");
console.log(actor);

const actress = ["zhao lusi", "bailu", "shen yue"];
actress.shift();
actress.unshift("esther");
console.log(actress);

const names = ["lisa", "rose", "jennie"];

names.forEach((name) => {
  console.log("name:", name);
});

const hobby = ["travelling", "dancing", "sketching"];

hobby.forEach((hobbies) => {
  console.log("hobbies: ", hobbies);
});

const fruits = ["apple", "kiwi", "tomato", "orange"];
const double = fruits.map((fruit) => fruit + "s");
console.log(double);*/

/*const number = [1, 4, 7, 8];
const multiply = number.map((numbers) => numbers * 2);
console.log(multiply);*/

/*const items = ["basket", "tool", "potato", "eyeliner"];
const newItem = items.filter((item) => item.startsWith("b"));
console.log(newItem);*/

//find
/*const numbers = [10, 20, 40, 50, 60];
const result = numbers.find((number) => number > 20);
console.log(result);*/

//object
/*const users = [
  { id: 1, name: "Ram" },
  { id: 2, name: "shyam" },
  { id: 3, name: "Hari" },
];

const user = users.find((user) => user.id === 2);
console.log(user);*/

const values = [1, 2, 3, 4];
const total = values.reduce((sum, value) => {
  return sum + value;
}, 3);
console.log(total);

//synchronous // asnchronous
