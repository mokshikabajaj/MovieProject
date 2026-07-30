//default destruction
// let nums=[1,2,3,4];
// let [a,b,c=0,d]=nums;
// console.log(a);
// console.log(c);
// console.log(d);


// let array=[10,20,[30,40]];
// let [a,b,[c,d]]=array;
// console.log(c);
// console.log(d);

//objects(DESTRUCTION):
// let obj={
//     name:"Raghav",
//     rollno:1034,
//     age:19
// }
// let data =obj.name;
// console.log(data);
// let {name,rollno,age}=obj;
// console.log(name);

// // to change key name while calling
// let obj2={
//     name:"Raghav",
//     rollno:1034,
//     age:19
// }
// let {name:newName , rollno:id ,age}=obj2;
// console.log(id);

// let student={
//     name:"Aman",
//     marks:{
//         math:80,
//         phy:90
//     }
// }
// let {name,marks:{math,physics}}=student;
// console.log(math); //80

//rest opr .
// let arr=[1,2,3];
// console.log(...arr); //1 2 3
// let duplicate=[...arr];
// duplicate[1]=2000;
// console.log(arr);       // [1, 2, 3]
// console.log(duplicate); //[1, 2000, 3]

//ASSIGNMENT :
//1)
let marks=[25,28,60,70,80];
let [a,b,...rest]=marks;
console.log(a , b);
console.log("External marks",rest);
let total = 0;
for(let i=0;i<rest.length;i++){
    total+=rest[i];
}
console.log(`Total External Marks: ${total}`);

//2.
let employee = { 
id: 101, 
name: "Amit", 
department: "IT", 
salary: 60000 
}; 
console.log("Name: ",employee.name);
console.log("Department: ",employee.department);
let {department:dept}=employee;
console.log(dept); //IT , if we write department it will give error .

//3.
let jsonData = '{"productName":"Laptop","price":75000,"brand":"Dell"}';
let jsObj=JSON.parse(jsonData);
console.log("Product: ",jsObj.productName); // Laptop;
console.log("Price: ",jsObj.price);// Laptop;

//4.
let user = { 
username: "rahul123", 
email: "rahul@gmail.com", 
age: 21 
}; 
let JSONuser=JSON.stringify(user);
console.log(JSONuser);                   //{"username":"rahul123","email":"rahul@gmail.com","age":21}

//5.
let profile = { 
name: "Riya", 
address: { 
city: "Delhi", 
pincode: 110001 
} 
};
//Shallow Copy
let profileShallow={...profile};
profileShallow.city="Mumbai";
console.log(profileShallow.city);
console.log("Original Profile City:",profile.address.city);
