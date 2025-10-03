let arr1 = [2, 5, 8, 10];
let sum = 0;

for (let i = 0; i < arr1.length; i++) {
  sum += arr1[i];
}

console.log("Sum =", sum);


let arr = [1, 2, 3, 4, 5, 6];
let odd = 0, even = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    even++;
  } else {
    odd++;
  }
}

console.log("Odd =", odd, ", Even =", even);



let text = "hi hello welcome to javascript";
let words = text.split(" ");
let result = "";

for (let i = 0; i < words.length; i++) {
  if (words[i].length > 0) {
    result += words[i][0].toUpperCase() + words[i].slice(1) + " ";
  }
}

console.log("Original:", text);
console.log("Capitalized:", result.trim());
