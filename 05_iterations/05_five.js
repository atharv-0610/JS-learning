const coding =["JS", "Ruby","Python", "Java", "C++"]

coding.forEach(function (val) {
    console.log(val);
    
})

// Arrow function

coding.forEach( (item) => {
    console.log(item);
} )

function printMe(item){
    console.log(item);
    
}
coding.forEach(printMe)

coding.forEach( (item, index, arr) => {
    console.log(item, index, arr);
    
} )

const mycoding = [
    {
        languageName: "javascript",
        langaugeFileName: "JS"
    },
    {
        languageName: "python",
        langaugeFileName: "Py"
    },
    {
        languageName: "Ruby",
        langaugeFileName: "rb"
    },
    {
        languageName: "C++",
        langaugeFileName: "cpp"
    },
]

mycoding.forEach(  (item) => {
    console.log(item.languageName);
    
}  )