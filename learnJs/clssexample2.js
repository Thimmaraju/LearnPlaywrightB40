

class employee{

    empname = "Milan"

    printemployeedetails(){

        console.log("Milan")

        console.log("Ahmedabad")
    }

    orgdetails(){

        console.log("DBS QA")
    }

    empunit(){

        return "QA"
    }
}

const emp1 = new employee()

console.log(emp1.empname)

emp1.orgdetails()


//Reusability 

// Maintanance 

const emp2 = new employee()

emp2.printemployeedetails()

emp2.orgdetails()

const x = emp2.empunit()

console.log(x)