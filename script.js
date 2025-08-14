function playGame(guess){
 const randomNumber = Math.random();

let result = randomNumber< 0.5 ? 'cara' : 'coroa';
console.log(guess === 'cara'? 'escolheu cara' : 'escolheu coroa')
console.log(result);
console.log(guess=== result ? 'Vitória' : 'Derrota');


let score = {
    vitorias: 0,
    derrotas: 0  
};

if (guess === result){
    score.vitorias++;
}else{
    score.derrotas++;
}

console.log(score);
}




