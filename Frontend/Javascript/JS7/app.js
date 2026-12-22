// const student={
//     name:"vaibhav",
//     age:20,
//     eng: 95,
//     phy: 78,
//     chem: 69,
//     getAvg(){
//         console.log(this);
//         let avg=(this.eng + this.phy + this.chem)/2;
//         console.log(`${this.name} got avg marks= ${avg}`);

//     }

// }


//arrow functions
// const sum=(a,b) =>{
//     console.log(a+b);
// };

//setTimeout
// console.log("hi there!");

// setTimeout( ()=>{
//      console.log("Apna college");
//      },4000);
// console.log("welcome to");

//set interval
// console.log("hi there!");

// let id=setInterval( ()=>{
//      console.log("Apna college");
//      },2000);
// console.log(id); 

//this keyword for arrow functions
// const student={
//     name:"vaibhav",
//     marks:34,
//     prop: this,  //this is global scope of this it will print window object
//     getName: function(){
//         console.log(this);//this will print student objecy normally

//         return this.name;
//     },
//     getMarks: ()=>{
//         console.log(this); //prents scope which is globel it wont return student object
//         return this.marks;//parent ke scope me name dhundega
//     } 

// }
const arrayAverage=(arr)=>{
    let total=0;
    for(let number of arr){
        total+=number;
    }
    return total/arr.length;
}
let arr=[1,2,3,4,5,6];
console.log(arrayAverage(arr));
