// let obj = { arr: [1, 2, 3, [5, 6, 7, [8, 9, [10]]]] };
// let result = [];
// let mainArray = obj.arr;
// function printArr(data) {
//   for (let i = 0; i < data.length; i++) {
//     if (Array.isArray(data[i])) {
//       printArr(data[i]);
//     } 
//     else {
//       result.push(data[i]);
//     }
//   }
// }
// printArr(mainArray);
// console.log(result);


// let arr1=[1,2,2,3,1,4,2];
// let obj1={};
// for(let i=0;i<arr1.length;i++){
//   let c=0;
  
//   for(let j=0;j<arr1.length;j++){
//    obj1[key]++;
//     }
//   }
// }



// way 2 
// let arr=[11,2,2,2,3,4];
// let temp=[];
// for(let i=0;i<100;i++){
//   temp[i]=0;
// }
// for(let i=0;i<arr.length;i++){
//   temp[arr[i]]++;
// }
// let obj={};
// for(let i=0;i<100;i++){
//   if(temp[i]>0){
//     obj[i]=temp[i];
//   }
// }
// console.log(obj);


// way 3
// let array=[1,1,1,2,3,3,3,3];
// let obj1={};
// for(let num of array){
//   if(obj1[num]){
//     obj1[num]++;
//   }
//   else{
//     obj1[num]=1;
//   }
// }
// console.log(obj1);

//way 4
// for(let num of arr2){
//   obj2[num]=[obj[num]||0]+1;
// }
// console.log(obj2);


//
let arr3=[2,4,5,4,6,6,1,1,1];
let temp1=[];
for(let i=0;i<arr3.length;i++){
  temp1[i]=0;
}
for(let j=0;j<100;j++){
  temp1[arr3[j]]++;
}
let final=[];
let indx=0;
for(let i=0;i<100;i++){
  if(temp1[i]>1){
    final[indx]=i;
    indx++;
  }
}
console.log(final);


// 
// let arr=[2,4,5,4,6,1,1,1];
// let res=[];
// let index=0;
// for(let i =0;i<arr.length;i++){
//   let count=0;
//   for(let j=i+1;j<arr.length;j++){
//     if(arr[i]==arr[j]){
//       count++;
//     }
//   }
//   if(count>1){
//     res[index]=arr[i];
//     index++;
//   }
// }
// console.log(res);


// optimal
let arr=[2,4,5,4,6,1,1,1];
let obj={};
let dup=[];
for(let num of arr){
  obj[num]=[obj[num]||0]+1;
}
for(let key in obj){
  if(obj[key]>1){
    dup.push(Number(key));
  }
}
console.log(dup);

// map funct
function mappFunct(array,size){
  for(let i=0;i<size;i++){
    array[i]+=1;
  }
  return array;
}
//filter funct
function filtering(array,size){
  let result=[];
  let indx=0;
  for(let i=0;i<size;i++){
    if(array[i]%2==0){
      result.push(array[i]);
    }
  }
  return result;
}
//3\
let array=[1,2,3,4,5,6,11];
let size=array.length;
let output=mappFunct(array,size);
console.log(output);

let output2=filtering(array,size);
console.log(output2);

