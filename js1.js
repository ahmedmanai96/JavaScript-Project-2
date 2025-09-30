//String Manipulation Functions:
function reverse(a) {
   var b="";
   for (let i = 0; i < a.length; i++) {
    b+=a[a.length-i-1]
    
   } 
   return b
}
function countCharacters(a) {
    return a.length;
}

//Array Functions:
function MinMax(arr) {
    if (arr.length == 0) {
        return { max: undefined, min: undefined };
    }
    const minVal = Math.min(...arr);
    const maxVal = Math.max(...arr);
    return { 
        max: maxVal, 
        min: minVal 
     };
}
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }  
    return sum;
}

//Mathematical Functions:
function calculateFactorialRecursive(n) {
    if (n < 0) {
        return "Error";
    }
    if (n == 0 || n == 1) {
        return 1;
    }
    return n * calculateFactorialRecursive(n - 1);
}
function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
function fib(n) {
    if (n <= 1) {
        return n; 
    }
    return fib(n - 1) + fib(n - 2);
}
