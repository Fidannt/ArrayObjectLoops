const arr = [203, 19, 2, 13, 196, 86, 35, 77];

function isArmstrongCube(n) {
  let temp = n;
  let sum = 0;
  while (temp > 0) {
    const digit = temp % 10;
    sum += digit ** 3;
    temp = Math.floor(temp / 10);
  }
  return sum === n;
}

console.log("1) Armstrong numbers (cube of digits) from 0 to 999:");
for (let i = 0; i <= 999; i++) {
  if (isArmstrongCube(i)) console.log(i);
}

console.log("\n2) Multiplication table 1-10:");
for (let i = 1; i <= 10; i++) {
  let row = "";
  for (let j = 1; j <= 10; j++) {
    row += (i * j).toString().padStart(4, " ");
  }
  console.log(row);
}

let max = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) max = arr[i];
}
console.log("\n3) Maximum number in array:", max);

function containsNumber(array, num) {
  return array.includes(num);
}

console.log("\n4) Check if number exists in array:");
console.log("Is 13 in the array?", containsNumber(arr, 13)); 
console.log("Is 100 in the array?", containsNumber(arr, 100)); 
