
// let x = null

// console.log(typeof(x))  // object 

// Primitive datatypes 

// 1. Number 

const x = 45 // number 

const y = 23.7 // number 

//typeof 

console.log(typeof(x))
console.log(typeof(y))


// 2. string
   

let  stuname= "Raju" // string 

let trainer = 'stuname' // string 

let place = `bangalore` // string 

console.log(typeof(stuname))
console.log(typeof(trainer))
console.log(typeof(place))

// await page.goto(`string`)

//await page.locator(xpath).fill(`Raju's place "Bangalore"`)

// 3. Boolean 


var status1  = true

let checkboxstatus = false
  
console.log(typeof(status1)) // 
console.log(typeof(checkboxstatus))



// 4. Undefined 

//not assigned any value 
var  checkbox; 

var radiobutton = undefined
console.log(typeof(checkbox))

console.log(typeof(radiobutton))

// 5. Null

 // You  are explicitly saying its empty variable 

 let   harsha = null 

// typeof(harsha)  //null 

console.log(typeof(harsha)) // object


//Non primitive datatypes 

// 1. arrays 

// 2. Objects 

// 3. reg ex


arr = [] // empty array 
arr1 = [2,4,5,6,7,8,9] // array of number s

console.log(typeof(arr1))  //object 

arr = ["raju", 34, "bangalore", true , undefined, null] // array of mixed data types

// index  

// index always strats with -0 


console.log(arr[2])

// 2. Objects 

   const car = {

       model : 2026,
       make : "KIA",
       color : "RED",

   }

   console.log(typeof(car.model))

   console.log(car.model)  // 2026

   console.log(car.make)   // "KIA"