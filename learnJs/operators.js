

//1. arthematics 

 //+ - * / % ++ -- **

// 2. comparision operators 

// > < >= <= == ===

//3. Logical operators 

// AND , OR , NOT   
// &&   ||    !

//4. Assigment operators 

//5. conditional operator / ternary operator 

//await page.locator(xpath).fill(3+6)

console.log(3+8)  //11

console.log(20-10)  // 10

console.log(3*8)  // 24

console.log(10/2)  // 5 

console.log(22%5)  // 2

//++ increment operator
x = 10 

x++   // x = x+1 
console.log(x)  // 11

// -- decremeent operator 

y = 34 
y--  // y = y-1 
 
console.log(y)  // 33

// **  // 2019 

//2^8

console.log(2*2*2*2*2*2*2*2)

console.log(2**8)


x = 20 

x++ 
console.log(x)

// + - addition  // if both are numbers 

// + - concatination operator  // if both are strings 

// +  -  concatination operator  // One is number and another string 

console.log(34+23)  // 57

console.log("Raju" + "G")  // "RajuG"

// coersion in JS 

console.log(34+ "10") // "3410"

// when you are wokring with addition 
// one operand is number another one is string 
// then number will be converted to string automatically then it going join strings 
// final result will be string

// Coersion in JS 


// - will not become conacatination 

console.log(30-"15")   // NAN  /not a number 

//coersion will happens 

//-,*,/, % 

//if the string is convertable to a number 
// then it will automatically converts to number 
// and then will give result 

console.log(2+3+"4"+2+4)  // "5424"

//2. comparision operators 

   //true or false  - boolean 

//    >
//    <
//    >=
//    <=
// ==
//===

  console.log( 3>5 ) // false 

  console.log(5>5) // false 

  console.log(5>= 5 ) // true 

//****

//   ==  will compare values only but not datatypes 
//   === will compare values and datatypes also 

2 == 2   // true 

2 === 2 // true 


2 == "2"  // true

2==="2"  // false


"Raju" == "raju" // false 


console.log(1 == false)  // false

console.log("3"+undefined ) // NaN


//3. Logical Operators 

//  AND 

//  x       y        result 

//  true    true     true 

//  false   true     false 

//  true     false    false 

//  false    false    false 

// x = 4>9

// y = "Raju" === "Raju"

//console.log (x&&y)

console.log(true && true) 

// button1 

// button2 

//if both are enabled 

//then you do some yxz action

// const button1status = await page.locator(button1css).isEnabled()  // true

// const button2status = await page.locator(button2css).isEnabled()  // true 

// if(button1status && button2status ){

//     // xyz 
// }



//  OR 

//  x       y        result 

//  true    true     true 

//  false   true     true 

//  true     false    true 

//  false    false    false 

console.log(true || false) // true

// NOT 

// x      result 

// true   false 
// false  true 

console.log(!true)

console.log(!false)

// 4. Assignment operators
// =

// x = 35

//stuname = "Harsha"

// +=
// -=
// *=
// /=

x = 5 

//x += 5  //  x = x+5 

x -=20  // x = x-20

console.log(x)

//5. conditional operator  / ternary operator 

// condition 

// if true 1stvalue 
//    false 2ndvaluse 

//  retriesvalue1 = 3 

//  retriesvalue2 = 1 

//  if running local  3 

//    otherwise   retry 1 

value1 = "Arun"

value2 = "Praveen"

condition = 4>9

// <condition> ? value1 : value2 

finalresult = condition ? value1 : value2

console.log(finalresult)