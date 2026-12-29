

// function printnames(){

//     console.log("Raju")
//     console.log("Praveen")
//     console.log("Divith")
// }


// class classname{


// }


class calculator {

    stuname = "Sindhu"

    trainer = "Raju"


    printnames() {

        console.log("Raju")
        console.log("Praveen")
        console.log("Divith")
    }

    add(x,y){

        console.log(x+y)
    }

    substract(x,y){

        console.log(x-y)
    }

    multiply(x,y){

        console.log(x*y)
    }

    devide(x,y){
        console.log(x/y)
    }

}
const cal1 = new calculator()  // Creating object of the class or creating instance of the class

cal1.printnames()

cal1.add(4,8)

console.log(cal1.stuname)  //
