const accountId = 125887
let accountEmail = "Test@test.com"
var accountPassword = "12345"
accountCity = "Pune"
let accountState ="Maharastra"

//accountId = 2 //not Allowed

accountEmail = "demo@demo.com"
accountPassword = "222222"
accountCity = "Mumbai"

console.log(accountId);

/*
not use a var 
because of issue in block scope and functional scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])