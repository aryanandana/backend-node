function getname(){
    return new Promise((resolve,reject)=>{

        setTimeout(()=>{
            resolve("arya")
        },3000)
    })
}

 async function displayname(){
    const name= await getname()
    console.log(name)
}

displayname()