
let numeroInicial = [];
let anterior,atual,posterior; 

for (let i = 0; i < 20; i++ ){
    if(numeroInicial.length == 0){
        numeroInicial.push(0);
    }
    if(numeroInicial.length == 1){
        numeroInicial.push(1);
    }
    else{
    anterior = numeroInicial[numeroInicial.length-2];
    atual = numeroInicial[numeroInicial.length-1];
    posterior = anterior + atual;

    numeroInicial.push(posterior);
    console.log(posterior);
    }
}
console.log(numeroInicial);


