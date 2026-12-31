

class A{

    m1() {
        console.log("This is M1 Method")
    }

     m2() {
        console.log("This is M2 Method")
    }

    m3() {
        console.log("This is M3 Method")
    }

    m4() {
        console.log("This is M4 Method")
    }

    m5() {
        console.log("This is M5 Method")
    }

}

class B extends A{

    m6() {
        console.log("This is M6 Method")
    }

    m7() {
        console.log("This is M7 Method")
    }

    m8() {
        console.log("This is M8 Method")
    }



}

class C extends A{

        m9() {
        console.log("This is M9 Method")
    }

}

const obj = new B()

obj.m1()  // Method from A 

obj.m6() // Method from B

//obj.m9() // Method from C