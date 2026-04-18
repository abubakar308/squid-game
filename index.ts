//1 Reverse A String
const reverse = (str: string): string => {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// console.log(reverse(""))

//2 FizzBuzz
const fizzBuzz = (num: number) => {
    let res: string[] = [];
    for (let i = 1; i <= num; i++) {
        if (i % 3 == 0 && i % 5 == 0) {
            res.push("FizzBuzz")
        }
        else if (i % 3 === 0) {
            res.push("Fizz");
        }
        else if (i % 5 === 0) {
            res.push("Buzz");
        }
        else {
            res.push(i.toString())
        }
    }
    return res
}

// console.log(fizzBuzz(60))

//3. Find the Largest Number in an Array

const LargestNumber = (num: number[]) => {

    let res = num[0]
    for (let i = 1; i < num.length; i++) {
        if (res < num[i]) {
            res = num[i]
        }
    }
    return res
}

// console.log(LargestNumber([30, 6, 12, 9]))


//4. Sum of Array Elements
const sumOfArray = (nums: number[]) => {
    let sum = 0;

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i]
    }
    return sum
}

// console.log(sumOfArray([9, 11, 3, 7]))

//5. Count Vowels

const vowel = (s: string) => {
    const str = s.toLowerCase()
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === "a" || str[i] === "e" || str[i] === "i" || str[i] === "o" || str[i] === "u") {
            count++
        }
    }
    return count
}
// console.log(vowel("Abubakar U"))

//6. Factorial Calculation
const factorial = (n: number) => {
    let fact = 1;
    for (let i = 1; i <= n; i++) {
        fact = fact * i;
    }
    return fact;
}

// console.log(factorial(4))

//7. Even or Odd List

const evenOdd = (nums: number[]) => {
    let even: number[] = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] % 2 === 0) {
            even.push(nums[i])
        }
    }
    return even;
}
// const number = [1,4,6,3, 8, 10, 15, 50, 2]
// console.log(evenOdd(number))

//8. Fibonacci Sequence

const fibonacci = (n: number) => {
    let n1 = 0, n2 = 1, nextTerm;

    const result: number[] = [];

    for (let i = 1; i <= n; i++) {
        result.push(n1);
        nextTerm = n1 + n2;
        n1 = n2;
        n2 = nextTerm;
    }
    return result
}

// console.log(fibonacci(9))

// 9. Multiplication Table
const multiplication = (n: number) => {
    const result: string[] = [];

    for (let i = 1; i <= 10; i++) {

        result.push(`${n}*${i}=${n * i}`)
    }

    return result
}

// console.log(multiplication(6))


//10  Check Prime Number

const primeNumber = (n: number) => {
    if (n <= 1) {
        return false;
    }
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false
        }
    }
    return true
}

// console.log(primeNumber(17))