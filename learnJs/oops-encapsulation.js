

class student{



     setstudetails(name, place, course){


          this.studentname  = name

          this.studentpalce = place

          this.studentCourse = course

     }

     printstudetails(){

        console.log(this.studentname, this.studentpalce, this.studentCourse)
     }
}


const stu1 = new student()

stu1.setstudetails("Divith", "Blr", "Playwright")

stu1.printstudetails()