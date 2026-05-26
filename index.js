//1. ways to print in javascript
console.log("hello world");
//alert("welcome to javascript");
//js is programing language
document.write("this is document write ");

//2. javascript console API
console.log("hello world", 3 + 3, "this is another log");
console.warn("this is warning");
console.error("this is error"); //error ko lock karne ky liye

//3. javascript variables
//container to store data values , let block scope variable, var function scope variable, const constant variable fix variBle
var num1 = 1;
var num2 = 2;
console.log(num1+num2);

//4. data types in javascript
//strings
var str1 = "this is a string";
var str2 = "this is also a string";

// String methods in javascript

let mylovelystring = "haroon is a good boy";
console.log(mylovelystring.length);
console.log(mylovelystring.indexOf("good"));
console.log(mylovelystring.slice(0,5));
console.log(mylovelystring.replace("haroon","rasheed"));





//numbers
var num1 = 123;

//objects
var marks = {
    ravi: 34,
    shubham: 78,
    harry: 99.977
}
console.log(marks);

//booleans
var a = true;
var b = false;
console.log(a, b);

//undefined and null
var und = undefined;//just variable bana ky chor dyna koe value assign na ky ho

//null is an empty value
var n = null;
console.log(und);
console.log(n); 

//primitive data types:undefined,null,number,string,boolean,symbol

//refference data types:arrays,objects


//arrays

let arr = [1, 2, "string", 4, 5];
console.log(arr);

// arry methods
let myarry = ["mango","banana","camera",34,null,true];
console.log(myarry.length);


myarry.pop();//last element ko remove kar deta hai
console.log(myarry);


myarry.push("Haroon");//last me element add kar deta hai
console.log(myarry);

myarry.shift();//first element ko remove kar deta hai
console.log(myarry);

myarry.unshift("haroon");//first me element add kar deta hai
console.log(myarry);




//5. operators in javascript
//operator and operands => operators jaies +, -, *, /, % and operands jaise 1, 2, 3 etc 
//arithmetic operators
var a = 100;
var b = 10;
console.log("addition of two num ",a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);


//assignment operators
var c = b;
c += 2;
console.log(c);

//comparison operators
var x = 34;
var y = 56; 
console.log(x == y);
console.log(x >= y);
console.log(x <= y);
console.log(x > y);
console.log(x < y);

let w= 10;
let i = 2;
console.log(w==i);

// logical operators

console.log("logical operator",true && true);
console.log(true || false);
console.log(false && false);

//logical not
console.log(!true);
console.log(!false);

//6. Function in javascript
//DRY principle => do not repeat yourself

function add(a,b){
    return(a+b);
}
o1 = add(1,2);
o2 = add(4,5);
console.log("addition of 1,2 is :",o1);
console.log("addition of 4,5 is :",o2);

//7. conditionals in javascript
var age = 18;
if (age > 18){
    console.log("ap  bare hogae hn");
}
else if (age == 18){
    console.log("ap 18 saal ke hn");
}
else{
    console.log("ap 18 saal se chote hn");
}


//8. loops in javascript

var arr1 = [1, 2, 3, 4, 5];

for(var k = 0; k < arr1.length; k++){
    console.log("array : ",arr1[k]);
}

arr1.forEach(function(element){
    console.log("forEach wala method",element);//forEach wala method jis sy sara array print kar sakte hn
});

// while loop in javascript : pehle condion check karta hai phir loop chalta hai
let j = 0;
while(j<arr1.length){
    console.log("while loop: ",arr1[j]);
    j++;
}

// do while loop in javascript : pehle loop chalta hai phir condition check karta hai
do{
    console.log("do while loop: ",arr1[j]);
    j++;
}while(j<arr1.length);

var myarr = [1,2,3,4,5,6,7,8,9,10];
for(a=0;a<myarr.length;a++){
    if(a==2){
        break;//break loop ko tod deta hai 
    }
    console.log("new arr:",myarr[a]);
}




//9. dates
let mydate = new Date();
console.log(mydate);    //current date and time
console.log(mydate.getTime()); //time in milliseconds since 1 jan 1970
console.log(mydate.getFullYear());//current year
console.log(mydate.getDay());//current day of the week
console.log(mydate.getMinutes());//current minutes
console.log(mydate.getHours());//current hours


//10. DOM manipulation
let elem = document.getElementById("click");
console.log(elem);

let elemclass = document.getElementsByClassName("container");
console.log(elemclass);
elemclass[0].style.background = "yellow";//first element ki background yellow kar di
elemclass[0].classList.add("bg-primary");//first element me bg-primary class add kar di
elemclass[0].classList.add("text-success");//first element me text-success class add kar di
elemclass[0].classList.remove("text-success");//first element me text-success class remove kar di
console.log(elemclass[0].innerHTML);//first element ka innerHTML print kar di
console.log(elemclass[0].innerText);//first element ka innerText print kar di


//11. Selecting using query
sel = document.querySelector(".container");//first element ko select karne ke liye querySelector use karte hai
console.log(sel);
sel = document.querySelectorAll(".container");//saare element ko select karne ke liye querySelectorAll use karte hai
console.log(sel);



window.onload = function(){
    console.log("the document was loaded");
};

//12. events in javascript

firstcontainer.addEventListener('click',function(){ //firstcontainer pe click karne par ye function chalega
    console.log("clicked on container");
});

firstcontainer.addEventListener('mouseover',function(){ //firstcontainer pe mouseover karne par ye function chalega
    console.log("mouse on container")
});
firstcontainer.addEventListener('mouseout',function(){ //firstcontainer pe mouseout karne par ye function chalega
    console.log("mouse out of container")
});

firstcontainer.addEventListener('mouseup',function(){ //firstcontainer pe mouseup karne par ye function chalega
    console.log("mouse up when clicked on container")
});
firstcontainer.addEventListener('mousedown',function(){ //firstcontainer pe mousedown karne par ye function chalega
    console.log("mouse down when clicked on container")
});

//13. Arrow function in javascript

function sum(a,b){  //simple function
    return a+b;
}

sum = (c,d)=>{  //arrow function ya kam ata hy jb hum koe bech m function lagana par jae
    return c+d;
}

//14. setTimeout and setInterval in javascript

logkaro = ()=>{ 
    console.log("I am your log");
}
//setTimeout(logkaro,2000);//2 second ke baad logkaro function chalega   settimeout ek baar call karta hai function ko

//clr = setInterval(logkaro,2000);//har 2 second ke baad logkaro function chalega   setinterval baar baar call karta hai function ko 
//clrar interval ko clear karne ke liye use hota hai
//clearInterval(clr);//clr interval ko clear kar diya


//15. Local storage in javascript

//localStorage.setItem("haroon","rasheed");
//localStorage.getItem("haroon");//local storage se haroon ki value get karne ke liye
//localStorage.removeItem("haroon");//local storage se haroon ki value remove karne ke liye
//localStorage.clear();//local storage ko clear karne ke liye

//16. json
obj = {name: "haroon", length: 1,"a":{this:"that"}}
jso = JSON.stringify(obj);//object ko json me convert karne ke liye
console.log(jso);
parsed = JSON.parse(`{name: "haroon", length: 1,"a":{this:"that"}}`);//json ko object me convert karne ke liye
console.log(parsed);


//16. TEMPLETE LITERALS IN JAVASCRIPT
a = 34;
console.log(`the value of a is ${a}`);//tempalte literals me variable ko ${} ke andar likhte hai




