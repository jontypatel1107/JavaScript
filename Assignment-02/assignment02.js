//q1
var arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 78];
for (var i = 0; i < arr.length; i++) {
      console.log(arr[i]);
}

//q2
var arr = [1, 2, 34, 5, 6];
var sum = 0;
for (var i = 0; i < arr.length; i++) {
      sum = sum + arr[i];
}
console.log("The sum of array is:", sum);

//q3
var arr = [1, 2, 34, 5, 6];
var sum = 0;
for (var i = 0; i < arr.length; i++) {
      sum = sum + arr[i];
}
console.log("The sum of array is:", sum);

var avg = sum / arr.length;
console.log("The average of the array is:", avg);

//q4
var arr = [2, 4, 89, 77];
var max = arr[0];
for (var i = 0; i < arr.length; i++) {
      if (arr[i] > max) {
            max = arr[i];
      }
}
console.log("The largest element in the array is:", max);

//q5
var arr = [2, 4, 89, 77];
var min = arr[0];
for (var i = 0; i < arr.length; i++) {
      if (arr[i] < min) {
            min = arr[i];
      }
}
console.log("The smallest element in the array is:", min);

//q6
var arr = [2, 44, 53, 67, 68, 69];
var count = 0;
var count1 = 0;
for (var i = 0; i < arr.length; i++) {
      if (arr[i] % 2 == 0) {
            count++;
      }
      else {
            count1++;
      }
}
console.log("Even elements in the array:", count);
console.log("Odd elements in the array:", count1);

//q7
var arr = [10,20,30,40,50];
for(var i = arr.length-1;i>=0;i--){
    console.log(arr[i]);
}

//q8
var arr = [-22, 44, 0, 0, -42, 57, 97];
var count = 0;
var count1 = 0;
var count2 = 0;
for (var i = 0; i < arr.length; i++) {
      if (arr[i] > 0) {
            count++;
      }
      else if (arr[i] < 0) {
            count1++;
      }
      else {
            count2++;
      }
}
console.log("No. of positive elements are:", count);
console.log("No. of negative elements are:", count1);
console.log("No. of Zeroes are:", count2);

//q9
var arr=[2,6,89,44,23];
var limit=10;
for(var i=0;i<arr.length;i++){
      if(arr[i]>limit){
            console.log(arr[i]);
      }
}




