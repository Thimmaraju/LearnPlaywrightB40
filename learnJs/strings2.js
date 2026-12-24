

str = 'Raju'

str = "Raju"

str = `this is js class - strings`

str = "arun's place bangalore"

str = `arun is from "Bangalore"`

str1 = "Praveen"

str2 = "Divith"

str3 = `${str1} and ${str2} are friends`

console.log(str3)

//coersion 

console.log("Raju" + 33 + "Bangalore")

console.log(20 -"10")

// 7 3 1 

// 1 - same day practice 

// 3 - learn todays concepts and last 2 days concepts 

//7 - learn todays concepts and last 7 days concepts revise

str = "javascript"

revstr = str.split("").reverse().join("")

console.log(revstr)

// check whether a string is palindrome or not 

str3 = "Raju" // palindrome

//str = "Raju" //not a palindrome 

revstr3 = str3.split("").reverse().join("")


if(str3 === revstr3){

    console.log("given string is a palindrome")
}
else{

    console.log("given string is not a palindrome")
}

//length // find count of chars 

str = "    Dhasharath  "

console.log(str.length)
//concat 

// toUpperCase()

str = "    This Is a JS STRINGS class     "

// toLowercase()

console.log(str.toUpperCase())

console.log(str.toLowerCase())


// .trim()  // remove whites spaces 

console.log(str.trim())

// trimStart()

// trimEnd()

// includes()

console.log(str.includes("Raju") ) // true 
 

str = "Playwright is very easiset automation tool"

console.log(str[0])

console.log(str.charAt(0))

console.log(str.substr(0, 10))

str = "10"

num1 = Number(str)

console.log(typeof(num1))


num2 = 45 

str5 = String(num2)

console.log(typeof(str5))


usernametext = "Username : Admin"

username = usernametext.split(" ")[2]

console.log(username)

