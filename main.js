//2-task
/*
function toBinary(n) {
  if (n === 0) {
    return "0";
  }

  let result = "";

  while (n > 0) {
    result = (n % 2) + result;
    n = Math.floor(n / 2);
  }

  return result;
}
*/

//3-task  Array Elementlarini Almashtirish
/*
function swapElements(arr, i, j) {
  let newArr = [];

  // copy qilish
  for (let k = 0; k < arr.length; k++) {
    newArr[k] = arr[k];
  }

  // almashtirish
  let temp = newArr[i];
  newArr[i] = newArr[j];
  newArr[j] = temp;

  return newArr;
}
*/

//4-task
/*
function letterFrequency(str) {
  let result = {};

  for (let i = 0; i < str.length; i++) {
    let harf = str[i];

    if (result[harf]) {
      result[harf]++;
    } else {
      result[harf] = 1;
    }
  }

  return result;
}
*/

//7-task Eng Katta Yig'indi (Kadane Algoritmi)
/*
function maxSubArraySum(arr) {
  let maxSum = arr[0];
  let currentSum = arr[0];

  for (let i = 1; i < arr.length; i++) {
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}
*/

//8-task Ikki Son Yig'indisi (Two Sum)
/*
function findTwoSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}
*/

//9-task Eng Uzun Ketma-ket Sonlar
/*
function longestConsecutive(arr) {
  if (arr.length === 0) return 0;

  arr.sort((a, b) => a - b);

  let max = 1;
  let count = 1;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) continue;

    if (arr[i] === arr[i - 1] + 1) {
      count++;
    } else {
      count = 1;
    }

    if (count > max) {
      max = count;
    }
  }

  return max;
}
*/

//10-task   Musbat va Manfiy Yig'indi 
/*
function sumPositivesAndNegatives(arr) {
let positiveSum =0;
let negativeSum =0;
  for(let i=0; i<arr.length; i++){
    if(arr[i]<0){
 negativeSum+=arr[i];
    }
    else positiveSum+= arr[i];
  }

  return { positiveSum, negativeSum};
}


*/
