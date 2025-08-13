function playGame(guess){
 const randomNumber = Math.random();

let result = randomNumber< 0.5 ? 'cara' : 'coroa';
console.log(guess === 'cara'? 'escolheu cara' : 'escolheu coroa')
console.log(result);
console.log(guess=== result ? 'Vitória' : 'Derrota');
}


