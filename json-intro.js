const person = 
{
    name: "David",
    age: 19,
    isEmployee: true,
    salary: 50000,
    role: "Developer",
    friends: ["Trevor", "Franklin", "Jones"]
}

console.log(person, typeof person)

const personJSON = JSON.stringify(person)

console.log(personJSON, typeof personJSON)

const parseJSON = JSON.parse(personJSON)

console.log(parseJSON, typeof parseJSON)