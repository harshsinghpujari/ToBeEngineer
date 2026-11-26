const numbers = [29, 10, 14, 37, 13];

let largest;
let maxIndex;

for (let i = 0; i < numbers.length; i++) {

  largest = numbers[i];
  maxIndex = i;

  for (let j = i+1; j < numbers.length; j++) {
    
    if (largest < numbers[j])
    {
      maxIndex = j;
      largest = numbers[j];
    }
  }
  numbers[maxIndex] = numbers[i];
  numbers[i] = largest;
}


console.log(numbers);






























// const numbers = [5, 3, 8, 1, 2];


// for (let index = 0; index < numbers.length; index++) {
  
//   for (let i = 0; i < numbers.length-1-index ; i++) {
  
//     if (numbers[i] > numbers[i+1]) {
//       let temp = numbers[i];
//       numbers[i] = numbers[i+1];
//       numbers[i+1] = temp; 
//     }
    
//   }
// }

// console.log(numbers);