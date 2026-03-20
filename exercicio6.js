/*
6. Tabuada com Input: 
Crie um programa que receba um número do usuário e exiba sua tabuada,
solicitando a entrada de dados (o exercício pede para implementar 
entrada de usuário no terminal).
*/

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite um número para ver a tabuada: ", (numero) => {
  numero = Number(numero);

  console.log(`\nTabuada do ${numero}:\n`);

  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }

  rl.close();
});