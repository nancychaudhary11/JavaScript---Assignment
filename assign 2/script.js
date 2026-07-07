// Q1:
let marks = parseInt(prompt("Enter the marks of student"));
switch (true) {
    case (marks >= 0 && marks <= 10):
        console.log("Your grade is E");
        break;

    case (marks >= 11 && marks <= 20):
        console.log("Your grade is D");
        break;

    case (marks >= 21 && marks <= 30):
        console.log("Your grade is C");
        break;

    case (marks >= 31 && marks <= 40):
        console.log("Your grade is B");
        break;

    case (marks >= 41 && marks <= 50):
        console.log("Your grade is A");
        break;

    default:
        console.log("Invalid marks");
}

// Q2 :
let text = prompt("enter the text");
switch (true) {
    case (text == "P" || text == "p"):
        console.log("prepbytes");
        break
    case (text == "Z" || text == "z"):
        console.log("zenith");
        break
    case (text == "E" || text == "e"):
        console.log("expert coder");
        break
    case (text == "D" || text == "d"):
        console.log("data structure");
        break
    default:
        console.log("wrong choice");

}

// Q3:
let a = 4
let b = 5
let c = 7
if (a == b && b == c) {
    console.log(-1 - 1);
}
else {
    console.log(Math.max(a, b, c));

}

//Q4 :
let a = 60;
let b = 70;
let c = 50;

if (a < 90 && b < 90 && c < 90) {
    console.log("Acute Triangle");
} else if (a > 90 || b > 90 || c > 90) {
    console.log("Obtuse Triangle");
} else {
    console.log("Right Triangle");
}

//Q5 :



