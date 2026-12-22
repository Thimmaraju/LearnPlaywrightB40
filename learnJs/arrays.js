

const arr = []  // empty array 

const arr1 = [1,2,3,4,5,6,7,8]

const arr2 = ["raju", 23, true, undefined, {firstname: "Arun", lastname: "Kumar"}]

//index 

//index always starts from 0 


console.log(arr2[1])




const employees = [
    {firstname: "Arun", lastname: "Kumar"},
    {firstname: "Raju", lastname: "G"},
    {firstname: "Dhasharath", lastname: "abc"}

]

console.log(employees[1].lastname)

const arr3 = ["Dhasharath", "Arun", "Varun", "Raju", "Sindhu", "Ashwini"]


console.log(arr3[7])


// READ data from array 

//update /modify


arr3[5]= "Shruthi"



// adding element 
//.push - it will add element/elments at the enmd of the array 

arr3.push("Harsha", "Divith")

// unshift() 

// Adds element/elements at the beginning 

arr3.unshift("Mobeen", "Nalina")

console.log(arr3)

// pop  - deletes last element 

// shift  - deletes the first element 

arr3.pop()
arr3.pop()

arr3.shift()

arr3.shift()

console.log(arr3)

// push 
// pop 
// unshift
// shift 
// length
// map 
// filter 
//reduce 
//includes 
//concat
// sort
// split()
//join()
// slice 
//splice 
// find 
// foreach 
// some 
// every 
// reverse