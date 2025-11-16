// Partie1
let counter = 0;

// Fonction pure
function add(a: number, b: number): number {
  return a + b;
}

// Fonction impure
function increment(): number {
  counter++;
  return counter;
}

console.log("Add(2,3) =", add(2, 3));
console.log("Increment =", increment());
console.log("Increment =", increment());

// partie2

const student = { name: "Léo", grade: 14 };

function updateGrade(student: { name: string; grade: number }, newGrade: number) {
  return { ...student, grade: newGrade };
}

const updatedStudent = updateGrade(student, 18);

console.log("Original student:", student);
console.log("Updated student:", updatedStudent);

// partie3

function applyNTimes(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

const double = (x: number) => x * 2;

console.log("applyNTimes double ×3 sur 1 =", applyNTimes(double, 3, 1)); // 8

// partie4

const numbers = [1, 2, 3, 4, 5, 6];

// 4.1 : Filter → Map → Reduce
const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((a, b) => a + b, 0);

console.log("Résultat attendu = 24 →", result);

// 4.2 : sum, average, product
function sum(arr: number[]) {
  return arr.reduce((a, b) => a + b, 0);
}

function average(arr: number[]) {
  return sum(arr) / arr.length;
}

function product(arr: number[]) {
  return arr.reduce((a, b) => a * b, 1);
}

console.log("Somme =", sum(numbers));
console.log("Moyenne =", average(numbers));
console.log("Produit =", product(numbers));

// partie5

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

// find
const firstAdult = users.find(u => u.age >= 18);
console.log("Premier adulte :", firstAdult);

// some / every
console.log("Au moins un mineur ?", users.some(u => u.age < 18));
console.log("Tous > 10 ans ?", users.every(u => u.age > 10));

// 5.3 — includes
const names = users.map(u => u.name);
console.log("Alice existe ?", names.includes("Alice"));
console.log("Eve existe ?", names.includes("Eve"));

// 5.4 — flatMap (intégré directement)
const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const hobbies = usersWithHobbies.flatMap(u => u.hobbies);
console.log("Tous les hobbies :", hobbies);

// 5.5 — sort + slice
const youngestTwo = [...users]
  .sort((a, b) => a.age - b.age)
  .slice(0, 2);

console.log("Les 2 plus jeunes :", youngestTwo);

// Point Bonus

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

const frenchAdults = data.filter(u => u.country === "France" && u.age >= 18);
const namesAdults = frenchAdults.map(u => u.name);

const sortedAdults = [...frenchAdults].sort((a, b) => b.age - a.age);

const avgAge =
  frenchAdults.reduce((acc, u) => acc + u.age, 0) / frenchAdults.length;

console.log("Adultes FR :", frenchAdults);
console.log("Noms adultes FR :", namesAdults);
console.log("Tri décroissant :", sortedAdults);
console.log("Moyenne âge :", avgAge);
