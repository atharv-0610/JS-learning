 // {} in object is for object Declrartion a
 // {} in unction or if any condition loop then it is called scope 
let a = 300 
 if (true){
    let a = 10
    const b = 20
    // console.log("INNER: ", a);
    // var c = 30
}

for (let i = 0; i < Array.length; i++) {
    const element = Array[i];
}


 console.log(a);
//  console.log(b);
//  console.log(c);
 

function one(){
    const username = "Atharv"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);

    two()
    
}

// one()

if (true) {
    const username = "atharv"
    if (username === "atharv") {
        const website = " youtube"
        // console.log(username + website);     
    }
    // console.log(website);   
}

// console.log(username);

//********************** Interesting  *********************/
addone(5)
function addone(num){
return num + 1
} // syntax 1




const addTwo = function(num){
    return num + 2
}

addTwo(5)  //syntax 2