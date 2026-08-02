const boxes = [1, 2, 3, 4, 5];

function logAllPairsOfArray(arr) {
  arr.forEach((first) => {
    arr.forEach((second) => {
      console.log(first, second);
    });
  });
}

logAllPairsOfArray(boxes);
