
// Chp : 9-11

// Q:1

var karachi;
var city;
prompt("Name Your City")
if ( city == karachi ){
document.write("Welcome to the city of lights")
}

// Q:2

var gender = prompt("Enter Your Gender")

if( gender == "male" ){
   document.write("Good Morning Sir")
}else if( gender == "female" ){
    document.write("Good Morning Mam")
}

// Q:3

var color = prompt("Color of traffic signal")
if( color == "Red" ){
    document.write("Must stop")
}else if ( color == "Yellow" ){
    document.write("Ready To Move")
}else if ( color == "Green" ){
    document.write("Move Now")
}

// Q:4

var fuel = prompt("Remaining fuel in car (in litres)")
var num = 0.25;
if(fuel > num){
    document.write("")
}else{
    document.write("Please refill the fuel in your car")
}

// Q:5 --> smjh nhi aaya

// Q:6

var mark1 = +prompt("Enter marks in Subject 1")
var mark2 = +prompt("Enter marks in Subject 2")
var mark3 = +prompt("Enter marks in Subject 3")
var totalmarks = mark1 + mark2 + mark3;
var Percentage = totalmarks/300*100

document.write("<b>Marks Sheet</b><br><br><br>")
document.write("Total Marks : 300 <br>")
document.write("Marks obtained : ",totalmarks,"<br>")
document.write("Percentage : ",Percentage,"%<br>")
if (Percentage >= 80){
    document.write("Grade : A-one <br> Remarks : Excellent")
}else if(Percentage >= 70){
   document.write("Grade : A <br> Remarks : Good ")
}else if(Percentage >= 60){
   document.write("Grade : B <br> Remarks : You need to improve ")
}else if(Percentage < 60){
   document.write("Grade : Fail <br> Remarks : Sorry ")
}

// Q:7

var num = prompt("Guess the secret Number")
if (num == 1){
    document.write("Close enough to the correct answer")
}else if (num == 2){
    document.write("Close enough to the correct answer")
}else if (num == 3){
    document.write("Close enough to the correct answer")
}else if (num == 4){
    document.write("Close enough to the correct answer")
}else if (num == 5){
    document.write("Close enough to the correct answer")
}else if (num == 6){
    document.write("Close enough to the correct answer")
}else if (num == 7){
    document.write("Close enough to the correct answer")
}else if (num == 8){
    document.write("Close enough to the correct answer")
}else if (num == 9){
    document.write("Close enough to the correct answer")
}else if (num == 10){
    document.write("Bingo! Correct answer")
}

// Q:8

var num = prompt("Enter A Number")
if( num%3 == 0 ){
    document.write("number is divisible  by 3")
}

// Q:9

var num = prompt("Enter a number")
if(num % 2 == 0 ){
    document.write("This is a even number")
}else{
    document.write("This is a odd number")
}

// Q:10

var T = prompt("What is the tempreature outside")
if(T > 40){
    document.write("It is too hot outside")
}else if(T > 30){
    document.write("The weather today is normal")
}else if(T > 20){
    document.write("Today's Weather is cool")
}else if(T > 10){
    document.write("OMG! Today Weather is so cool")
}

// Q:11

var First_number = +prompt("Enter Your First Number")
var Second_number = +prompt("Enter Your Second Number")
var Operator = prompt("Enter Your Opeartion (+,-,*,/,%)")

if(Operator == "+" ){
 document.write(First_number + Second_number)
}else if(Operator == "-"){
    document.write(First_number - Second_number)
}else if(Operator == "*"){
    document.write(First_number * Second_number)
}else if(Operator == "/"){
    document.write(First_number / Second_number)
}else if(Operator == "%"){
    document.write(First_number % Second_number)
}

// Chp 12-13

// Q:1

var num = prompt("Enter Your Character")
if(num >= 48 && num <=57 ){
    document.write("You entered a number")
}else if( num >= 65 && num <=90 ){
    document.write("You entered an uppercase letter")
}else if( num >= 97 && num <=122 ){
    document.write("You entered an lowercase letter")
}

// Q:2

var num1 = +prompt("Enter Your First Number")
var num2 = +prompt("Enter Your Second Number")
if(num1 > num2){
    document.write("The larger number is ",num1)
}else if(num2 > num1){
    document.write("the larger number is ",num2)
}

// Q:3

var num = prompt("Enter your number")
if (num >= 1){
    document.write("The number is positive")
}else if (num < 0){
    document.write("The number is negative")
}else if (num == 0){
    document.write("The number is Zero")
}

// Q:4

var vowel = prompt("Enter a single character:");
if (vowel == "a"){
    document.write("True")
}else if (vowel == "e"){
    document.write("True")
}else if (vowel == "i"){
    document.write("True")
}else if (vowel == "o"){
    document.write("True")
}else if (vowel == "u"){
    document.write("True")
}else{
    document.write("False")
}

// Q:5

var correct_password = "aarij"
var user_password = prompt("Enter your password")
if (!user_password){
    document.write("Please Enter Your Password")
}else if(user_password == correct_password){
    document.write("Correct! The password you entered is correct")
}else {
    document.write("Incorrect Password")
}

// Q:6

var hour = prompt("Enter your hour")
if(hour <= "18"){
    document.write( "Good Morning")
}else{
    document.write( "Good Evening")
}

// Q:7

var user_time = prompt("Enter Time in 24-hour Format")
if(user_time >= 0 && user_time  < 1200 ){
    document.write("Good Morning")
}else if ( user_time >= 1200 && user_time < 1700){
    document.write("Good Afternoon")
}else if ( user_time >= 1700 && user_time < 2100){
    document.write("Good Evening")
}else if ( user_time >= 2100 && user_time < 2400){
    document.write("Good Night")
}