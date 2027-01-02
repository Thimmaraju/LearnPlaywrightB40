
// // Promise is an object 


// const p = Promise.resolve("Raju")

// //console.log(p) // Promise { 'Raju' }

// p.then( name => console.log(name))

// const p2 = new Promise( (resolve, reject)=> {

//     const x= 5 

//     if(x===5){

//         resolve("Arun")
//     }
//     else{

//         reject("Dhasharath")
//     }
// })

// // console.log(p2)

// // .then() // for resolved value 

// // .catch() // for rejected value 

// p2.then(data => console.log(data))

// const p3 = Promise.reject([1,2,34,5,66,88])

// p3.catch(arr => console.log(arr))

// // 3 states

// // initially pending 

// // resolve 
// // reject 


// // Promise methods 

// // Promise.all()
// // Promise.allSettled()

// // Promise.any()

// // Promise.race()

// //Usage in automation 

// // click on a button - action1  - Promise1
// // download file - action2  - Promise2

// // const download = Promise.all([
    
// //      page.locator(xpath).click(), 
// //      page.waitForEvnet('download')

// // ])

// // await page


// const n1 = Promise.resolve("Arun")
// const n2 = Promise.resolve("Praveen")

// const arr = Promise.all([n1, n2])

// arr.then(data => console.log(data))

async function message1(){

    return "Shruthi"
}

async function message2(){

    return "Harsha"
}

async function message3(){

    return "Ashwini"
}


// message1().then(data => console.log(data))
// message2().then(data => console.log(data))
// message3().then(data => console.log(data))


async function main(){

   x = await  message1()
   y = await  message2()
   z =  await message3()

   console.log(x,y,z)
}
main()

// Async will make function to return the promise 

// await will wait for resolved value and it give the resolved of the promise