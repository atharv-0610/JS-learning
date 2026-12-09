 // {} in object is for object Declrartion a
 // {} in unction or if any condition loop then it is called scope 
let a = 300 
 if (true){
    let a = 10
    const b = 20
    console.log("INNER: ", a);
    // var c = 30
}

for (let i = 0; i < Array.length; i++) {
    const element = Array[i];
}


 console.log(a);
//  console.log(b);
//  console.log(c);
 