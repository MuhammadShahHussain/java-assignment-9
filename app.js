// Q 1
var num = prompt("Enter a positive number:");
num = Number(num);

document.write("Number: " + num + "<br>");
document.write("Round off: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

// Q 2
var num = prompt("Enter a negative number:");
num = Number(num);

document.write("Number: " + num + "<br>");
document.write("Round off: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

// Q 3
var num = prompt("Enter a number:");

document.write("Absolute value: " + Math.abs(num));

// Q 4
var dice = Math.floor(Math.random() * 6) + 1;
document.write("Dice value: " + dice);

// Q 5
var toss = Math.floor(Math.random() * 2) + 1;

if (toss === 1) {
    document.write("Heads");
} else {
    document.write("Tails");
}

// Q 6
var num = Math.floor(Math.random() * 100) + 1;
document.write("Random number: " + num);

// Q 7
var weight = prompt("Enter your weight:");
var parsedWeight = parseFloat(weight);

document.write("Your weight is: " + parsedWeight + " kgs");

// Q 8
var secret = Math.floor(Math.random() * 10) + 1;
var userNum = prompt("Guess the number (1 to 10):");

if (Number(userNum) === secret) {
    alert("Congratulations! You guessed it right");
} else {
    alert("Try again!");
}

// Q 9
var now = new Date();
document.write(now);

// chapter no 31-34

// Q 1
var now = new Date();
document.write(now);

// Q 2
var now = new Date();
var months = ["January","February","March","April","May","June",
              "July","August","September","October","November","December"];

alert(months[now.getMonth()]);

// Q 3
var now = new Date();
var days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

alert(days[now.getDay()]);

// Q 4
var now = new Date();
var day = now.getDay();

if (day === 0 || day === 6) {
    alert("It's Fun day");
}

// Q 5
var date = new Date().getDate();

if (date < 16) {
    document.write("First fifteen days of the month");
} else {
    document.write("Last days of the month");
}

// Q 6
var d = new Date();
var minutes = d.getTime() / (1000 * 60);

document.write("Minutes since 1 Jan 1970: " + minutes);

// Q 7
var hours = new Date().getHours();

if (hours < 12) {
    alert("Its AM");
} else {
    alert("Its PM");
}

// Q 8
var laterDate = new Date(2020, 11, 31);
document.write(laterDate);

// Q 9
var ramadan = new Date("June 18, 2015");
var today = new Date();

var diff = today.getTime() - ramadan.getTime();
var days = Math.floor(diff / (1000 * 60 * 60 * 24));

alert(days + " days have passed since 1st Ramadan");

// Q 10
var start2015 = new Date("January 1, 2015");
var now = new Date();

var seconds = Math.floor((now - start2015) / 1000);
document.write("Seconds passed: " + seconds);

// Q 11
var now = new Date();
now.setHours(now.getHours() + 1);

document.write(now);

// Q 12
var now = new Date();
now.setFullYear(now.getFullYear() - 100);

alert(now);

// Q 13
var age = prompt("Enter your age:");
var year = new Date().getFullYear() - age;

document.write("Your birth year is: " + year);

// Q 14
var name = "Ali";
var units = 350;
var charges = 16;
var lateCharges = 150;

var netAmount = units * charges;
var grossAmount = netAmount + lateCharges;

document.write("Customer Name: " + name + "<br>");
document.write("Current Month: " + "December" + "<br>");
document.write("Number of Units: " + units + "<br>");
document.write("Charges per Unit: " + charges + "<br>");
document.write("Net Amount: " + netAmount.toFixed(2) + "<br>");
document.write("Late Payment Surcharge: " + lateCharges + "<br>");
document.write("Gross Amount: " + grossAmount.toFixed(2));

