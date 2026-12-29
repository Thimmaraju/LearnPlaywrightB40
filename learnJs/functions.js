
import { faker } from '@faker-js/faker';
// function printnames(){

//     console.log("Raju")

//     console.log("Arun")

//     console.log("Dhasharath")
// }
// //module.exports = { printnames };


// printnames()


// // parameterized functions 


// function add(num1, num2 ){

//     console.log(num1)
//     console.log(num2)

//     console.log(num1+num2)
// }

// add("Raju",8)

// add(23,56)

// add(87,23)

////////////real prjecot ///////////////

// function async loginwithcreds(username, password){

    
//       // Launch the URL 
//       await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
//       // Entering Username 
//       await page.getByRole('textbox', { name: 'Username' }).click();
//       await page.getByRole('textbox', { name: 'Username' }).fill(username);
    
//       // Entering password 
//       await page.getByRole('textbox', { name: 'Password' }).click();
//       await page.getByRole('textbox', { name: 'Password' }).fill(password);
    
//       // click on the login button 
//       await page.getByRole('button', { name: 'Login' }).click();
    
//       // Verify time at work is visible and dashboard is visible 
//       await expect(page.getByText('Time at Work')).toBeVisible({ timeout: 40000 });
// }

// loginwithcreds("Admin", "admin123")

// loginwithcreds("Raju", "Raju1234")


function substract(x=5, y=10){

    console.log(x)
    
    console.log(y)
    console.log(x-y)
}

// substract(23,20)

// substract()

// default parameters 

//function with return keyword 


// function providename(){

//     return "Praveen"
// }

// x = providename()

// console.log(x)

// function multiply (x,y){

//     return x*y
// }

// result = multiply(3,8)

// console.log(result)

// function generatename(){

//     return ""
// }

// await page.locator(xpath).fill(createUniqueName())


function createUniqueName(prefix) {
  if (typeof prefix !== 'string' || !prefix.trim()) {
    throw new TypeError('A non-empty prefix is required to create a unique name.');
  }

  return `${prefix.trim()} ${faker.string.alphanumeric(8)}`;
}

console.log(createUniqueName("Mr"))
