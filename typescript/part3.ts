const person ={name:"Guga",age:27} as const;
person.age=28;
const updated={...person,age:28};
console.log(person)