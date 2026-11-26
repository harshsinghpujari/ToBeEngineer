Detailed Revision Notes
1. Array Fundamentals
An array is a data structure used to store multiple elements in an ordered collection.

In JavaScript:
const arr = [10, 20, 30, 40, 50];

Each element has an index.
Element	Index
10	0
20	1
30	2
40	3
50	4


Important things to remember
- Array indexing starts at 0.
- arr.length gives the number of elements.
- The last element's index is arr.length - 1.
- An array can be accessed directly using an index.
arr[0]; // 10
arr[2]; // 30
arr[4]; // 50

Accessing an invalid index
arr[10]; // undefined
arr[-1]; // undefined

In JavaScript, accessing a nonexistent array index generally returns undefined; it does not automatically throw an error.
2. Access and Update
Access
Retrieve an element using its index.
const arr = [10, 20, 30, 40];

console.log(arr[2]); // 30

Time complexity: O(1)

The array doesn't need to be traversed to retrieve an element at a known index.
Update
Modify an existing element.
arr[2] = 100;

console.log(arr); // [10, 20, 100, 40]

Time complexity: O(1)

You directly access the index and change its value.
Remember
Accessing and updating an element at a known index are constant-time operations.
3. Array Traversal
Traversal means visiting each element of an array, usually to perform some operation.
const arr = [10, 20, 30, 40, 50];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

We use:
i < arr.length

Because the valid indices are:
0, 1, 2, 3, 4

Time complexity: O(n)
If an array has n elements and we visit every element, the number of operations grows proportionally with n.
Elements	Approximate iterations
5	5
100	100
1,000	1,000
10,000	10,000


Key takeaway
Whenever you need to visit every element of an array once, your time complexity is generally O(n).

4. Insertion in Arrays
Insertion means adding a new element at a specific position.

Suppose:
const arr = [10, 20, 30, 40, 50];

We want to insert 25 at index 2.

Before:
Index:  0   1   2   3   4
        10  20  30  40  50

We need to make space for 25.

Elements from the insertion position onwards must move right.

After:
Index:  0   1   2   3   4   5
        10  20  25  30  40  50

Why shifting is required
If we simply overwrite:
arr[2] = 25;

We would lose 30.

Instead, the elements occupying the positions from the insertion index onwards need to be shifted.
Insertion complexity
Position	Time complexity
Beginning	O(n)
Middle	O(n)
End	O(1) amortized


Inserting at the beginning or middle requires shifting elements.

Appending at the end usually doesn't require shifting existing elements.
5. Deletion in Arrays
Deletion means removing an element from a particular index.

Suppose:
const arr = [10, 20, 30, 40, 50];

We delete the element at index 2, which is 30.

Before:
10  20  30  40  50

After deletion:
10  20  40  50

Elements after the deleted position move left to fill the gap.
Deletion complexity
Position	Time complexity
Beginning	O(n)
Middle	O(n)
End	O(1)


Deleting from the beginning or middle requires shifting.

Deleting the last element doesn't require shifting anything.
6. Index Boundaries — Important
This is one of the things you should remember carefully.
Accessing an element
Valid indices:
0 to arr.length - 1

For:
const arr = [10, 20, 30, 40, 50];

Valid indices are:
0, 1, 2, 3, 4

Inserting an element
Valid insertion positions:
0 to arr.length

For an array of length 5, valid insertion positions are:
0, 1, 2, 3, 4, 5

Why is index 5 valid for insertion?

Because index 5 means insert after the existing last element.
Remember this table
Operation	Valid index range
Access	0 → length - 1
Update	0 → length - 1
Insert	0 → length
Delete	0 → length - 1


7. Edge Cases
Whenever you write an array algorithm, think about edge cases before writing the code.
Empty array
const arr = [];

Things to consider:
- What happens if you access an element?
- What happens if you search for a value?
- What happens if you delete something?
- What happens if you insert at index 0?
For insertion:
insert([], 0, 50);

The result should logically be:
[50]

Invalid index
Examples:
-1
10
100

You should determine whether your algorithm should:
- Throw an error
- Return false
- Return a particular value
- Ignore the operation
This depends on the design of the function.
Single-element array
const arr = [10];

Think about:
- Deleting its only element
- Searching for the element
- Sorting it
- Inserting before or after it
Duplicate values
const arr = [10, 20, 20, 30, 20];

When searching, do you want:
- The first occurrence?
- The last occurrence?
- Any occurrence?
- All occurrences?
The requirement matters.
8. Linear Search
Linear Search checks elements one by one until the target is found or the array ends.
const arr = [10, 20, 30, 40, 50];
const target = 40;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === target) {
    console.log(i);
    break;
  }
}

How it works
1. Start from the first element.
2. Compare it with the target.
3. If it matches, return the index.
4. If it doesn't, move to the next element.
5. Continue until the target is found or the array ends.
Complexity
Case	Complexity
Best case	O(1)
Average case	O(n)
Worst case	O(n)


Best case: Target is at the first position.

Worst case: Target is at the last position or doesn't exist.
Important
Linear Search works on:
- Sorted arrays
- Unsorted arrays
It does not require the array to be sorted.
9. Binary Search
Binary Search is an efficient searching algorithm used to find a target in a sorted array.

It repeatedly divides the search range approximately in half.

Example:
const arr = [10, 20, 30, 40, 50, 60, 70];

Suppose the target is 60.

Instead of checking every element, we examine the middle.
Basic logic
Maintain three variables:
start
end
mid

Calculate:
mid = Math.floor((start + end) / 2);

Then compare:
arr[mid] === target

If the target is greater than the middle value:
start = mid + 1;

If the target is smaller:
end = mid - 1;

If equal:

Target found.
Why mid + 1 and mid - 1?
Because we have already checked mid.

If it's not our target, we don't need to check it again.

We eliminate that position and search the remaining portion.
Complexity
Case	Complexity
Best	O(1)
Average	O(log n)
Worst	O(log n)


Binary Search prerequisite
The array must be sorted according to the order in which you're searching.

Binary Search on an unsorted array is not reliable.
10. Time Complexity Cheat Sheet
Operation	Time Complexity
Access element by index	O(1)
Update element	O(1)
Traverse array	O(n)
Linear Search	O(n)
Linear Search — best case	O(1)
Binary Search	O(log n)
Insert at beginning	O(n)
Insert in middle	O(n)
Append	O(1) amortized
Delete from beginning	O(n)
Delete from middle	O(n)
Delete last element	O(1)


Complexity intuition
- O(1): The operation doesn't depend significantly on array size.
- O(log n): The problem's search space is repeatedly reduced.
- O(n): You may need to process every element.
- O(n²): Work grows approximately with the square of the input size, commonly from nested loops over the array.
11. Sorting Algorithms
We've implemented three sorting algorithms manually.
A. Bubble Sort
Idea
Compare adjacent elements and swap them if they are in the wrong order.
[5, 3, 8, 4, 2]

After repeatedly comparing adjacent pairs, larger elements move toward the end.
Core operation
if (arr[j] > arr[j + 1]) {
  // swap
}

Important points
- Compares adjacent elements.
- Larger elements gradually move toward the right.
- After each pass, the largest remaining element reaches its correct position.
- The inner loop can shrink after each pass.
- A swapped flag can stop the algorithm early if no swaps occur.
Complexity
Case	Complexity
Best	O(n) — with early-exit optimization
Average	O(n²)
Worst	O(n²)
Space	O(1)


B. Selection Sort
Idea
Find the smallest element in the unsorted portion and place it at the beginning of that portion.

For ascending order:
1. Assume the current position holds the minimum.
2. Search the remaining array for a smaller value.
3. Remember its index.
4. Swap it with the current position.
5. Move to the next position.
Example
[5, 3, 8, 4, 2]

The first pass finds 2 and puts it at the beginning.
[2, 3, 8, 4, 5]

Then the process continues for the remaining unsorted section.
Complexity
Case	Complexity
Best	O(n²)
Average	O(n²)
Worst	O(n²)
Space	O(1)


Even if the array is already sorted, Selection Sort still searches for the minimum during each pass.
C. Insertion Sort
Idea
Build a sorted portion of the array one element at a time.

Initially, the first element is considered sorted.

Each new element is taken and inserted into its correct position within the sorted portion.
Mental model
Think of sorting playing cards in your hand.

You pick up a new card and move the cards that are larger to the right until you find the correct position.
Important variables
key
j

- key stores the element currently being inserted.
- j examines elements in the sorted portion.
- Larger elements are shifted right.
- The key is placed at j + 1.
Core logic
while (j >= 0 && arr[j] > key) {
  arr[j + 1] = arr[j];
  j--;
}

arr[j + 1] = key;

Why do we store key?
Because shifting elements can overwrite the original position of the element we're trying to insert.

We preserve it temporarily.
Complexity
Case	Complexity
Best	O(n)
Average	O(n²)
Worst	O(n²)
Space	O(1)


Insertion Sort performs particularly well when an array is already sorted or nearly sorted.
12. Sorting Comparison
Algorithm	Main idea	Best	Average	Worst	Space
Bubble Sort	Compare adjacent elements	O(n)*	O(n²)	O(n²)	O(1)
Selection Sort	Find minimum and place it	O(n²)	O(n²)	O(n²)	O(1)
Insertion Sort	Insert into sorted portion	O(n)	O(n²)	O(n²)	O(1)


* Bubble Sort's O(n) best case applies when the early-exit optimization is implemented.
Quick way to remember
- Bubble: Adjacent comparisons and swaps.
- Selection: Select the smallest element.
- Insertion: Insert into the correct place in the sorted portion.
13. Dynamic Arrays
In our discussion, we explored why arrays can grow beyond their initial storage allocation.
Length
The number of elements currently stored.
arr.length

Capacity
The amount of storage available before additional resizing is required.

Conceptually:
Length:   4
Capacity: 8

[10, 20, 30, 40, _ , _ , _ , _]

The array contains four elements, but there is room for more.
What happens when capacity is full?
Suppose:
Length = 4
Capacity = 4

We append another element.

Conceptually, the process may be:
1. Allocate a larger storage area.
2. Copy existing elements.
3. Insert the new element.
4. Continue using the larger storage.
A simplified model commonly doubles capacity:
4 → 8 → 16 → 32

This is an illustrative dynamic-array strategy—not a guarantee of JavaScript's exact internal implementation.
14. Amortized O(1)
This was an important concept we covered.

Appending an element:
arr.push(60);

Normally requires placing the element at the end.
Most append operations
O(1)

Append during resizing
If the storage is full, resizing and copying elements may take:
O(n)

So not every append is O(1).

However, resizing doesn't happen every time.

Across a large sequence of append operations, the total cost averages out to constant time per operation.

This is called:
Amortized O(1)

Remember the difference
Complexity	Meaning
O(1)	Constant time for the operation
Amortized O(1)	Average cost remains constant across a sequence of operations, despite occasional expensive operations


This is why dynamic-array appending is generally considered amortized O(1).
15. Array Operations in JavaScript
A few native operations you should recognize:
JavaScript method	Purpose
push()	Add element at end
pop()	Remove element from end
shift()	Remove element from beginning
unshift()	Add element at beginning
slice()	Create a shallow copy/extract portion
splice()	Insert or remove elements at positions
includes()	Check whether an element exists
indexOf()	Find the first matching index
sort()	Sort array
reverse()	Reverse array


For DSA practice, we will sometimes deliberately avoid these built-in methods and implement the logic ourselves to understand the algorithm.

In actual application development, built-in methods are often the better choice.