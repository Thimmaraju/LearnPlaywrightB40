
class A{

    x = 45

    y = 34

    m1(){

        console.log("M1")
    }

     m2(){

        console.log("M2")
    }
}

A.prototype.z = 56 

A.prototype.m3 = function (){

    console.log("M3")
}

const obj = new A()

obj.m1()

console.log(obj.x)


console.log(obj.z)

obj.m3()

//=================================

// to write scripts in advanced level we are going use JS concepts 

// OOPS 

//  POM model 