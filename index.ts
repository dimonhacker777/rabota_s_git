import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Здесь будут функции (пока пустые)
function add(a: number, b: number) { return a + b; }
function sub(a: number, b: number) { return a - b; }
function div(a: number, b: number) { return a / b; }
function pow(a: number, b: number) { return Math.pow(a, b); }

function showMenu() {
  console.log("\nМеню");
  console.log("1. Ввести два числа");
  console.log("2. Выполнить сложение");
  console.log("3. Выполнить вычитание");
  console.log("4. Выполнить деление");
  console.log("5. Возвести число в степень");
  console.log("0. Выход");
  // ... логика выбора
}