const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: 'Ruby',
    swift: 'swift by apple'
}

for (const key in myObject) {
    // console.log(`${key} shortcut is for ${myObject[key]}`);
    
}

// Array syntax

const programming = ["JS", "Ruby", "python", "C++", "java"]

for (const key in programming) {
    console.log(programming[key]);
    
}

// const map = new Map()   
// map.set('IN', "India")
// map.set('US', "United-States of America")
// map.set('FR', "France")

// for (const key in map) {
//     console.log(key);
// }