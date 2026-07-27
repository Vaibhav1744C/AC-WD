//objects
// method 1:
const person={
    name:"vaibhav",
    age:30,
    city:'navi mumbai',
    greet:function(){
        return "welcome"+this.name;
    }

};

// method 2:
// empty object first
// const car={};
// car.brand='toyota';
// car.model='camry';
// car.year=2023;


//accessing
console.log(person.name);
console.log(person.age);