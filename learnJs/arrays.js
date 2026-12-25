

// const arr = []  // empty array 

// const arr1 = [1,2,3,4,5,6,7,8]

// const arr2 = ["raju", 23, true, undefined, {firstname: "Arun", lastname: "Kumar"}]

// //index 

// //index always starts from 0 


// console.log(arr2[1])




// const employees = [
//     {firstname: "Arun", lastname: "Kumar"},
//     {firstname: "Raju", lastname: "G"},
//     {firstname: "Dhasharath", lastname: "abc"}

// ]

// console.log(employees[1].lastname)

// const arr3 = ["Dhasharath", "Arun", "Varun", "Raju", "Sindhu", "Ashwini"]


// console.log(arr3[7])


// // READ data from array 

// //update /modify


// arr3[5]= "Shruthi"



// // adding element 
// //.push - it will add element/elments at the enmd of the array 

// arr3.push("Harsha", "Divith")

// // unshift() 

// // Adds element/elements at the beginning 

// arr3.unshift("Mobeen", "Nalina")

// console.log(arr3)

// // pop  - deletes last element 

// // shift  - deletes the first element 

// arr3.pop()
// arr3.pop()

// arr3.shift()

// arr3.shift()

// console.log(arr3)

// push 
// pop 
// unshift
// shift 
// length

arr4 = [2,5,6,7,8, "Raju"]

for(let i=0; i<=arr4.length-1; i++){

    console.log(arr4[i])
}

console.log(arr4.length)

console.log(arr4[arr4.length-1])
// map 

arr5 = [1,4,6,7,8,9]

arr6 = arr5.map(element => element+"raju")

console.log(arr6)
// filter 

arr7 = [1,5,8,12,15,98,23,65,55,44]

arr8 = arr7.filter(element => element<50)
console.log(arr8)

arr9 = ["raju", "Dhasharath", "Arun", "Praveen", "Shruthi"]

arr10 = arr9.filter(element => element.includes("ra"))

console.log(arr10)
//reduce 

arr7 = [1,5,8,12,15,98,23,65,55,44]

const sum = arr7.reduce((total, element) => total + element, 0)

console.log(sum)

//includes 


arr7 = [1,5,8,12,15,98,23,65,55,44]

console.log(arr7.includes(5))  //true

//concat

ar1 = [1,2,34]
ar2 = ["raju", "Dhasharath", "Arun"]

ar3 = ar1.concat(ar2)

console.log(ar3)
// sort
arr9 = ["Raju", "Dhasharath", "Arun", "Praveen", "Shruthi"]

ar4 = arr9.sort()

console.log(ar4)

ar5 = [9,5,1,4,2]

console.log(ar5.sort())

const prices = [1,2,4,5,6,7,8,9]

// reverse

//sorted = prices.sort()


arr9 = ["Raju", "Dhasharath", "Arun", "Praveen", "Shruthi"]

ar10 = arr9.reverse()

console.log(ar10)

// split()

// convert string to array 

str = "this is a js calss"

arr11 = str.split("")

console.log(arr11)
//join()

ar11 = [ 'Shruthi', 'Praveen', 'Arun', 'Dhasharath', 'Raju' ]

str2 = arr11.join("")

// convert array to string 


const prices2 = [1,2,4,5,6,7,8,9]

console.log(prices2.join(""))


// slice 
//splice 
// find 
// some 
// every 

// foreach 

arr = ["Apple", "banana", "Grapes"]

// arr.forEach(element => {
    
//     console.log(element)
// });


for(let fruit of arr){

    console.log(fruit)
} 
