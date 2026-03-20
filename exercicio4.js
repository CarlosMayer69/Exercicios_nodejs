/*
4. Conversão de Tipos: 
Crie uma variável numérica e uma string. Converta o número para string e 
a string para número. Exiba os novos tipos usando typeof.
*/

let numero = 12;
let texto = "123";

// Convertendo
let numeroParaString = String(numero);
let textoParaNumero = Number(texto);

// Exibindo tipos
console.log(typeof numeroParaString); // string
console.log(typeof textoParaNumero);  // number