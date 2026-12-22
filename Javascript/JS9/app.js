document.getElementById("mainImg");
let url="https://icanhazdadjoke.com/";
fetch(url, {
    headers: {
        Accept: "application/json"
    }
})
.then((response)=>{
    return response.json();
})
.then((data)=>{
    console.log(data.joke);
})
.catch((err)=>{
    console.log(err);
})