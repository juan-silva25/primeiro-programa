let numeroSecreto = 7;
let palpite = 0;
console.log("Tente advinhar o número (1 e 10)");

    while (palpite !== numeroSecreto){
        if (palpite < numeroSecreto){
            console.log("Seu palpite(" + (palpite - 1) + "é muito baixo. Tentado" + palpite + "...");
        } else if (palpite > numeroSecreto){
            palpite --;
            console.log("Seu palpite (" + (palpite + 1) + ") é muito alto. Tentando" + palpite + "...");
        }else (
            palpite = 1;
            console.log("Tentando" + palpite + "...");
        );
     console.log("Parabéns! Você acertou o número secreto ")
    }