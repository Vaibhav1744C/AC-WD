// function savetoDb(data,success,failure){
//     let internetSpeed=Math.floor(Math.random()*10)+1;
//     if(internetSpeed>4){
//         success();
//     }else{
//         failure();
//     }
// // }
// // THIS IS CALLBACK HELL WHERE CALLBACKS ARE NESTED ISIDE EACH OTHER

// savetoDb("vaibhav here",()=>{
//     console.log("success:Your data was saved :");
//     savetoDb("hello world",()=>{
//         console.log("success2: data2 saved");
//         savetoDb("who is simon",()=>{
//             console.log("success 3:data 3 saved");
//         },()=>{
//             console.log("failure 3: weak connection failed to save");
//         })
//     },()=>{
//         console.log("failure2: Weak connection data2 failed to save");
//     })
// },()=>{
//     console.log("failure:weak connection failed to save data");
// })

// promises are js objects
function savetoDb(data,success,failure){
     return new Promise((success,failure)=>{
        let internetSpeed=Math.floor(Math.random()*10)+1;
        if(internetSpeed>4){
            success("sucess data saved");
        }else{
            failure("failure: unable to save data");
        }
     });
}
// savetoDb("vaibhav here");

savetoDb("apna college")
    .then(()=>{
        console.log("promise was resolved");
    })
    .catch(()=>{
        console.log("promise was rejected");
})
