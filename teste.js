// 1. string - Nome de usuário, mensagens, textos
let usuario = "Maria";
let mensagem = "Bem vinda, " + usuario + "!";
console.log("1. string:", mensagem, "Tipo:", typeof mensagem);

// 2. Number - Idadade, notas, cálculos
let preco = 19.99;
let quantidade = 3;
let total = preco * quantidade;
console.log("2. Number: Total da Compra = R$", total, "Tipo:", typeof total);

// 3. BIGINT -  Trabalhar com valores financeiros enormes ou IDs
let idBlockchain = 123456789;
console.log("3. BIGINT (ID Blockchain):", idBlockchain, "Tipo: ", typeof idBlockchain);

// 4. BOOLEAN - Controle de fluxo, condições, status
let estaLogado = true;
if (estaLogado) {
    console.log("4. BOOLEAN: Usuário está logado");

} else {
    console.log("4. BOOLEAN: Usuário não está logado");
}

// 5. UNDEFINED -  Variável ainda não definida (ex: cadastro incompleto)
let telefone;
console.log("5. UNDEFINED: Telefone =", telefone, "Tipo:", typeof telefone);

//6. SYMBOL - Usado para criar identificadores (ex: chave de objeto)
let chave1 = Symbol("chaveAPI");
let chave2 = Symbol("chaveAPI");
console.log("6. SYMBOL: São Iguais?", chave1 == chave2); false

// 7. NULL - Valor intencionalmente vazio (ex: compo sem resposta)
let resposta = null;
console.log("7. NULL: Resposta ainda não recebida", resposta, "Tipo: ", typeof resposta);

// Exemplo prático combinado 
 let aluno = {
    nome: "Lucas",   // string
    idade: 18,       // Number
    matricula: 123456789, // BigInt
    ativo: true,     // Boolean
    telefone: undefined, // synbol
    token: Symbol("token"), //symbol
    responsavel: null  // null
};
console.log("Objeto aluno com diferentes tipos primitivos:");
console.log(aluno);