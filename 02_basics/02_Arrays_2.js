const marvel_heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["flash", "superman", "batman"]

// marvel_heros.push(dc_heros)

// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

const allHeros = marvel_heros.concat(dc_heros) // concat is used for to combine 2 or more arrays 
console.log(allHeros);

// another method using spread

const all_new_Heros = [...marvel_heros, ...dc_heros]
console.log(all_new_Heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
const real_another_array = another_array.flat(Infinity) //Returns a new array with all sub-array elements concatenated into it recursively up to the specified depth.
console.log(real_another_array);

console.log(Array.isArray("Athar"))
console.log(Array.from("Athar"))
console.log(Array.from({name: "Athar"})) //interesting

let score1 = 100 
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3)); //Returns a new array from a set of elements.


