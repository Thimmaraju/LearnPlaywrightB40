

// const car = {

//     model : 2026,
//     make : "Nissan",
//     color : "RED",
//     owner : {firstname : "Raju", lastname : "G"}
// }


// //READ 
// // dot notation 
// console.log(car.owner.firstname)

// // braket notation 

// console.log(car['owner']["firstname"]) //

// // Update / modify values 

// car['color'] = "Blue"

// console.log(car)

// console.log(car.color)

// //ADD 
// car['transmissiontype'] ="Automatic"

// console.log(car)

// //console.log(car.chasisno)  // undefined 

// //DELETE 
// delete car.model

// delete car.owner

// console.log(car)

// //we use objects for Data driven testing \

// // Data driven testing 

// // Excecute the same test case for multiple set of data 

// const jobtiles = {

//     title1 : "SDET 1",
//     title2 : "SDET 2",
//     title3 : "SDET 3",
// }

// //for in loop  // es6 


// for(let title in jobtiles){

//     console.log("loop starts")

//     console.log(jobtiles[title])

//     console.log("loop ends")
// }


const employee = {
    name: "Raju",
    age: 30,
    role: "QA Engineer"
};

const obj2 = {
    place: "Bangalore"
};

console.log(Object.assign({}, employee, obj2));