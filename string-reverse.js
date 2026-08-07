"use strict";

function reverse(str) {
  if (typeof str !== "string" || str.length < 2) {
    return "Please enter a valid string.";
  }

  const reversed = [];
  const totalItems = str.length - 1;
  for (let i = totalItems; i >= 0; i--) {
    reversed.push(str[i]);
  }

  return reversed.join("");
}

function reverse2(str) {
  return str.split("").reverse().join("");
}

const reverse3 = (str) => [...str].reverse().join("");

const str = "Lemayian";
console.log([...str]);

console.log(reverse("My name is Lemayian"));
