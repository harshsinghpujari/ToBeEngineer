const numbers = [5, 3, 8, 4, 2];  

for (let index = 1; index < numbers.length; index++) {
  
  let key = numbers[index];
  let j = index-1; 
  while(j>=0 && numbers[j]>key) {
    numbers[j+1] = numbers[j];
    j--;
  }

  numbers[j+1] = key;

}

console.log(numbers);
