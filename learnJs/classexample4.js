

class sample {


    x = 25 // non static variable

    y = 45 // Non static varibale 

    static z = "Raju" // static variable 

    m1() {


       // non static method 
        console.log("This is M1 Method")

        this.m5()

        console.log(this.x)
    }

    static m2() {

        // static method 
        console.log("This is M2 Method")

    }

    m3() {

        console.log("This is M3 Method")
        sample.m2()

    }

    static m4() {

        console.log("This is M4 Method")
    }

    m5() {

        console.log("This is M5 Method")
    }

}


// if you have static varibale or methods 

// we can access those without creating object of the class 
// with the help of classname 


// console.log(sample.z)

// sample.m2()


const s1 = new sample()

s1.m3()