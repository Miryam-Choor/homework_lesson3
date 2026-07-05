const fs = require('node:fs');
const fs2 = require('node:fs/promises');
const Employee = require("./Employee");

let e1 = new Employee(6, "Tami", 10000);
let e2 = new Employee(10, "Yael", 9000);
let e3 = new Employee(9, "Chana", 12300);

const content = (e) => 
    `id: ${e.id}\nname: ${e.name}\nsalary: ${e.salary}`;

fs.appendFileSync(`employees-data/${e1.name}.txt`, content(e1));
fs.appendFile(`employees-data/${e2.name}.txt`, content(e2), (err) => {
    if (err)
        console.log("the action is failed.");
    else {
        console.log("the action successfuly finished.");
    }
})
fs2.appendFile(`employees-data/${e3.name}.txt`, content(e3))
    .then(() => 
        console.log("the action successfuly finished."))
    .catch ((err) => 
        console.log("the action is failed.", err))