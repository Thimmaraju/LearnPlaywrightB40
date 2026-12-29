

class student{

    constructor(name, place, course ){

        console.log(name)
        console.log(place)

        console.log(course)
    }

    coursename(){

        console.log("Playwright")
    }
}

const stu1 = new student("Arun", "Bangalore", "Playwright")

stu1.coursename()



//constructor is method with constructor keyword 

// constructor automatically called /invoked ( constructor always executed without calling )

const stu2 = new student("Ashwini", "Hyderabad", "Cypress")



// function add(x,y){

//     console.log(x)

//     console.log(y)

//     console.log(x+y)
// }

// add()

//parameters / Arguments