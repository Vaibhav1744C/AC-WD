//array methods
// 1) push : new element added to last
// 2 pop: frony elemnt is deleteed
//3 shift: delete and return first element
//4. unshift : add first elemnt to Array array.unshift()

//object litreals
// let student={
//     name:"vaibhav",
//     age:"20",
//     marks:"9.25"
// };

//twitter post
//Dice roll
// function rollDice(){
//     let rand=Math.floor(Math.random()*6)+1;
//     console.log(rand);
// }

// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();

// function average(a,b,c){
//     let avg=(a+b+c)/3;
//     console.log(avg);
// }
// average(5,7,12);

const fruits=["banana","apple","oaranges"];
console.log(fruits[0]);

// at methode
console.log(fruits.at(-1));
//length
console.log(fruits.length)

//ADD elements
// 1)Push()
const colors=['red','black'];
colors.push('green');
console.log(colors);

// 2)unshift()
colors.unshift('mosambi');
console.log(fruits);

//removing element form aaray
// 1)pop()
const numbers=[1,2,3,4,5];
const lastNum=numbers.pop();
console.log(lastNum);
//  2) shift()==removes fitst element
const firstNum=numbers.shift();
console.log(firstNum);