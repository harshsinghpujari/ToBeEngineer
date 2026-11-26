// 1)

const numbers = [5, 10, 15, 20, 25, 30, 35, 40, 45];

function binarySearch (arr, target) {
  
  let start = 0;
  let end = arr.length-1;

  for (; start <=end; ) {
    
    let mid = Math.floor(start+end/2);


    console.log(start, end, mid, arr[mid]);
    
    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid]<target){
      start = mid + 1;
    }
    else {
      end = mid - 1;
    }
  }

  return -1;

}

console.log(binarySearch(numbers, 40));


//3

// 1) 64
// 2) 32
//3) 