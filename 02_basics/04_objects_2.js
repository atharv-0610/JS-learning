// const tinderUser = new Object()
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Atharv"
tinderUser.isLoggedIn = false

console.log(tinderUser);

const regularUser = {
    email: "test@test.com",
    fullname: {
        userfullname: {
            firstname: "Atharv",
            lastname: "Walekar"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = {obj1, obj2}
// const obj3 = Object.assign({}, obj1 , obj2, obj4)  //{} is used as a target and "obj1 , obj2, obj4" and this  used as source 
//Copy the values of all of the enumerable own properties from one or more source objects to a target object. Returns the target object.

const obj3 = {...obj1, ...obj2, ...obj4}
//console.log(obj3);

const users = [
    {
        id: 1,
        email: "atharvwalekar@gmail.com"
    },
     {
        id: 3,
        email: "atharvwalekar@gmail.com"
    },
     {
        id: 2,
        email: "atharvwalekar@gmail.com"
    }
]

users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser)); //this prints the datatype of values 
console.log(Object.values(tinderUser)); // this prints all the values only 
console.log(Object.entries(tinderUser)); // this prints both values and data type in seprate way array

console.log(tinderUser.hasOwnProperty('isLoggedIn')); // it checcks and tells that given value is available or not in true/false 


const course = {
    coursename: "Ethical Hacking",
    price: "9999",
    courseInstructor: "Atharv"
}

// course.courseInstructor

const {courseInstructor: instructor} = course //object de-structuring 
console.log(instructor);


// JSON API format in Objects
{
    // name: "Atharv",
    // coursename: "Ethical Hacking",
    // price: "Free"
}

// [
//     {},
//     {},
//     {}
// ] //JSON format in Array