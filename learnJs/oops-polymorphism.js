class A{

   printname(){
   
     console.log("Arun")
   }

   add(x,y){

    console.log(x+y)
   }
}

class B extends A{

   printname(){
   
     console.log("Dhasharath")
   }

   add(x,y,z){
    console.log(x)
       console.log(y)
          console.log(z)

    console.log(x+y+z)
   }

}

const obj = new A()
obj.printname()  // Method overrding 

obj.add(3,7,7) // method overloading 