// let a=prompt("enter a number");
// console.log(typeof(a));
// let temperature=Number("34.7");
// let humidity=Number("65");
// let rainDetected=Boolean("false");
// let windSpeed=Number("12.5");
// if(temperature>35 && humidity>60){
//     weatherAlert=true;
// }
// else{
//     weatherAlert=false;
// }
// if (rainDetected==true && windSpeed>15){
//     console.log("Storm warning");
// }
// else{
//     console.log("Weather Normal");
// }



//2.
// let unitsConsumed=Number("275");
// let pricePerUnit=Number("6.5");
// let subsidyAvailable=Boolean("true");
// totalBill=unitsConsumed*pricePerUnit;
// if (subsidyAvailable==true){
//     totalBill=totalBill-(totalBill*0.10);
// }
// if (totalBill>15000){
//     totalBill=totalBill + (totalBill*0.18);

// }
// console.log(totalBill);


//3.
// let callCount=Number("7");
// let fireAlert="true";
// fireAlert=(fireAlert==true);
// let policeAlert=("false");
// policeAlert=(policeAlert==false);
// let medicalAlert=Boolean("false");
// medicalAlert=(medicalAlert==false);
// callCount+=1;
// console.log(callCount);
// if ((fireAlert==true && policeAlert==true)||(fireAlert==true && medicalAlert==true) || medicalAlert==true && policeAlert==true){
//     console.log("HIGH PRIORITY");
// }
// else if (callCount>=8){
//     console.log("MEDIUM PRIORITY");
// }
// else{
//     console.log("LOW PRIORITY");
// }


//4.
// let enteredId=Number("1001");
// let systemId=1001;
// let enteredPin=Number("7890");
// let systemPin=7890;
// let isAdmin="false";
// isAdmin=(isAdmin==false);

//5. 
// let str="hello";
// for (let i of str){
//     console.log(i);    //h
//                       // e
//                      //2 l
//                        //o



//take num from user again and again unless its correct one . 
// let gameNum=25;
// let userNum=prompt("guess the game number:"); //prompt return a string number. 
// while(userNum=gameNum){
//     userNum=prompt("OHHH ! YOU ENTERED WRONG NUM, guess the game number AGAIN:");
// }
// console.log("you entered right number:",userNum);


//concatenate strings. 
// let str1="look";
// let str2="rainbow";
// let res=str1.concat(str2);
// console.log(res);

//                                                                                                                          //ARRAYS  
// let arr1=[true,"hello",2];         //literal method
// let arr2=new Array(1,3,5);         //constructor method
// console.log(arr1);
// console.log(arr2);
// console.log(typeof(arr1));     //object

// console.log(arr1[1]);          //index 1 wala 
// arr1[0]=false;
// console.log(arr1);             //[false, 'hello', 2]
// console.log(arr1.length);

// arr1.start="bye";
// console.log(arr1.start);        //bye


// for (let val of arr2){          // 1 3  5  (on nxt  lines each .)
//     console.log(val);
// }
    
// obj={
//     1: "shell",
//     2:"beaches",
//     3:"sand",
//     4:"sunset"
// }
// console.log(Object.keys(obj));           // ['1', '2', '3', '4']

// //.push()
// let arr3=[true,"hello",2,4,5];
// arr3.push(6);
// console.log(arr3) ;                     // [true, 'hello', 2, 4, 5, 6]
// arr3.pop();
// console.log(arr3) ;                     // [true, 'hello', 2, 4, 5]

// //shift()       ~remove 1st elem
// arr3.shift();                           //['hello', 2, 4, 5]
// console.log(arr3);
// //unshift()         ~add elem at 1st
// arr3.unshift("hi");
// console.log(arr3);                      // ['hi', 'hello', 2, 4, 5]
// //slice(strting pt,ending pt.)










// //QUEST PRACTICE
// //1.
// let arr=[10,20,30,40];
// console.log(arr);
// console.log(arr[0]);
// arr.push(50);
// console.log(arr);
// arr.pop()
// console.log(arr);

// //2.
// let fruits=["apple","cherry","banana","strawberry"];
// console.log(fruits.length); //4
// for(let val of fruits){
//     console.log(val);
// }
// fruits[0]="mango";   // or else can use push()
// console.log(fruits);


// //3.
// let student={
//     name:"mokshika" , age:18, course: "cse ai/ml"};
// console.log(student);
// student["age"]=20;         //changing val of age
// student["city"]="yamuna nagar";   //add new key val . 
// console.log(student);                  //{name: 'mokshika', age: 20, course: 'cse ai/ml', city: 'yamuna nagar'}

// //5.
// console.log("Javascript is easy ");
// console.info("this is a shortcut");
// console.warn("This area is under cnstruction !")
// console.error("type in correct grammer");
// let x=8.99;
// console.log(typeof(x));  //number

// //4.
// let mobile={
//     brand:"Samsung" , price:50000 ,color:"blue"
// }
// console.log(mobile["brand"]);
// mobile["color"]="navy blue";
// mobile["isAvailable"]="yes";
// console.log(mobile);

// //6.
// let colors=["pink","white","violet"];
// console.log(colors);
// colors.push("green");
// colors.pop();
// console.log(colors);

// //7.
// let cities=["patiala","delhi","ambala","yamuna nagar","amritsar"];
// console.log(cities.length);    //5
// //rest already done.

// //8.
// marks=[44,78,90,98,65];
// let sum=0;
// for(let val of marks){
//     console.log(val);
//     sum+=val
// }
// let avg=sum/5;
// if(avg>=40){
//     console.log("Pass");
// }
// else{
//     console.log("fail");
// }

// //9.
// let subj=["eng","math","science","punjabi","arts"];
// subj.push("history");     //add at last
// subj.pop();               // remove last
// subj.shift();             //remove 1st elem
// subj.unshift("comp");     // add at 1st position of array
// console.log(subj);

// //10.
// let numbers=[1,2,3,4,5,6,7,8,9,10];
// console.log(numbers);
// newNumbers=numbers.slice(2,6);
// console.log(newNumbers);         //[3, 4, 5, 6]
// newNumbers[2]=11;         // change at 2 index
// console.log(newNumbers);
// console.log(numbers);       // no chnge in original array!!!

//11. same
//12.

//CLASS WORK
// let a=2;
// a=4;
// console.log(a); //4 

// But when we use const :
// const val=7;
// val=9;
// console.log(val);   // type Error

//eg.2 
// const data=[1,2,3,4,5];
// data[0]=10;
// console.log(data); //TypeError

let data=[1,2,3,4,5,6]
// console.table(data);
//output:
                            //  (index) Value
                                // 0	1
                                // 1	2
                                // 2	3
                                // 3	4
                                // 4	5
                                // 5	6

// to show a msg " with an OK button popup "only                                 // Array(6)
// alert("stay active");

// let a=prompt("enter val",8);  //8 is default val that will be on enter val on own . 
// console.log(a);


//🎀FUNCTIONS🎀:
// function greet(name){
//     console.log("hello",name);
// }
// greet();                        //hello undefined (bcoz no val )

//rest oprator(...)
// function result(...marks){
//     console.log(marks);
// }
// result(10,20,30,40) ;             // [10, 20, 30, 40]

//obj parametr
// function display({age,name}){
//     console.log(name);
//     console.log(age);
// }
// display({age:18,name:"Prisha"});

//global scope
// let name="Rahul";
// console.log(name);  //rahul
// function greet(){
     
//     name="riya";
//     console.log(name); 
// }

// greet();     //Rahul
// console.log(name);    //riya

//shadowing
// let x=10;
// function demo(){
//     let x=20;           //agr "let" nhi likha toh original b changedddd
//     console.log(x);
// }
// demo(); //20
// console.log(x); //10

// let area=r =>{
//     console.log(3.14*r*r);
// };
// area(2);

// const enrollments = [
//     { studentName: "Amit", courseId: 101 },
//     { studentName: "Sara", courseId: 102 }
// ];

// const allCourses = [
//     { id: 101, title: "React JS" },
//     { id: 102, title: "Node JS" }
// ];
// const EnrollmentObj=enrollments.map((enr)=>{
//     const foundCourse=allCourses.find((cour)=>{
//         return enr.courseId==cour.id;
//     })
//     return{
//         student:enr.studentName,
//         course:foundCourse.title
//     }
// })




// let student ={
//     name:"Raghav",
//     rollNo:1023,
//     display:function(){
//         console.log(student.name);
//         console.log(student.rollNo);
//     }
// }
// student.display()
// console.log(student.name);


// let student ={
//     name:"Raghav",
//     rollNo:1023,
//     display:function(){
//         console.log(this.name);
//         console.log(this.rollNo);
//     }
// }
// student.display()

// let a=3;
// function outer(){
//     let b=2;
//     function inner(){
//         let c=5;
//         console.log(this.c);
//     }
//     inner();
// }
    
// outer();

// function getPassed(arr){
//     let passed=[];
//     for(let i=0;i<arr.length;i++){
//         if(students[i].marks>=40){
//             passed.push(students[i]);
//         }
//     }
//     return passed
// };

// function SumOfNums=(arr)=>{
//     let total=0;
//     let sum=arr.filter((nums)=>{
//     for(let i=0;i<nums.length;i++){    
//         if(typeof(nums)=="number"){
//             total+=nums;
//         }
//     }
//     return nums;
//     })
// }

// const multiply=(a,b)=>{
//     return a*b;
// }

// //no. ka square by arrow
// const Square=((a)=>{a*a});

// //area of rectangle
// const Area=(base,ht)=>{0.5*base*ht};

// //simple greet
// const greet=()=>{
//     "hello , GoodMorning"
// }

// const ProductsArray=Products.map((item)=>{
//     let Names=[];
//     for(let i=0;i<item.length;i++){
//         Names.push(Products[i].name);
//     }
//     return Names;
// })

// const AddGrace = (result)=>{
//     return marks.map((item)=>item+5);
// }

// const getEligibleStudents=(Students)=>{
//     return students.filter((item)=>student.cgpa>=7.0);
// }

// const Availability=(items)=>{
//     return items.filter((item)=>item.availabile=='true');
// }
// const SmallNums=(friends)=>{
//     return friends.filter((frnd)=>{frnd.length<5});
// }


// const TotalBill=Prices.reduce((acc,curr)=>{
//     return acc+curr;
// },0);

// const prices = [500, 1200, 3000, 800, 1500];
// const PricesFiltering=prices.filter((price)=>{price>1000;
//     const Dicount=price.map((discAmt)=>{ return discAmt-100;

//     });

// });            


// const inventory = [
//   { item: 'Laptop', details: { price: 50000, quantity: 5 } },
//   { item: 'Mouse', details: { price: 500, quantity: 0 } }, // Ye out of stock hai
//   { item: 'Keyboard', details: { price: 1500, quantity: 10 } },
//   { item: 'Monitor', details: { price: 10000, quantity: 0 } } // Ye bhi out of stock hai
// ];
// const InStock=inventory.filter((x)=>{
    
//     if(x.details.quantity!=0){
//         return x;
//     }
// });
// const TotalStockValue=InStock.map((x)=>{
//     return x.details.price * x.details.quantity;
// })
// console.log(TotalStockValue);

// const fruits = ['apple', 'banana'];
// const UpperArr=fruits.map((x)=>{
//     return x.toUpperCase();
// })
// console.log(UpperArr);

// const prices = [100, 200, 300, 400];
// const DiscountedPrice=prices.map((item)=>{
//     return item -(item *0.10);
// })
// console.log(DiscountedPrice);

const countries = ['Finland', 'Sweden', 'Denmark', 'Norway', 'IceLand'];
//1.Use forEach to console.log each country in the countries array.
const EachCountry=countries.forEach((country)=>console.log(country));
console.log(EachCountry);
//2.Use map to create a new array by changing each country to uppercase in the countries array.
const ToUpper=countries.map((country)=>{
    return country.toUpperCase();
})
console.log(ToUpper); //['FINLAND', 'SWEDEN', 'DENMARK', 'NORWAY', 'ICELAND']
//3.Use filter to filter out countries containing land.
const FindLand=countries.filter((country)=>country.includes("land")
)
console.log(FindLand);//['Finland']
//4.Use filter to filter out countries having six character.
const SixChar=countries.filter((country)=>country.length===6);
console.log(SixChar);// ['Sweden', 'Norway']
//5.Use filter to filter out countries containing six letters and more in the country array.
const MoreThanSixChar=countries.filter((country)=>country.length>=6);
console.log(MoreThanSixChar);//['Finland', 'Sweden', 'Denmark', 'Norway', 'IceLand']
//Use filter to filter out country start with 'E';
const StartsWithE=countries.filter((country)=>country.startsWith('E'));
console.log(StartsWithE); //[]
//Use reduce to concatenate all the countries and to produce this sentence: Estonia, Finland, Sweden, Denmark, Norway, and IceLand are north European countries
const concatstrs=countries.reduce((sent)=>sent.concat(sent));
console.log(concatstrs);



// let n=5;
// for(let i=0;i<n;i++){
//     for(let j=0;j<i;i++){
//         console.log("*");
//     }
// }

//ARRAYS\
// const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24];
// //sort array and find min max range.
// ages.sort((a,b)=>a-b);
// console.log(ages); //sorted arr
// let min=ages[0];
// let len=ages.length;
// let max=ages[len-1];   // or let max=ages.at(-1)
// console.log(`max = ${max} , min = ${min}`);
// // find avg of ages
// let sum=0;
// for(let num of ages){
//     sum+=num;
// }
// console.log(sum);
// let avg=sum/len;
// //find range of ages (max-min )
// let range=max-min;
// //find median age ( one middle or 2 middle )


// const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey']
// //add 'Meat' in the beginning of your shopping cart if it has not been already added
// if (shoppingCart[0]!="Meat"){
//     shoppingCart.unshift("Meat");
// }
// console.log(shoppingCart);    // ['Meat', 'Milk', 'Coffee', 'Tea', 'Honey']
// //add Sugar at the end of you shopping cart if it has not been already added
// let len = shoppingCart.length;
// if(shoppingCart[len-1]!="Sugar"){
//     shoppingCart.push("Sugar");
// }
// console.log(shoppingCart);     // ['Meat', 'Milk', 'Coffee', 'Tea', 'Honey', 'Sugar']
// //remove 'Honey' if you are allergic to honey
// let HoneyIdx=shoppingCart.indexOf("Honey");
// shoppingCart.splice(HoneyIdx,1);
// console.log(shoppingCart);   // ['Meat', 'Milk', 'Coffee', 'Tea', 'Sugar']
// //modify Tea to 'Green Tea'
// let TeaIdx=shoppingCart.indexOf("Tea");
// if(TeaIdx!=-1){
//     shoppingCart.splice(TeaIdx,1,"Green Tea");
// }
// console.log(shoppingCart);       //['Meat', 'Milk', 'Coffee', 'Green Tea', 'Sugar']

//2nd largest arrayyy
// const arr2 = [12, 35, 1, 10, 34, 1, 35];
// let arr=arr2;
// console.log(arr);
// arr.sort((a,b)=>a-b);
// let len=arr.length;
// let largest=arr[len-1];
// let count=0;
// for(let i=0;i<arr.length;i++){
//     if (arr[i]==largest){
//         count++;
//     }
// }
// let secLar=arr[len-count-1];
// console.log(secLar);


//move Zeros to the end 
// const arr = [0, 1, 0, 3, 12];
// let len=arr.length;
// let count=0;
// for(let i=0;i<arr.length;i++){
//     if(arr[i]==0){
//         count++;
//         arr.splice(i,1);
//         i--;
//     }
// }
// console.log(arr);
// for(let j=0;j<count;j++){
//     arr.push(0);
// }
// console.log(arr);   // [1, 3, 12, 0, 0]

//array ke last elem ko starting mein laana 
// const arr = [1, 2, 3, 4, 5];
// LastElem=arr[arr.length-1];
// arr.unshift(LastElem);
// arr.pop();
// console.log(arr);

//jitne k utne shift from end :
// const arr = [1, 2, 3, 4, 5];
// let k=prompt(Number("Enter val of k:"));
// for(let i=0;i<k;i++){
//     let lastElem=arr[arr.length-1];
//     arr.unshift(lastElem);
//     arr.pop();
// }
// console.log(arr);

//check for prime no.
// let num=prompt("Enter number:");
// let isPrime=1;
// if(num<=1){
//     isPrime=0;   
// }if(isPrime!=0){
//     for(let i=2;i<num;i++){
//         if(num%i==0){
//             isPrime=0;
//             break;
//         }
//         else{
//             isPrime=1;
//         }

//     }
// }
// if(isPrime==1){
//     console.log("its a prime no.");
// }
// else{
//     console.log("Not a prime number");
// }

//check for palindrome 
// let word=prompt("enter word:");
// let wordArr=word.split("");
// let len=wordArr.length;
// let temp=word;
// let rev="";
// while(len>0){
//     let last=wordArr[len-1];
//     rev+=last;
//     wordArr.pop();
//     len--;
// }
// if(temp==rev){
//     console.log('Palindrome');
// }
// else{
//     console.log("Not a palindrome");
// }

//fibonacci series
// let k=prompt("enter val for k:");
// let first=0;
// let sec=1;
// let num;
// let fiboseries=[first,sec];
// for(let i=0;i<k-2;i++){
//     num=first+sec;
//     fiboseries.push(num);
//     first=sec;
//     sec=num;

// }
// console.log(fiboseries);

//factorial
// let num=prompt("enter number:");
// let result=1;
// for(let i=num;i>0;i--){
//     result*=i;
// }
// console.log(result);


// //FUNCTIONS 
// const VowelCount=(str)=>{
//     let count=0;
//     let lowerStr=str.toLowerCase(); //bcoz strings are immutable
//     for(let x of lowerStr){
//         if(x==='a'||x==='e'||x==='i'||x==='o'||x==='u'){
//             count++;
//         }
//     }   
//     return count;
// };
// let result=VowelCount("HeeEEello");
// console.log(result);
// // VowelCount("HeEEEElloo");

// let arr=[1,2,3,4];
// let result=[]
// const SqArr=arr.forEach((x)=>{
//     result.push(x*x);
// });
// console.log(result);           //[1, 4, 9, 16]

// let arr = [1, 2, 3, 4];
// let resultt=arr.forEach((x) => {
//     console.log(x * x); // Ye har number ka square screen par print karega
// });   //alg alg No. print

// let arr2 = [1, 2, 3, 4];
// let arrayPrint=arr2.filter((x) => {
//     return x%2==0; // Ye har number ka square screen par print karega
// });   //alg alg No. print
// console.log(arrayPrint);  //[2,4]
// console.log(typeof(arrayPrint)); //object

// let arr3=[1,4,6];
// let arrSum=arr3.reduce((acc,curr)=>{
//     return curr+acc;
// });
// console.log(arrSum); //11

// let arr4=[9,4,5,6,1,8];
// let Largest=arr4.reduce((acc,curr)=>{
//     return acc>curr? acc : curr;
// })
// console.log(Largest); //9

// //calc product price after discount 
// function calculatePrice(product){

//     let productName;
//     for(let i=0;i<product.length;i++){
//         if(product[i].discount.isPercentage==false){
//             Discount=(product[i].discount.rate/100);
//         }
//         else{
//             Discount=product[i].discount.rate;
//         }
//     totalPrice=product[i].mrp - Discount;
//     productName=product[i].name;
//     }
//     return `The price of ${productName} after discount is ${totalPrice}`

// }


// function calculatePrice(products){
//     return products.map((item)=>{
//     let Totalmrp=0;
    
//     if(item.discount.isPercentage===true){
//          Totalmrp=item.mrp-(item.mrp*item.discount.rate/100);
//     }
//         else{
//             Totalmrp=item.mrp-item.discount.rate;
//         }
      
//         return `The price of ${item.name} after discount is ${Totalmrp}`;
//     });
    
// }

// //print all prime no.s upto n 
// function PrimeNumbers(n){
//     let primes=[];
//     for(let num=2;num<n;num++){
//         let isPrime=1;
//         for(let i=2;i<num;i++){
//             if(num%i===0){
//                 isPrime=0;
//                 break;
//             }
//         }
//         if(isPrime===1){
//             primes.push(num);
//         }
//     }
//     return primes;
// }

// //fibonacci
// function fib_SEquence(n){
//     let first=0;
//     let sec=1;
//     if(n>=1) console.log(first);
//     if (n>=2) console.log(sec);
//     for(let i=1;i<=n-2;i++){
//         let result=first+sec;
//         console.log(result);
//         first=sec;
//         sec=result;
//     }
// }

// function findLargest(arr){
//     let SortedArr=arr.sort((a,b)=>a-b);
//     let len=SortedArr.length;
//     let largest=SortedArr[len-1];
//     return largest;
// }

// const students = [
//   { name: "Rahul", marks: 45 },
//   { name: "Neha", marks: 75 },
//   { name: "Aman", marks: 50 },
//   { name: "Priya", marks: 30 }
// ];
// function getPassedStudents(students){
//     const passStud=students.filter((student)=>{
//         return student.marks>=50;
//     });
//     const passedNames=passStud.map((student)=>{
//         return student.name;
//     });
//     return passedNames;
// }

// function getPassedStudents(students){
//     const pass = students.filter((studentObj) => {
//         return studentObj.marks >= 50; // Object.property ko compare kiya
//     });
//     return pass;
// }

// // 
// const items = ["apple", "Banana", "APPLE", "mango", "Apple"];
// const target = "apple";
// function callItem(items,target){
//     let Lowertarget=target.toLowerCase();
//     let count=0;
//    for(let x of items){
//     if(x.toLowerCase()==Lowertarget){
//         count++;
//     }
//    }
//     return count;
// }
// let result=callItem();
// console.log(result);


// //Sum of even no.s 
// const numbers = [1, 2, 3, 4, 5, 6];
// function SumOfEven(numbers){
//     const EvenNum=numbers.filter((num)=>num%2==0);
//     const Sum=EvenNum.reduce((total,num)=>{
//         return total+num;
//     },0);
// }

// //calculate total bill (price * qty)
// const cart = [
//   { name: "Laptop", price: 50000, quantity: 1 },
//   { name: "Mouse", price: 500, quantity: 2 },
//   { name: "Keyboard", price: 1000, quantity: 1 }
// ];

// function calculateTotal(cart){
//     const Prices=cart.map((item)=>{
//         let price=item.price;
//         let qty=item.quantity;
//         let TotalPrice = price*qty;
//     })
//     return TotalPrice;
// }

// // get full names : ["Rahul Kumar", "Neha Sharma", "Aman Singh"]
// const users = [
//   { firstName: "Rahul", lastName: "Kumar" },
//   { firstName: "Neha", lastName: "Sharma" },
//   { firstName: "Aman", lastName: "Singh" }
// ];
// function getFullNames(users){
//     const names=users.map((item)=>{
//         let fullname=item.firstName + " "+ item.lastName;
//         return fullname;
//     });
//     return names;
// }
// // only those ages wale name jo 18or 18+ h in new array
// const guests = [
//   { name: "Ali", age: 16 },
//   { name: "Pooja", age: 22 },
//   { name: "Kabir", age: 19 },
//   { name: "Riya", age: 15 }
// ];
// function getVIPs(guests){
//     const age18=guests.filter((Perage)=>{
//         return Perage.age>=18;
//     })
//     const VIPS=age18.map((names)=>{
//         return guests.name;
//     })
//     return VIPS;
// }
// //jo available h usko array mein lao bas  eg here:
// const products = [
//   { name: "Phone", price: 20000, inStock: true },
//   { name: "Charger", price: 500, inStock: false },
//   { name: "Earphones", price: 1500, inStock: true },
//   { name: "Case", price: 300, inStock: false }
// ];
// function getAvailableItems(products){
//     const avail=products.filter((item)=>{
//         return item.inStock==true;
//     });
//     const prodList=avail.map((items)=>{
//         return items.name;
//     })
//     return prodList;
// }

// //changing values to corretct data type;
// let temp="34.7";
// let numTemp=Number(temp);

// let strInt="34";
// let NumInt=Number(strInt);
// //***IMP****//
// let boolStr="false";
// let boolVal=(boolStr==="true");

//creating obj by user.
// let obj={};
// let n=prompt();
// for(let i=0;i<n;i++){
//     let key=prompt();
//     let val=prompt();
//     obj[key]=val;
// }
// console.log(obj);

let obj={
    name:"Radha",
    place:"Vrindawan",
    food:"Makhan",
    bird:"peacock",
    enemies:"monsters"
}
//access:
console.log(obj.name);
//add new
obj["name2"]="kanha";
//delete
delete obj.enemies;
//check bird include:
if("bird" in obj){
    console.log("true");
}
console.log(obj);
 //2.
 let obj1={x:10};
 let obj2=obj1;
 // chnge val of x using x2
 obj2["x"]=20;
 console.log(obj1);

let arr=[1,"hii","",56.8];
let len=arr.length;
for(let i=0;i<len;i++){
    if(arr[i] === ""){
        arr.splice(i,1);
    }
}
console.log(arr);    //[1, 'hii', 56.8]

//
let student = {
    name: "Aman",
    rollNo: 101,
    marks: [85, 92, 78, 95, 88]
};
function Result(student){
    arrangedArr=student.marks.sort((a,b)=>a-b);
    let len=arrangedArr.length;
    let largest=arrangedArr[len-1];
    let smallest=arrangedArr[0];
    let count=0;
    for(let i=0;i<len;i++){
        count+=arrangedArr[i];
    }
    let avg=count/len;
    console.log(`Highest Marks: ${largest}`);
    console.log(`Lowest Marks: ${smallest}`);
    console.log(`Average: ${avg}`);
}

//2. calc total bill , price*qty . if total bill>500 -> 10% discount
let cart = [
    { name: "Apple", price: 50, quantity: 3 },  // 150
    { name: "Milk", price: 60, quantity: 2 },   // 120
    { name: "Cheese", price: 300, quantity: 1 } // 300
];
function calculateTotal(cart){
for(let item of cart){
    totalBill+=item.price*item.quantity;
}
if(totalBill>500){
    FinalPrice=totalBill- (totalBill*0.10);
}
return FinalPrice;
}

//age>18 nikalo then sort krke ages ko then unke names ki array print.
let users = [
    { name: "Rahul", age: 15 },
    { name: "Sita", age: 22 },
    { name: "Amit", age: 19 },
    { name: "Zoya", age: 12 }
];
function getAdults(users){
    const age18=users.filter((user)=>{return user.age>=18});
    const arrange=age18.map((a,b)=>a.age-b.age);
    const FinalNames=arrange.map((adults)=>{
        return adults.name;
    })
    return FinalNames;
}
                                                       //PATTERNS
//1.
// *
// **
// ***
// ****
// *****
// let n=prompt(Number());
// let pattern="";
// for(let i=0;i<=n;i++){
//     for(let j=0;j<i;j++){
//         pattern+=j;
//     }
//     pattern+="\n";
// }
// console.log(pattern);

//2. 

// let n=Number(prompt());
// let pattern="";
// for(let i=n;i>0;i--){
//     for(let j=1;j<i;j++){
//         pattern+="*";
//     }
//     pattern+="\n";
// }
// console.log(pattern);

//3.
// 1
// 12
// 123
// 1234
// let n=4;
// let pattern="";
// for(let i=1;i<=n;i++){
//     for(let j=1;j<=i;j++){
//         pattern+=j;
//     }
//     pattern+="\n";
// }
// console.log(pattern);

// ***** 
// **** 
// *** 
// ** 
// * 
// let n=5;
// let pattern="";
// for(let i=n;i>0;i--){
//     for(let j=0;j<i;j++){
//         pattern+="*";
//     }
//     pattern+="\n";
// }
// console.log(pattern);

//
// 1 
// 22 
// 333 
// 4444 
// let n=4;
// let pattern="";
// for(let i=1;i<=n;i++){
//     for(let j=1;j<=i;j++){
//         pattern+=i;
//     }
//     pattern+="\n";
// }

//
// A 
// AB 
// ABC 
// ABCD 
// ABCDE 
// let pattern="";
// let n=5;
// for(let i=1;i<=n;i++){
//     for(let j=1;j<=i;j++){
//         pattern+=String.fromCharCode(64+j);
//     }
//     pattern+="\n";
// }

// 
//     * 
//    ** 
//   *** 
//  **** 
// ***** 
// let n=5;
// let pattern="";
// for(let i=1;i<=n;i++){
//     for(let j=1;j<=n-i;j++){
//         pattern+=" ";

//     }
//     for(let k=1;k<=i;k++){
//         pattern+="*";
//     }
//     pattern+="\n";
// }

//
//     * 
//    *** 
//   ***** 
//  ******* 
// ********* 

// let pattern="";
// let n=4;
// for(let i=1;i<=n;i++){
//     for(let j=1;j<=n-i;j++){
//         pattern+=" ";
//     }
//     for(let k=1;k<=i*2-1;k++){
//         pattern+="*";
//     }
//     pattern+="\n";
// }
// //inverted to make diamind from upper and lower codes :
// //    *
// //   ***
// //  *****
// // *******
// //  *****
// //   ***
// //    *
// for(let i=n-1;i>=1;i--){
//     for(let j=1;j<=n-i;j++){
//         pattern+=" ";
//     }
//     for(let k=1;k<=i*2-1;k++){
//         pattern+="*";
//     }
//     pattern+="\n";
// }
// //
// let user = { username: "Rahul", isPremium: true };
// user["username"]="Rahul_Pro";
// console.log(user);


// //
// const employees = [
//   { 
//       name: "Rahul", 
//       baseSalary: 50000, 
//       performance: { rating: 4, eligibleForBonus: true } 
//   },
//   { 
//       name: "Priya", 
//       baseSalary: 60000, 
//       performance: { rating: 3, eligibleForBonus: true } 
//   },
//   { 
//       name: "Amit", 
//       baseSalary: 45000, 
//       performance: { rating: 5, eligibleForBonus: false } 
//   }]


// const cartt = [
//   { 
//       name: "Wireless Mouse", 
//       price: 800, 
//       details: { category: "Electronics", inStock: true } 
//   },
//   { 
//       name: "Cotton T-Shirt", 
//       price: 400, 
//       details: { category: "Clothing", inStock: true } 
//   }];


// nxt
// const courses = [
//   { title: "HTML Basics", price: 500, rating: 4.2, isPublished: true },
//   { title: "Advanced JS", price: 1200, rating: 4.8, isPublished: true },
//   { title: "React Masterclass", price: 1500, rating: 4.9, isPublished: false },
//   { title: "CSS Styling", price: 800, rating: 3.9, isPublished: true }
// ];
// function getTopCourses(courses){
//    let chosen=courses.filter((item)=>{
//     return item.isPublished === true && item.rating >= 4.0
//    });

//    let finalResult=chosen.map((item)=>{
//     let discountPrice=item.price-(item.price*0.20);
//     return{
//         courseName:item.title,
//         discPrice: discountPrice
//     }
//    });
//    return finalResult;
     

// }


// const menu = [
//   { name: "Paneer Tikka", price: 250, isVeg: true },
//   { name: "Chicken Biryani", price: 350, isVeg: false },
//   { name: "Dal Makhani", price: 180, isVeg: true },
//   { name: "Mutton Korma", price: 400, isVeg: false },
//   { name: "Aloo Gobi", price: 120, isVeg: true }
// ];
// function getBudgetVegMenu(menu){
//     const VegBudget=menu.filter((item)=>{
//         return item.isVeg==true && item.price<=200;
//     });
//     const result=VegBudget.map((x)=>{
//         return{
//             dishName:x.name,
//             displayPrice:"₹"+x.price
//         }
//     })
//     return result;
// }

// //
// const cartItems = [
//   { name: "Pizza", price: 300, quantity: 2 },
//   { name: "Burger", price: 100, quantity: 3 },
//   { name: "Coke", price: 50, quantity: 4 }
// ];
// function calculateTotalBill(cartItems){
//     let total=0;
//     for(let i=0;i<cartItems.length;i++){
//         total+=cartItems[i].price * cartItems[i].quantity;
//     }
//     return total;
// }

// //
// const products = [
//   { name: "Headphones", price: 1500 },
//   { name: "Mouse", price: 800 },
//   { name: "Keyboard", price: 2000 },
//   { name: "Pendrive", price: 500 }
// ];
// function sortByPrice(products){
//     const arrange=products.sort((a,b)=>a.price - b.price );
//     const result=arrange.map((x)=>{
//         return {
//             name:x.name,
//             price:x.price
//         }
//     });
//     return result;
// }

// // 
// const userss = [
//   { id: 101, username: "rahul_dev", isActive: true },
//   { id: 102, username: "priya_coder", isActive: false },
//   { id: 103, username: "amit_js", isActive: true }
// ];

// function getUserById(userss, targetId){
//     for(let i=0;i<userss.length;i++){
//         if(users[i].id==targetId){
//             return userss[i];
//         }
//     }
//     return "User Not Found";
// }

// //
// const inventory = {
//   "Apples": 50,
//   "Bananas": 0,
//   "Oranges": 10,
//   "Grapes": 0,
//   "Mangoes": 5
// };

// function getOutOfStockItems(inventory){
//     let array=[];
//     for(let x in inventory){             // (for .. in) se key milti h 
//         if ( inventory[x]==0){
//             array.push(x);
//         }
//     }
//     return array;
// }
// //
// const studentMarks = {
//   "Maths": 45,
//   "Science": 85,
//   "English": 92,
//   "History": 60,
//   "Computer": 95
// };
// function getTopSubjects(studentMarks){
//     let arr=[];
//     for(let x in studentMarks){
//         if(studentMarks[x]>=80){
//             arr.push(x);
//         }
//     }
//     return arr;
// }

// //
// const productss = [
//       {
//         name:'Boat Rockerz 255 Headphone',
//         mrp:1500,
//         discount:{
// rate: 120,
//          isPercentage:false
// 	}
//       },
//       {
//         name:'Legion Y540 ',
//         mrp:85000,
//         discount:{
// rate: 12,
//          isPercentage:true
// 	}
//       },  
//     ]
// function calculatePrice(productss){
//     let finalPrice;
//     let result=[];
//     for(let i=0;i<productss.length;i++){
//         if (productss[i].discount.isPercentage==true){
//             let discPrice=productss[i].mrp*(productss[i].discount.rate/100);
//             finalPrice=productss[i].mrp-discPrice;
//         }
//         else{
//             finalPrice=productss[i].mrp-productss[i].discount.rate;
//         }
//         let prodName=productss[i].name;
//         result.push( ` The price of ${prodName} after discount is ${finalPrice}`);
//     }
//     return result;
// }


// //
// const guestList = [
//     { name: "Aarav", age: 16, hasVIP: true },
//     { name: "Priya", age: 22, hasVIP: false },
//     { name: "Rohan", age: 15, hasVIP: false },
//     { name: "Kabir", age: 19, hasVIP: true }
// ];
// function AdultsFind(guestList){
//     const age18=guestList.filter((x)=>{ return x.age>=18});
//     const finalRes=age18.map((x)=>{
       
//         return x.name;
//     })
//     return finalRes;
// }


// const feedback = "good bad good excellent bad good";
// function countTimes(feedback){
//     let arr=feedback.split(" ");
//     let GoodC=0
//     let BadC=0;
//     let excellentC=0;
//     for(let i =0;i<arr.length;i++){
//         if(arr[i]=="Good"){
//             GoodC++
//         }
//         else if(arr[i]=="Bad"){
//             BadC++;
//         }
//         else if(arr[i]=="excellent"){
//             excellentC++;
//         }
       
//     }
//     return{
//         Good:GoodC,
//         Bad:BadC,
//         excellent:excellentC
//     }

// }


// //fibonacci
// function fibonacci(n){
//     let a=0;
//     let b=1;
//     let result;
//     if(n>=1) console.log(a);
//     if(n>=2) console.log(b);
//     while(n>0){
//         result=a+b;
//         a=b;
//         b=result;
//         n--;
// }
// return result;
// }

//default destruction
let nums=[1,2,3,4];
let [a,b,c=0,d]=nums;
console.log(a);
console.log(c);
console.log(d);















