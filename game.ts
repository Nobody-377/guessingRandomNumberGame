const promptSync = require('prompt-sync')();
const randomNumber: number = Math.floor(Math.random() * 100) + 1;

console.log(` 
  Welcome to the Number Guessing Game!
  I'm thinking of a number between 1 and 100. 
  You have 5 chances to guess the correct number.
  
  Please select the difficulty level: 
  1. Easy (10 chances) 
  2. Medium (5 chances) 
  3. Hard (3 chances) 
  `)

const input: string = promptSync('Enter your choice: ')
let chances : number

if (input === null) {
  console.log("No input received.")
} 
else {
  const choice: number = Number(input)

  if (choice === 1) {
    console.log("\nGreat! You have selected the Easy difficulty level.");
    chances = 10
  } else if(choice === 2) {
    console.log('\nGreat! You have selected the Medium difficulty level.');
    chances = 5
  } else if(choice === 3){
    console.log('\nGreat! You have selected the Hard difficulty level.');
    chances = 3
  }
  else{
    console.log('\nInvalid choice');
    process.exit();
  }
  console.log(`Let's start the game of guessing a random number!
You have ${chances} chances to guess the number!!!
`)

for(let i=1; i<=chances ; i++ ){
const guess: number = promptSync('Enter a number: ')

  if (guess == randomNumber){
    console.log('Congratulations, You have guessed it correctly ≧▽≦')
    break
  }
  else if(guess > randomNumber){
    console.log("Too high ＞︿＜")
  }
  else if(guess < randomNumber){
    console.log('Too low ＞︿＜')
  }
  if (i==chances){
    console.log(`You have run out of chance ┬┬﹏┬┬. Random Number was ${randomNumber} !!!`)
  }
}
}