// Given an array = [2, 5, 1, 2, 3, 5, 1, 2, 4];
// Should return 2

// [2, 1, 1, 2, 3, 5, 1, 2, 4];
// Should return 1

// [2, 3, 4, 5];
// Should return undefined

// Naive Approach
function firstRecurringCharacter(input) {
  for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < i; j++) {
      if (input[i] === input[j]) {
        return input[i];
      }
    }
  }

  return undefined;
}

function findFirstRecurringCharacter(input) {
  let map = {};

  for (let i = 0; i < input.length; i++) {
    if (map[input[i]] !== undefined) {
      return input[i];
    } else {
      map[input[i]] = i;
    }
  }

  return undefined;
}

console.log(findFirstRecurringCharacter([2, 5, 1, 2, 3, 5, 1, 2, 4]));
