const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
let num1: number = 0;
let num2: number = 0;
function ask(query: string): Promise<string> {
  return new Promise((resolve) => rl.question(query, resolve));
}
async function inputNumbers(): Promise<void> {
  const a = await ask("Введите первое число: ");
  const b = await ask("Введите второе число: ");
  num1 = parseFloat(a);
  num2 = parseFloat(b);
  if (isNaN(num1) || isNaN(num2)) {
    console.log("Ошибка: введите корректные числа!");
    num1 = 0;
    num2 = 0;
    return;
  }

  console.log(`Вы ввели: ${num1} и ${num2}`);
}

async function addition(): Promise<void> {
  const result = num1 + num2;
  console.log(`Результат: ${num1} + ${num2} = ${result}`);
}

async function subtraction(): Promise<void> {
  const result = num1 - num2;
  console.log(`Результат: ${num1} - ${num2} = ${result}`);
}

async function division(): Promise<void> {
  if (num2 === 0) {
    console.log("Ошибка: деление на ноль невозможно!");
    return;
  }

async function power(): Promise<void> {
  const result = Math.pow(num1, num2);
  console.log(`Результат: ${num1} ^ ${num2} = ${result}`);
}

async function main(): Promise<void> {
  while (true) {
    console.log("\nМеню");
    console.log("1. Ввести два числа");
    console.log("2. Выполнить сложение");
    console.log("3. Выполнить вычитание");
    console.log("4. Выполнить деление");
    console.log("5. Возвести число в степень");
    console.log("0. Выход");
    const choice = await ask("Выберите пункт: ");
    switch (choice.trim()) {
      case "1": await inputNumbers(); break;
      case "2": await addition(); break;
      case "3": await subtraction(); break;
      case "4": await division(); break;
      case "5": await power(); break;
      case "0":
        console.log("Выход...");
        rl.close();
        return;
      default:
        console.log("Неверный ввод, попробуйте снова");
    }
  }
}
main()}