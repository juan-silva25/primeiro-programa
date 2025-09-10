/*Exemplos básicos de Arrays */
// Exemplo 1: Declarandp e iniciando um array vazio
let meuArrayVazio = [];
console.log('Exemplo 1 - Array vazio:', meuArrayVazio);

// Exemplo 2: Um com diferentes tipos 
let frutas = ['Maça', 'Laranja', 'Banana', 'uva'];
console.log('Exemplo 2 - Array de Frutas', frutas);

let numeros = [10, 20 ,40, 50];
console.log('Exemplo 2 - Array de números', numeros);

let misto = ['Texto', 123, true, null];
console.log('Exemplo 2 - array Misto', misto);

// Exemplo 3: Acessando Array pelo índice
console.log('Exemplo 3 - Primeira fruta', frutas[0]);

console.log('Exemplo 3 - Terceiro números:', numeros[2]);

// Exemplo 4: Modificando elementos do Array

frutas[1] = 'Pera';
console.log('Exemplo 4 - Array de Frutas modificado:', frutas);

// Exemplo 5 - Obtendo tamanho de um Array
console.log('Exemplo 5 - Tamanho do Array de frutas:', frutas.length);

// Exemplo 6 - Adicionando elementos ao final da um Array 

frutas.push('Morango');
console.log('Exemplo 6 - Array de frutas adicionando:', frutas);

// Exemplo 7 - Removendo último  elemento de um Array
let ultimaFruta = frutas.pop();
console.log('Exemplo 7 - Array de frutas removendo:', ultimaFruta);

// Exemplo 8: Adicionar elemento ao inicio de um Array
frutas.unshift('Abacaxi');
console.log('Exemplo 8 - Array de frutas adicionando:', frutas);

// 9 : Remover o primeiro elemento de um Array
let primeiraFruta = frutas.shift();
console.log('Exemplo 9 - Remover primeiro item:', primeiraFruta);

// Exemplo 10 : Inteirando sobre um Array com um loop tradicional
console.log('Exemplo 10 - Interando sobre um array de números');

for (let i = 0; 1 < numeros.length; i ++) {
    console.log(numeros[i]);
}

// Exemplo 11 : Iterando sobre  um array com for...of(mais moderno e simples)
console.log('Exemplo 11 - iterando sobre um array de frutas com for...of');
for (let fruta of frutas){
    console.log(fruta);
}