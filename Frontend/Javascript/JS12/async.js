// async function greet(){
//     //async functions returns promise bydefault
//     // returned value stored 
//     // promise state is fulfilled state if successfully returned anything
//     return "hello!";
// }
// greet().then((result)=>{
//     // throw "random error";
//     console.log("promise was resolved");
//     console.log("result was:",result);

// })
// .catch((error)=>{
//     console.log("promise was rejected ",error);
// });
// // await function pause the exeution of its surrounding async function the promise is settled (resolved or rejected)

// function getNum(){
//     console.log(5);
// }
// async function demo() {
//     getNum();
// }



// first api
// let url="https://catfact.ninja/fact";
// fetch(url, {
//     headers: {
//         Accept: "application/json"
//     }
// })
// .then((response)=>{
//     return response.json();
// })
// .then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log(err);
// })


// using async await for apis 
let url="https://catfact.ninja/fact";

// async function getFacts() {
//     try{
//        let res= await fetch(url);
//        let data=await res.json();
//        console.log(data.fact);

//        let res1= await fetch(url);
//        let data1=await res1.json();
//        console.log(data1.fact);
//     }catch(e){
//         console.log("error-",e);
//     }
//     console.log("bye");
// }

// using axios for code
let btns=document.querySelector("button");

btns.addEventListener("click",async ()=>{
    let fact=await getFacts();

    let p=document.querySelector("#result");
    p.innerText=fact;
});
async function getFacts(){
    try{
        let res=await axios.get(url);
        return res.data.fact;
    }catch(e){
        console.log("error",e);
        return "No fact found";
    }
}