

// practice: dog images api 
// let url="https://dog.ceo/api/breeds/image/random";

// let img1=document.getElementById("result");
// let btns=document.querySelector("button");

// btns.addEventListener("click",async ()=>{
//     let lnk=await getImages();
//     console.log(lnk);
//     img1.setAttribute("src",lnk);
// })
// async function getImages(){
//       try{
//         let res=await axios.get(url);
//         // console.log(res);
//         console.log(res.data.message);
//         return res.data.message;
//       }catch(e){
//         console.log("Error:", e);
//       }
// }


// query string 
// how can we manipulate the query strings 

let url="http://universities.hipolabs.com/search?name=";
let country="nepal";
let btn=document.querySelector("button");
let sentence
async function getColleges() {
    try{
       let res=await axios.get(url+country);
       console.log(res);
    }catch(e){
       console.log("error"+e);
    }
}