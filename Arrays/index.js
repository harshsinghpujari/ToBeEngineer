
// const numbers = [12, 25, 37, 48, 59, 62];

// const target = 48;


// for (let index = 0; index < numbers.length; index++) {
//   if (numbers[index] === target) {
//     console.log(index);
    
//   }
// }



//2)
// const numbers = [5, 10, 15, 20, 25];

// const target = 100;
// let state = false;

// for (let index = 0; index < numbers.length; index++) {
//   if (numbers[index] === target) {
//       state = true;
//       break;
//   }
  
// }

// console.log(state);


//3) 
// const numbers = [10, 20, 10, 30, 10, 40, 10];

// const target = 10;

// let count = 0;

// for (let index = 0; index < numbers.length; index++) {
//   if(target === numbers[index]) {
//     count++;
//   }
  
// }

// console.log(count);


// 4) 
// const numbers = [5, 10, 20, 10, 30, 10];

// const target = 10;
// let required = -1;

// for (let index = 0; index < numbers.length; index++) {
//   if (numbers[index] === target) {
//     required = index;
//     break;
//   }
// }

// console.log(required);



//5) 
//1.  10,000 comparisons,
//2. o(n)
//3. no


























// const numbers1 = [10, 20, 40, 50];//insert at index 2

// for (let index = numbers1.length; index > 2; index--) {

//   numbers1[index] = numbers1[index-1];
// }

// numbers1[2] = 30;

// console.log(numbers1);



// const numbers = [10, 20, 30, 40, 50];//delete at index 2

// for (let index = 2; index < numbers.length; index++) {

//   numbers[index] = numbers[index+1];
// }

// console.log(numbers);

//its simple beccause inserting an element at the begining of an array will involve shifting all other arrays from there position which is directly proprotional to number of arrays. and at the end you do not need to shift other arrays.  






// const numbers1 = [10, 20, 30, 40];

// // numbers.unshift(5);

// // numbers.splice(2,0,25)

// const numbers = [10, 20, 30, 40, 50];

// numbers.pop();
// numbers.shift();
// numbers.splice(1,1);
// console.log(numbers);



// const numbers = [12, 7, 25, 8, 40, 13, 60];

// let largest=0;
// let smallest = numbers[0];

// for (let index = 0; index < numbers.length; index++) {
//   const element = numbers[index];
//   if (largest<element) {
//     largest = element;
//   }
//   if(smallest>element){
//     smallest = element;
//   }
// }

// console.log(largest);
// console.log(smallest);
// console.log(largest - smallest);



// const number1 = [10, 20, 30, 40, 50];

// //1) 
// for(let i=0; i<number1.length; i++) {
//   console.log(number1[i]);
  
// }
// console.log("====================================")

// //2)
// for (j=number1.length-1; j>=0; j-- ) {
//   console.log(number1[j]);
  
// }
// console.log("====================================")

// //3)
// let sum =0;

// for (i=0; i<number1.length; i++) {
//   sum = sum + number1[i];
// }
// console.log(sum);

// console.log("====================================")

// //4)
// const value = [2, 5, 8, 11, 14, 17, 20];

// let count=0;

// for(i=0; i<value.length; i++) {
//   if (i%2===0) {
//     count++;
//   }
// }
// console.log(count);//4

// console.log("====================================")


// //5) In the context of arrays, o(1) complexity defines time taken to retrive or traverse an array which in this case is o(1) which means any value in array can directly accessed using indexes without needing to traverse every other element one by one. whereas o(n) linear time complexity means that the time taken depends directly on number of elements which in this case is n.


