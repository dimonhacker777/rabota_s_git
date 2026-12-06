function inputNumbers() {
  rl.question("Введите первое число: ", (a) => {
    num1 = parseFloat(a);
    rl.question("Введите второе число: ", (b) => {
      num2 = parseFloat(b);
      console.log(`Вы ввели: ${num1} и ${num2}`);
      showMenu();
    });
  });
}