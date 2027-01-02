

function add(n1,n2){

      console.log(n1+n2)
}

function substrct(n1,n2){

    console.log(n1-n2)
}

function multiply(n1,n2){

    console.log(n1*n2)
}

function caclulator(x, y, callback){

    const value1 = x 

    const value2 = y 


    callback(value1, value2)
  
}

caclulator(4,8, add)

caclulator(2,8, substrct)

caclulator(3,9, multiply)

//callback function means we are passing function as parmeter/argument to another function.


// Dhasharath - Main guy - caclulator

// Arun  - add
// Divith  - substrct
// Praveen  - multiply


//Higer order function 

// A function which takes callback function as a argument/parameter 

// closure function

// if the callback use data from higher order function then its closure function 



function printstu1(){

    console.log("Arun")
} 

function printstu2(){

    console.log("Divith")
} 


function printstu3(){

    console.log("Praveen")
} 


function printstuname(stname , callback){

    const studentname = stname
    console.log(studentname)

    callback()
}

printstuname("Harsha", printstu1)

printstuname("Harsha", printstu2)

//========================================




function employee(empname, callback){

    const ename = empname

    callback(ename)
}

employee("Raju", (name) => {

    console.log("Hi Goodmng "+name)
    
})



//function without name is anonymous function 

//anonymous function  are used as callback functions 




