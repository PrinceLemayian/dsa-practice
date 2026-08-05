// Given a sorted array of integers and a target sum, determine whether there are two numbers in the array that add up to the target. Return true if such a pair exists, otherwise return false

// Naive Approach
function hasPairWithSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return true;
      }
    }
  }

  return false;
}

// Improved Approach
function hasPairWithSumImproved(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left] + arr[right];

    if (sum === target) return true;

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return false;
}

// For unsorted array
function hasPairWithSumUnsorted(arr, target) {
  const seen = new Set();

  for (const num of arr) {
    const complement = target - num;

    if (seen.has(complement)) {
      return true;
    }

    seen.add(num);
  }

  return false;
}

const array1 = [1, 2, 3, 4];
const array2 = [1, 2, 4, 4];

console.log(hasPairWithSumUnsorted(array1, 8)); // false
console.log(hasPairWithSumUnsorted(array2, 8)); // true

console.log(hasPairWithSum(array1, 8)); // false
console.log(hasPairWithSum(array2, 8)); // true
console.log(hasPairWithSumImproved(array1, 8)); // false
console.log(hasPairWithSumImproved(array2, 8)); // true
