// console.log("Vishnu vardhan");

// print 1 to 5
// for (let i=1; i<=5; i++)
// {
//     console.log("Vishnu vardhan");
// }
// console.log("Loop ended");

//calculate sum of 1 to n numbers
// let sum=0;
// for (i=1; i<=5; i++)
// {
//     sum=sum+i;
// }
// console.log("sum=",sum);
// console.log("loop ended");

// let sum=5;
// for (i=1; i<=5; i++)
// {
//     sum=sum+i;
// }
// console.log("sum=",sum);
// console.log("loop ended");

// let sum=6;
// let n=5;
// for (i=1; i<=n; i++)
// {
//     sum=sum+i;
// }
// console.log("sum=",sum);
// console.log("loop ended");

// let sum=6;
// let n=5;
// for (i=1; i<=n; i++)
// {
//     console.log(sum);
// }


//print 1 to 5
// for (count=1; count<=5; count++)
// {
//     console.log("count=",count);
// }

// for (let v=1; v<=6; v++) 
// {
//     console.log("v=",v);
// }
// console.log(v);

// for (var i=1; i<=6; i++)
// {
//     console.log("i=",i);
// }
// console.log(i);


//This is infinite Loop which should not be executed inside the system
// for (let v=1; v>=0; v++)
// {
//     console.log("v=",v);
// }

//while loop
// let i=1;
// while (i<=5)
// {
//     console.log("i=",i)
//     i++;
// }

// let i=1;
// while(i<=6)
// {
//     console.log("vishnu");
//     i++;
// }

// let i=6;
// while(i<=8);
// {
//     console.log("vishnu");
//     i++
// }

//do while
// let i=6;
// do
// {
//     console.log("vishnu");
//     i++
// }
// while(i<=3);

// let i=1;
// do
// {
//     console.log("i=",i);
//     i++
// }
// while(i<=6);

// let i=1;
// do
// {
//     console.log("vishnu");
//     i++
// }
// while(i<=6);

//for-of loop
// let str="vishnu";
// for (let i of str)
// {
//     console.log("i=",i);
// }

// let str="vishnu";
// for (let val of str)// here val is iterator-->characters are present inside the iterator
// {
//     console.log("val=",val);
// }

//to get string size
// let str="vishnu";
// let size=0;
// for(let i of str)
// {
//     console.log("i=",i);
//     size++;
// }
// console.log("string size is=",size);

//for-in loop
// let student=
// {
//     name:"vishnu",
//     age:29,
//     cgpa:7.5,
//     ispass:true
// }
// for(let i in student)
// {
//     console.log(i);
// }

// let student=
// {
//     name:"vishnu",
//     age:29,
//     cgpa:7.5,
//     ispass:true
// }
// for(let key in student)
// {
//     console.log("key=",key ,"value=",student[key]);
// }

//print numbers from 0 to 100
// for(let num=0; num<=100; num++)
// {
//     if (num%2===0)
//     {
//     console.log("num=",num);
// }
// }

//print even numbers from 0 to 100

// for(let num=0;num<=100;num++)
// {
//     if(num%2===0)
//     {
//     console.log("num=",num);
// }
// }

//print odd numbers from 0 to 100
// for (let num=0;num<=100; num++)
// {
//     if(num%2!==0)
//     {
//     console.log("num=",num);
// }
// }

// //Question 2
// let gamenum=24;
// let usernum=prompt("Guess the user number:");
// while(usernum!=gamenum) //here in prompt we get numbers in string form so we should not use ==
// {
//     usernum=prompt("you have entered a wrong number. Guess again:");
// }
//     console.log("congratulations, you have entered the right number");

//string
// let str="vishnu vardhan";

//string
// let str="vishnu vardhan";
// let str2='Hello!';

//To get string position
// let str="vishnu";
// console.log(str[5]);

// let str="vishnu";
// let str1="Hello!";
// console.log(str[3],str1[4]);

//Template literal
// let specialstring=`This is Template Literal`;
// console.log(specialstring);

// let specialString=`This is Template Literal`;
// console.log(typeof specialString);

// let object=
// {
//     item:"pen",
//     cost:10,
//     color:"black"
// }
// console.log("object=",object);

// let object=
// {
//     item:"pen",
//     cost:10,
//     color:"black"
// }
// console.log("the cost of", object.item, "is", object.cost,"rupees");

// let object=
// {
//     item:"pen",
//     cost:10,
//     color:"black"
// }
// console.log("the color of", object.item,"is",object.color,);

// let object=
// {
//     item:"pen",
//     cost:10,
//     color:"black"
// }
// console.log("the cost of",object.item,"is");

// let object=
// {
//     item:"pen",
//     cost:10,
//     color:"black"
// }
// let output= `The cost of ${object.item} is ${object.cost} rupees`;
// console.log(output);

// let specialstring=`This is a Template Literal,${6*6}`;
// console.log(specialstring);

// let string=`vishnu \n vardhan`;
// console.log(string);

// let string=`vishnu\nvardhan`;
// console.log(string);

// let string=`vishnu \t vardhan`;
// console.log(string);

// let string=`vishnu\tvardhan`;
// console.log(string.length);

// let str="vishnu vardhan";
// console.log(str);

// let str="vishnu vardhan";
// str=str.toUpperCase();
// console.log(str);

// let str="VISHNU VARDHAN";
// str=str.toLowerCase();
// console.log(str);

// let str=" vishnu vardhan ";
// str=str.trim();
// console.log(str);

// let str="vishnu vardhan";
// console.log(str.toUpperCase());

// let str="vishnu vardhan";
// console.log(str.slice(1,7));

// let str="vishnu vardhan";
// str=str.slice(1,5);
// console.log(str);

// let str="vishnu vardhan";
// console.log(str.slice(3));

// let str1="Hello!";
// let str2="vishnu vardhan";
// let result=str1.concat(str2);
// console.log(result);

// let str1="Hello!";
// let str2="vishnu vardhan";
// console.log(str1.concat(str2));

// let str1="Hello!";
// let str2="vishnu vardhan";
// console.log(str2.concat(str1));

// let str1="Hello!";
// let str2="Vishnu vardhan";
// console.log(str1+str2);

// let str1="vishnu";
// let str2="vardhan";
// console.log("How are you!",str1+str2);

// let str1="Hi";
// let str2="Vishnu";
// console.log("Hello!"+str1+str2);

// let str1="vishnu";
// let str2="vardhan";
// console.log("Hi"+"Hello!");

// let str="How are you";
// console.log(str.replace("How","Who"));

// let str="Helplolo";
// console.log(str.replace("Helplolo","Help"));

// let str="Hellolololo";
// console.log(str.replaceAll("lo","p"));

// let str="Hello!";
// console.log(str.charAt(0));

// let str="Hello!";
// str=str.replace("H","C");
// console.log(str);

// let fullName=prompt("enter your fullName");
// console.log(fullName);

// let fullName=prompt("enter your fullName");
// let username="@"+fullName;
// console.log(username);

// let fullName=prompt("enter you fullName");
// let username="@"+fullName+fullName.length;
// console.log(username);

//Arrays
// let marks=[95,85,75,65,55];
// console.log(marks);

// let marks=[95,85,75,65,55];
// console.log(marks);
// console.log(marks.length);

// let heroines=["Kajal","Samyuktha","Trisha"];
// console.log(heroines);

//Array Indices
// let marks=[95,85,75,65,55];
// console.log(marks);

//Looping over an array
// let heroines=["Kajal","Samyuktha","Trisha"];
// for(let idx=0; idx<heroines.length; idx++);
// {
// console.log(heroines[idx]);
// }

// let heroines=["Kajal","Samyuktha","Trisha"];
// for (let i=0; i<heroines.length; i++)
// {
// console.log(heroines[i]);
// }

// let crickters=["sehwag","sachin","dravid"];
// for (let idx=0; idx<crickters.length;idx++)
// {
//     console.log(crickters[idx]);
// }

//for of
// let heroines=["Kajal","Samyuktha","Trisha"];
// for(let heroine of heroines)
// {
// console.log(heroine);
// }

// let cities=["Delhi","Mumbai","Hyderabad","Chennai","Banglore"];
// for(let city of cities)
// {
//     console.log(city);
// }

//Uppercase
// let cities=["Delhi","Mumbai","Hyderabad","Chennai","Banglore"];
// for(let city of cities)
// {
//     console.log(city.toUpperCase());
// }

// let marks=[85,97,44,37,76,60];
// let sum=0;
// for (let total of marks)
// {
//     sum=sum+total;
// }    
// console.log(sum);

//For a given array with marks of student  [85, 97, 44, 37, 76, 60] find the average marks 
//of entire class.

// let marks=[85,97,44,35,76,60];
// let sum=0;
// for (let total of marks)
// {
//     sum=sum+total;
// }
// let avg=sum/marks.length;
// console.log(`The average marks of class=${avg}`);

//For a given array with price of 5 items [250,645,300,900,50]. 
//All the items have offer of 10% of them. Change the array to store final price after applying offer.

// let items=[250,645,300,900,50];
// for(let val of items)
// {
//     console.log(val);
// }

// let items=[250,645,300,900,50];
// let i=0;
// for (let val of items)
// {
//     console.log(`value of ${i}=${val}`);
//     i++;
// }

// let items=[250,645,300,900,50];
// for (let i=0; i<items.length; i++)
// {
//     console.log(items);
// }

// let items=[250,645,300,900,50];
// let i=0;
// for(let val of items)
// {
//     console.log(`The value of ${i}=${val}`);
//     let offer=val/10;
//     items[i]=items[i]-offer;
//     console.log(`The value after the offer=${items[i]}`);
//     i++;
// }

// let items=[250,645,300,900,50];
// let i=0;
// for (let val of items)
// {
//     let offer=val/10;
//     items[i]=items[i]-offer;
//     console.log(`The value after the offer=${items[i]}`);
//     i++;
// }

// let items=[250,645,300,900,50];
// for (let i=0; i<items.length; i++)
// {
//     let offer=items[i]/10;
//     items[i]=items[i]-offer;
// }
// console.log(items);

// let fruits= ["apple", "papaya", "watermelon"];
// console.log(fruits);

// let fruits=["apple", "papaya", "watermelon"];
// fruits.push("grapes","pineapple");
// console.log(fruits);

// let fruits=["apple","papaya","guava","pineapple","watermelon"];
// console.log(fruits);

// let fruits=["apple","papaya","guava","pineapple","watermelon"];
// console.log(fruits);
// fruits.pop();
// console.log(fruits);

// let fruits=["apple","papaya","guava","pineapple","watermelon"];
// console.log(fruits);
// let deletedfruits=fruits.pop();
// console.log(fruits);
// console.log("deleted", deletedfruits);

// let fruits=["apple","papaya","guava","pineapple","watermelon"];
// console.log(fruits);
// console.log(fruits.toString());

// let marks=[97,85,77,65,54];
// console.log(marks);

// let bikes=["Hero","Honda","Yamaha","Ducati","RE"];
// let cars=["Benz","Audi","Ferrari","Lamborgini","Volkswagen"];
// let vehicles=bikes.concat(cars);
// console.log(vehicles);

// let bikes=["Hero","Honda","Yamaha","Ducati","RE"];
// let cars=["Benz","Audi","Ferrari","Lamborgini","Volkswagen"];
// let trucks=["Tata","Volvo","Bharat Benz"];
// let vehicles=bikes.concat(cars,trucks);
// console.log(vehicles);

// let bikes=["Hero","Honda","Yamaha","Ducati","RE"];
// bikes.unshift("BMW");

// let bikes=["Hero","Honda","Yamaha","Ducati","RE"];
// let val=bikes.shift();
// console.log("deleted",val);

// let bikes=["Hero","Honda","Yamaha","Ducati","RE"];
// bikes.shift();
// console.log(bikes);

// let bikes=["Hero","Honda","Yamaha","Ducati","RE","Suzuki"];
// console.log(bikes);
// console.log(bikes.slice(1,4));

// let bikes=["Hero","Honda","Yamaha","Ducati","RE","Suzuki"];
// console.log(bikes);
// console.log(bikes.slice(1));

// let bikes=["Hero","Honda","Yamaha","Ducati","RE","Suzuki"];
// console.log(bikes);
// console.log(bikes.slice());

// let arr=[1,2,3,4,5,6,7,8];
// console.log(arr);

// let arr=[1,2,3,4,5,6,7,8];
// arr.splice(1,3,24,36);
// console.log(arr);

// let arr=[1,2,3,4,5,6,7,8];
// arr.splice(2,0,48);
// console.log(arr);

// let arr=[1,2,3,4,5,6,7,8];
// arr.splice(3,1);
// console.log(arr);

// let arr=[1,2,3,4,5,6,7,8];
// arr.splice(3,1,12);
// console.log(arr);

// let arr=[1,2,3,4,5,6,7,8];
// arr.splice();
// console.log(arr);

// Create an array to store companies -- “Bloomberg”, “Microsoft”, “Google”, “Uber”, “IBM”, “Netflix” 
// a.	Remove first company from the array
// b.	Remove Uber and OLA in its place
// c.	Add Amazon at the end

//A

// let companies=["Bloomberg", "Microsoft", "Google", "Uber", "IBM", "Netflix"];
// console.log(companies);
// console.log(companies.slice(1));

// let companies=["Bloomberg", "Microsoft", "Google", "Uber", "IBM", "Netflix"];
// companies.shift(1);
// console.log(companies);

//B

// let companies=["Bloomberg", "Microsoft", "Google", "Uber", "IBM", "Netflix"];
// companies.splice(3,1,"OLA");
// console.log(companies);

// let companies=["Bloomberg", "Microsoft", "Google", "Uber", "IBM", "Netflix"];
// companies.push("Amazon");
// console.log(companies);

//Function

// function myfunction() {
//     console.log("Hello!");
//     console.log("How are you");
// }
// myfunction();

// //To print the function for two times need to call function twice
// function myfunction() {
//     console.log("Hello!");
//     console.log("How are you");
// }
// myfunction();
// myfunction(); 

// function myfunction(msg){ //Here msg is a variable,inside function definition msg is parameter -- Input
//     console.log(msg);
// }
// myfunction("Hello!"); //Here Hello is a variable, inside function call Hello is a argument

// function sum(x,y){
//     console.log(x+y);
// }

// function sum(x,y){ //Here x,y are parameters known as local variables of function. 
//     //as these local variables are declared inside the block scope code it cannot be used outside the block
//     s=x+y;
//     console.log("before return");
//     return s;
//     console.log("after return"); //Here once after giving return if we write any code after return statement it will not execute
// }
// let val=sum(4,6); // Here after return we will declare 2nd variable
// console.log(val);

// function sum(x,y){
//     s=x+y;
//     console.log("Before return");
//     return s;
// }
// let val=sum(3,6);
// console.log(x); //Here as mentioned earlier local variables decalred inside the block cannot be used outside the block
// console.log(val);

//Arrow function
//sum
// function sum(x,y){
//     return x+y;
// }
// const arrowsum=(x,y) =>{
//     console.log(x+y);
// }

//Multiplication
// function multiply(x,y){
//     return x*y;
// }
// const arrowmultiply=(x,y)=>{
//     console.log(x*y);
// }

// function multiply(x,y){
//     return x*y;
// }
// const arrowmultiply=(x,y)=>{
//     return x*y;
// }

// const printhello=()=>{
//     console.log("Hello!");
// }


//Create a function using function keyword that takes a string as an argument & returns number of vowles in the string.
// function countVowels(str){  //lets take a string "vishnuvardhan" and check the vowels in string based on index position
//     for(const char of str){  //by using our string we will take each character
//     console.log(char);    //print those characters by using console.log
//     }
// }


// function countVowels(str){  
//     for(const char of str){  
//     console.log(char);    
//     }
// }

// function countvowles(str){
//     let count=0;
//     for(const char of str){
//         if (
//             char ==="a"||
//             char ==="e"||
//             char ==="i"||
//             char ==="o"||
//             char ==="u"
//         )
//         {
//         count++;
//         }  
//     }
//     console.log(count);  
// }

// function countvowels(str){
//     let count=0;
//     for(const char of str){
//         if(
//             char==="a"||
//             char==="e"||
//             char==="i"||
//             char==="o"||
//             char==="u"
//         )
//         {
//             count++
//         }
//     }
//     console.log(count);
// }

// function countvowles(str){
//     let count=0;
//     for(const char of str){
//         if(
//             char==="a"||
//             char==="e"||
//             char==="i"||
//             char==="o"||
//             char=="u"
//         )
//         {
//             count++;
//         }
//     }
//     return count;
// }

// const countvowels=(str)=>{
//     let count=0;
//     for(const char of str){
//         if(
//             char==="a"||
//             char==="e"||
//             char==="i"||
//             char==="o"||
//             char==="u"
//         )
//         {
//             count++;
//         }
//     }
//     return count;
// }

//Callback Function: Here, it is a function to execute for each element in the array.

// let array=[1,2,3,4,5,6];
// array.forEach(function printval(val){
//     console.log(val);
// })

// let array=[1,2,3,4,5,6];
// array.forEach((val)=>{
//     console.log(val);
// })

// let array=["Delhi","Mumbai","Chennai","Banglore","Goa"];
// array.forEach((val)=>{
//     console.log(val);
// })

// let array=["Delhi","Mumbai","Goa","Banglore","Chennai"];
// array.forEach((val)=>{
//     console.log(val.toUpperCase());
// })

// let array=["Delhi","Mumbai","Goa","Banglore","Chennai"];
// array.forEach((val,index)=>{
//     console.log(val.toUpperCase(),index);
// })

// let array=["Delhi","Mumbai","Goa","Banglore","Chennai"];
// array.forEach((val,index,array)=>{
//     console.log(val,index,array);
// })

// let val=[1,2,3,4,5,6];
// val.forEach((val)=>{
//     console.log(val**2);
// });

// let num=[1,2,3,4,5,6];
// num.forEach((num)=>{
//     console.log(num*num);
// })

// let array=[2,4,6,8];
// let CalcSquare=((array)=>{
//     console.log(array*array);
// })
// array.forEach(CalcSquare);

//MAP
// let array=[1,2,3,4,5,6];
// array.map((val)=>{
//     console.log(val);
// })

// let array=[1,2,3,4,5,6];
// let newarray=array.map((val)=>{
//     return val;
// })
// console.log(newarray);

// let array=[2,4,6,8];
// let newarray=array.map((val)=>{
//     return val*val;
// })
// console.log(newarray);

// let array=[1,2,3,4,5,6];
// let newarray=array.map((val)=>{
//     return val*2;
// })
// console.log(newarray);

// let array=[1,2,3,4,5,6];
// let evenarray=array.filter((val)=>{
//     return val%2===0;
// })
// console.log(evenarray);

// let array=[1,2,3,4,5,6];
// let evenarray=array.filter((val)=>{
//     return val%2!==0;
// })
// console.log(evenarray);

// let array=[1,2,3,4,5,6,7,8,9];
// let newarray=array.filter((val)=>{
//     return val>2;
// })
// console.log(newarray);

// let array=[1,2,3,4,5,6];
// const output=array.reduce((result,currentvalue)=>{
//     return result+currentvalue;
// });
// console.log(output);

// let array=[1,2,3,4,5];
// const output=array.reduce((accumulator,currentvalue)=>{
//     return accumulator+currentvalue;
// });
// console.log(output);

// let array=[1,2,3,4,5,6];
// const output=array.reduce((previous,currentvalue)=>{
//     return previous>currentvalue?previous:currentvalue;
// });
// console.log(output);

// let array=[1,2,3,4,5,6];
// const output=array.reduce((previous,currentvalue)=>{
//     return previous<currentvalue?previous:currentvalue;
// });
// console.log(output);

// let marks=[87,93,64,99,86];
// let toppers=marks.filter((val)=>{
//     return val>90;
// });
// console.log(toppers);

// let n=prompt("enter a number:");
// let array=[]; //Here create an empty array and store values from 1 to n
// for (i=1; i<=n; i++){ //Here values can be stored in the looop
//     array[i-1]=i; //Here i is array index value 
// }
// console.log(array);

// let n=prompt("enter a number:");
// let array=[];
// for (i=1; i<=n; i++){
//     array[i-1]=i;
// }
// console.log(array);
// let result=array.reduce((result,currentvalue)=>{
//     return result+currentvalue;
// })
// console.log(result);

// let n=prompt("enter a number:");
// let array=[];
// for (i=1; i<=n; i++){
//     array[i-1]=i;
// }
// console.log(array);
// let factorial=array.reduce((result,currentvalue)=>{
//     return result*currentvalue;
// })
// console.log(factorial);

// let n=prompt("enter a number:");
// let array=[];
// for (i=1; i<=n; i++){
//     array[i-1]=i;
// }
// console.log(array);
// let division=array.reduce((result,currentvalue)=>{
//     return result/currentvalue;
// })
// console.log(division);

// console.log("Hello!");
// alert("Vishnu vardhan");
// console.log("Hello!");
// window.console.log("Hello1!");
// window.alert("Hello2!");

// console.dir(window.document)
// console.dir(document)
// console.dir(document.body)
// console.dir(document.body)
// console.log(document.body)
// console.dir(document.head)
//console.dir(document.body.childNodes[1])
//document.getElementById("heading")
// let heading=document.getElementById("heading"); //h1
// console.log(heading);
// let heading=document.getElementById("heading");
// console.dir(heading);
// let headings=document.getElementsByClassName("heading");
// console.log(headings)
// console.dir(headings)
// let heading=document.getElementById("myId");
// console.dir(heading);

// let headings=document.getElementsByClassName("myclass");
// console.dir(headings);
// console.log(headings);

// let paragraphs=document.getElementsByTagName("P");
// console.dir(paragraphs);

// let firstelements=document.querySelector("P");
// console.dir(firstelements);

// let allelement=document.querySelectorAll("P");
// console.dir(allelement);

// let firstelement=document.querySelector(".myclass");
// console.dir(firstelement);

// let allelements=document.querySelectorAll(".myclass");
// console.dir(allelements);

// let firstelement=document.querySelector("#myId");
// console.dir(firstelement);

// let firstelement=document.querySelector("P");
// console.dir(firstelement);

// console.dir(document.body.firstChild);

// let div=document.querySelector("div");
// console.dir(div);

// let heading=document.querySelector("h1");

// let h2=document.querySelector("h2");
// console.dir(h2);

// let h2=document.querySelector("h2");
// console.dir(h2.innerText);

// let h2=document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText=h2.innerText+"Vishnuvardhan JS";

// let divs=document.querySelectorAll(".Box");
// console.log(divs);

// let divs=document.querySelectorAll(".Box");
// console.log(divs[0]);

// let divs=document.querySelectorAll(".Box");
// divs[0].innerText="new unique value 1";
// divs[1].innerText="new unique value 2";
// divs[2].innerText="new unique value 3";

// let divs=document.querySelectorAll(".box");
// for(div of divs){
//     console.log(div);
// }

// let divs=document.querySelectorAll(".box");

// for(div of divs){
//     console.log(div);
// }

// divs[0].innerText="new unique value 1";
// divs[1].innerText="new unique value 2";
// divs[2].innerText="new unique value 3";

// let divs=document.querySelectorAll(".box");
// for(div of divs){
// console.log(div.innerText);
// }
// divs[0].innerText="new unique value 1";
// divs[1].innerText="new unique value 2";
// divs[2].innerText="new unique value 3";

// let divs=document.querySelectorAll(".box");
// let idx=1;
// for(div of divs){
//     div.innerText=`new unique value ${idx}`;
//     idx++;
// }

// let div=document.querySelector("div");
// console.log(div);

// let div=document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id);

// let div=document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id);
// let name=div.getAttribute("name");
// console.log(name);

// let para=document.querySelector("p");
// console.log(para.getAttribute("class"));

// let para=document.querySelector("p");
// console.log(para.setAttribute("class","newclass"));

// let div=document.querySelector("div");
// console.log(div);

// let div=document.querySelector("div");
// div.style.backgroundColor="green";


// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.style.backgroundColor="purple"

// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.style.backgroundColor="purple";
// div.style.fontSize="30px";

// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.style.backgroundColor="purple";
// div.innerText="Hello!";

// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.style.backgroundColor="purple";
// div.style.visibility="hidden";

// let newBtn=document.createElement("button");
// console.log(newBtn);

// let newBtn = document.createElement("button");
// console.log(newBtn);

// let newBtn=document.createElement("button");
// newBtn.innerText="click me!";
// console.log(newBtn);


// let newbtn=document.createElement("button");
// newbtn.innerText="click me!";
// console.log(newbtn);
// let div=document.querySelector("div");
// div.append(newbtn);


// let newbtn=document.createElement("button");
// console.log(newbtn);
// newbtn.innerText="click me!";
// let div=document.querySelector("div");
// div.prepend(newbtn);

// let newbtn=document.createElement("button");
// console.log(newbtn);
// newbtn.innerText="click me!";
// let div=document.querySelector("div");
// div.before(newbtn);

// let newbtn=document.createElement("button");
// console.log(newbtn);
// newbtn.innerText="click me!";
// let div=document.querySelector("div");
// div.after(newbtn);

// let newbtn=document.createElement("button");
// console.log(newbtn);
// newbtn.innerText="click me!"
// let p=document.querySelector("p");
// p.after(newbtn);

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="<i>Hi, i am Shaswati!</i>";
// console.log(newHeading);
// document.querySelector("body").prepend(newHeading);

// let newHeading=document.createElement("h1");
// console.log(newHeading);
// newHeading.innerText="Hi, I am Shaswati!";
// document.querySelector("body").prepend(newHeading);

// let newHeading=document.createElement("h1");
// console.log(newHeading);
// newHeading.innerText="Hi I am Shaswati!";
// let div=document.querySelector("div");
// div.prepend(newHeading);


// let newHeading=document.createElement("h1");
// console.log(newHeading);
// newHeading.innerHTML="<i>Hi, i am Shaswati!</i>";
// document.querySelector("body").prepend(newHeading);
// let p=document.querySelector("p");
// p.remove();

// let newHeading=document.createElement("h1");
// console.log(newHeading);
// newHeading.innerText="Hi, i am Shaswati!"
// document.querySelector("body").prepend(newHeading);
// let p=document.querySelector("p");
// p.remove();
// newHeading.remove();

// let newHeading=document.createElement("h1");
// console.log(newHeading);
// newHeading.innerText="Hi, i am Shaswati!"
// document.querySelector("body").prepend(newHeading);
// newHeading.remove();

// Create a new button element. Give it a text “click me”, background color of red & text color of white. 
// Insert the button as the first element inside the body tag.

// let newbtn=document.createElement("button");
// console.log(newbtn);
// newbtn.innerText="click me!";
// newbtn.style.color="white"; //here newbtn is the node
// newbtn.style.backgroundColor="red";
// document.querySelector("body").prepend(newbtn);

// Create a <p> tag in HTML, give it a class and some styling.
// Now create a new class in CSS and try to append this class to the <p> element.
// Did you notice how to overwrite the class name when you add a new one

// let para=document.querySelector("p");
// console.log(para);

// let btn1=document.querySelector("#btn1");

// let btn1=document.querySelector("#btn1");
// btn1.onclick=() =>{
//     console.log("btn1 was clicked");
//     let a=25;
//     a++;
//     console.log(a);
// };

// let div=document.querySelector("div");
// div.onmouseover=()=>{
//     console.log("you are inside div");
// };

// let btn1=document.querySelector("#btn1");
// btn1.onclick=() =>{
//     console.log("Handler1");    
// };

// btn1.onclick=() =>{
//     console.log("Handler2");    
// };

// let btn1=document.querySelector("#btn1");
// btn1.onclick=(e)=>{
//     console.log(e);
// }

// let btn1=document.querySelector("#btn1");
// btn1.onclick=(evt)=>{
//     console.log(evt);
//     console.log(evt.type);
// }


// let btn1=document.querySelector("#btn1");
// btn1.onclick=(evt)=>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
// }

// let btn1=document.querySelector("#btn1");
// btn1.onclick=(evt)=>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);
// }

// let div=document.querySelector("div");
// div.onmouseover=(evt)=>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);
// }

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
// console.log("button1 one was clicked");
// });
// let div=document.querySelector("div");

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked");
//     console.log("button1 was clicked-Handler2");
// })
// let div=document.querySelector("div");

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",(evt)=>{
//     console.log("button1 was clicked");
//     console.log(evt);
//     console.log(evt.type);
// });

// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked--Handler2");
// });
// let div=document.querySelector("div");

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",(evt)=>{
//     console.log("button1 was clicked-Handler1");
// });

// btn1.addEventListener("click",()=>{
//     console.log("butto1 was clicked-Handler2");
// });

// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked-Handler3");
// });

// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked-Handler4");
// });

// btn1.removeEventListener("click",()=>{
//     console.log("button1 was clicked-Handler3");
// });

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",(evt)=>{
//     console.log("button1 was clicked-Handler1");
// });

// btn1.addEventListener("click",()=>{
//     console.log("butto1 was clicked-Handler2");
// });

// const Handler3 =()=>{
//     console.log("button1 was clicked-Handler3");
// }
// btn1.addEventListener("click",Handler3);

// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked-Handler4");
// });

// btn1.removeEventListener("click",Handler3);

// let modebtn=document.querySelector("#mode");
// console.log(modebtn);

// let modebtn=document.querySelector("#mode");
// modebtn.addEventListener("click",()=>{
//     console.log("you are trying to change mode");
// });

// let modebtn=document.querySelector("#mode");
// let currmode="light";
// modebtn.addEventListener("click",()=>{
//     if (currmode==="light"){
//         currmode="dark";
//     }else{
//         currmode="light";
//     }
//     console.log(currmode);
// });

// let modebtn=document.querySelector("#mode");
// let currmode="light";
// modebtn.addEventListener("click",()=>{
//     if(currmode==="light"){
//         currmode="dark";
//         document.querySelector("body").style.backgroundColor="black";
//     }else{
//         currmode="light";
//         document.querySelector("body").style.backgroundColor="white";
//     }
//     console.log(currmode);
// });

// let modebtn=document.querySelector("#mode");
// let body=document.querySelector("body")
// let currmode="light";
// modebtn.addEventListener("click",()=>{
//     if(currmode==="light"){
//     currmode="dark";
//     body.classList.add("dark");
//     body.classList.remove("light");
//     }else{
//         currmode="light";
//         body.classList.add("light");
//         body.classList.remove("dark");
//     }
//     console.log(currmode);
// });

//Project Tic Tac Toe

// console.log("Hello!");
// alert("Vishnu vardhan");
// console.log("Hello!");
// window.console.log("Hello1!");
// window.alert("Hello2!");

// console.log("Hello!");
// console.log("Hello1 !");
// console.log("Hello2 !");

// console.dir(window.document);

// console.dir(document);

// console.dir(window.document.body);

// console.dir(document.body);

// console.dir(document.body);
// console.log(document.body);

// console.dir(document.head);

// console.dir(document.body.childNodes[1]);

// console.dir(document.body.childNodes[1].innerText="Hanuman");

// document.body.childNodes[1].innerText="Hanuman";

// console.dir(document.body.childNodes[1].innerText="Shaswati");

// document.body.childNodes[1].innerText="Shaswati";

// console.dir(document.body.childNodes[2].innerText="Hanuman");

// document.getElementById("Heading");

// let heading=document.getElementById("heading");
// console.dir(heading);

// let heading=document.getElementById("heading");
// console.dir(heading);

// document.getElementById("heading")
// let heading=document.getElementById("heading"); //h1
// console.log(heading);
// let heading=document.getElementById("heading");
// console.dir(heading);
// let headings=document.getElementsByClassName("heading");


// document.getElementById("heading");
// let heading=document.getElementById("heading");
// console.log(heading);

// let heading=document.getElementById("heading");
// console.dir(heading);

// document.getElementsByClassName("myclass");

// let headings=document.getElementsByClassName("heading-class");
// console.dir(headings);
// console.log(headings);

// let heading=document.getElementById("myId");
// console.dir(heading);
// console.log(heading);
// let headings=document.getElementsByClassName("heading-class");
// console.dir(headings);
// console.log(headings);

// let paragraphs=document.getElementsByTagName("p");
// console.dir(paragraphs);


// let firstelement=document.querySelector("p");
// console.dir(firstelement);

// let firstelement=document.querySelectorAll("p");
// console.dir(firstelement);

// let firstelement=document.querySelector(".heading-class");
// console.dir(firstelement);

// let firstelement=document.querySelectorAll(".heading-class");
// console.dir(firstelement);

// let firstelement=document.querySelector("#myId");
// console.dir(firstelement);

// let firstelement=document.querySelector("p");
// console.dir(firstelement);

// console.dir(document.body.firstChild);

// console.dir(document.body.childNodes[1]);

// console.dir(document.body.childNodes[0].nextSibling);

// console.dir(document.body.firstChild);

// console.dir(document.body.lastChild);

// console.dir(document.body.childNodes[0]);

// console.dir(document.body.childNodes[1]);

// console.dir(document.body.childNodes[0].nextSibling);


// let Fruits=document.querySelector("div");
// console.dir(Fruits);

// let fruits=document.querySelector("div");
// console.dir(fruits);

// let heading=document.querySelector("h1");
// console.dir(heading);

// console.dir(document.body.firstChild);

// let heading=document.querySelector("h1");

// let h2=document.querySelector("h2");
// console.dir(h2);

// let h2=document.querySelector("h2");
// console.dir(h2.innerText);

// let h2=document.querySelector("h2");

// let h2=document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText=h2.innerText+"Vishnuvardhan";

// let div=document.querySelectorAll(".Box");
// console.dir(div);

// let sha=document.querySelectorAll(".Box");
// console.log(sha[0]);

// let div=document.querySelectorAll(".Box");
// div[0].innerText="new unique value 1";
// div[1].innerText="new unique value 2";
// div[2].innerText="new unique value 3";

// let divs=document.querySelectorAll(".Box");
// for (div of divs){
//     console.log(div);
// }

// let divs=document.querySelectorAll(".Box");
// for(div of divs){
//     console.log(div.innerText);
// }

// let divs=document.querySelectorAll(".Box");
// // for(div of divs){
// //     console.log(div);
// // }
// // divs[0].innerText="new unique value 1";
// // divs[1].innerText="new unique value 2";
// // divs[2].innerText="new unique value 3";


// let divs=document.querySelectorAll(".Box");
// for(div of divs){
//     console.log(div.innerText);
// }
// divs[0].innerText="new unique value 1";
// divs[1].innerText="new unique value 2";
// divs[2].innerText="new unique value 3";

// let divs=document.querySelectorAll(".Box");
// let idx=1;
// for (div of divs){
// div.innerText=`new unique value ${idx}`;
// idx++;
// }

// let divs=document.querySelectorAll(".Box");
// console.log(divs);
// divs[0].innerText="new unique value 1";

// let divs=document.querySelectorAll(".Box");
// let idx=1;
// for(div of divs){
// div.innerText=`new unique value ${idx}`;
// idx++;
// }

// let divs=document.querySelectorAll(".Box");
// let idx=1;
// for(div of divs){
// div.innerText=`new unique value ${idx}`;
// idx++;
// }

// let div=document.querySelector("div");
// console.log(div);

// let div=document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id);

// let div=document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id);

// let div=document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id);
// let name=div.getAttribute("name");
// console.log(name);

// let p=document.querySelector("p");
// console.log(p.getAttribute("class"));

// let p=document.querySelector("p");
// console.log(p);
// // let class=p.getAttribute("class");
// // console.log(class);

// let div=document.querySelector("div");
// console.log(div.getAttribute("id"));

// let p=document.querySelector("p");
// console.log(p.getAttribute("class"));

// let p=document.querySelector("p");
// console.log(p);
// let attribute=p.getAttribute("class");
// console.log(attribute);

// let div=document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id);
// let name=div.getAttribute("name");
// console.log(name);

// let p=document.querySelector("p");
// console.log(p);
// let attribute=p.getAttribute("class");
// console.log(attribute);

// let attribute=document.querySelector("p");
// console.log(attribute.setAttribute("class","para"));

// let attribute=document.querySelector("p");
// console.log(attribute.setAttribute("class","Shaswati"));

// let div=document.querySelector("div")
// console.log(div);

// let div=document.querySelector("div");
// div.style.backgroundColor="orange";

// let div=document.querySelector("div");
// div.style.backgroundColor="pink";

// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.style.backgroundColor="yellow";

// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.style.backgroundColor="purple";
// div.innerText="Hanuman";

// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.style.backgroundColor="yellow";
// div.style.visibility="hidden";

// let newBtn=document.createElement("button");
// console.log(newBtn);

// let newBtn=document.createElement("button");
// newBtn=newBtn.innerText="click me";
// console.log(newBtn);

// let newBtn=document.createElement("button");
// newBtn.innerText="click me";
// console.log(newBtn);

// let newBtn=document.createElement("button");
// newBtn.innerText="click me";
// console.log(newBtn);
// let div=document.querySelector("div");
// div.append(newBtn);

// let newBtn=document.createElement("button");
// newBtn.innerText="click me";
// console.log(newBtn);
// let div=document.querySelector("div");
// div.prepend(newBtn);

// let newBtn=document.createElement("button");
// newBtn.innerText="click me"
// console.log(newBtn);
// let div=document.querySelector("div");
// div.before(newBtn);

// let newBtn=document.createElement("button");
// newBtn.innerText="click me";
// console.log(newBtn);
// let div=document.querySelector("div");
// div.after(newBtn);

// let newbtn=document.createElement("button");
// newbtn.innerText="click me";
// console.log(newbtn);
// let p=document.querySelector("p");
// p.after(newbtn)

// let newHeading=document.createElement("h1");
// newHeading.innerText="Shaswati";
// console.log(newHeading);
// let body=document.querySelector("body");
// body.prepend(newHeading);

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="<i>Hi, Shaswati </i>";
// console.log(newHeading);
// document.querySelector("body").prepend(newHeading);

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="<i>Hi, i am Shaswati!</i>";
// console.log(newHeading);
// document.querySelector("body").prepend(newHeading);

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="<i>Shaswati</i>";
// console.log(newHeading);
// let body=document.querySelector("body");
// body.prepend(newHeading);

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="<i>Hi, i am Shaswati!</i>";
// console.log(newHeading);
// document.querySelector("body").prepend(newHeading);

// let newHeading=document.createElement("h1");
// newHeading.innerText="Hi Shaswati";
// console.log(newHeading);
// document.querySelector("body").prepend(newHeading);

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="<i> Hi, Shaswati </i>";
// console.log(newHeading);
// document.querySelector("body").prepend(newHeading);
// let p=document.querySelector("p");
// p.remove();

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="<i> Hi, Shaswati </i>";
// console.log(newHeading);
// let body=document.querySelector("body");
// body.prepend(newHeading);
// let p=document.querySelector("p");
// p.remove();
// newHeading.remove();

// let newHeading=document.createElement("h1");
// newHeading.innerHTML="Hi, Shaswati";
// console.log(newHeading);
// document.querySelector("body").prepend(newHeading);
// let newHeading=document.querySelector("newHeading");
// newHeading.remove();

// let newBtn=document.createElement("button");
// console.log(newBtn);
// newBtn.innerText="click me"
// newBtn.style.backgroundColor="red";
// newBtn.style.color="white";
// document.querySelector("body").prepend(newBtn);

// let para=document.querySelector("p");
// console.log(para);

// let btn1=document.querySelector("btn1");

// let btn1=document.querySelector("#btn1");
// btn1.onclick=()=>{
//     console.log("btn1 was clicked");
// }

// let btn1=document.querySelector("#btn1");
// btn1.onclick=()=>{
//     console.log("btn1 was clicked");
// }

// let btn1=document.querySelector("#btn1");
// btn1.onclick=()=>{
//     console.log("btn1 was clicked");
// }
// let a=23;
// a++;
// console.log(a);

// let div=document.querySelector("div");
// div.onmouseover=()=>{
//     console.log("you are in a div");
// }

// let btn1=document.querySelector("#btn1");
// btn1.onclick=()=>{
//     console.log("button was clicked");
// }
// let a=23;
// a++;
// console.log(a);

// let btn1=document.querySelector("#btn1");
// btn1.onclick=()=>{
//     console.log("Handler 1");
// }
// btn1.onclick=()=>{
//     console.log("Handler 2");
// }

// let btn1=document.querySelector("#btn1");
// btn1.onclick=(e)=>{
//     console.log(e);
// }

// let btn1=document.querySelector("#btn1");
// btn1.onclick=(e)=>{
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX, e.clientY);
// }

// let div=document.querySelector("div");
// div.onmouseover=(e)=>{
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX,e.clientY);
// }

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
//     console.log("Button was clicked");
// })

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked");
//     console.log("Button1 was clicked-Handler2");
// })

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",(event)=>{
//     console.log("Button1 was clicked");
//     console.log(event);
//     console.log(event.type);
// })
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler2");
// })

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",(event)=>{
//     console.log("Button1 was clicked");
//     console.log(event);
//     console.log(event.type);
// })
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler1");
//     console.log("Button1 was clicked-Handler2");
//     console.log("Button1 was clicked-Handler3");
// })

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",(event)=>{
//     console.log("Button was clicked");
//     console.log(event);
//     console.log(event.type);
// })
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler1");
// })
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler2");
// })
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler3");
// })
// btn1.removeEventListener("click",()=>{
//     console.log("Button1 was clicked-Hanlder3");
// })

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler1");
// })
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler2");
// })
// const Handler3=()=>{
//     console.log("Button1 was clicked-Handler3");
// }
// btn1.addEventListener("click",Handler3);
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler4");
// })
// btn1.removeEventListener("click",Handler3);

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler1");
// })
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler2");
// })
// const Handler3=()=>{
//     console.log("Button1 was clicked-Handler3");
// }
// btn1.addEventListener("click",Handler3);
// btn1.addEventListener("click",()=>{
//     console.log("Button1 was clicked-Handler5");
// })
// btn1.removeEventListener("click",Handler3);

// let modebtn=document.querySelector("#mode");
// console.log(modebtn);

// let modebtn=document.querySelector("#mode");
// modebtn.addEventListener("click",()=>{
//     console.log("you are trying to change the mode");
// })

// let modebtn=document.querySelector("#mode");
// let currmode="light";
// modebtn.addEventListener("click",()=>{
//     if (currmode==="light"){
//     currmode="dark";
// }else{
//     currmode="light";
// }
// console.log(currmode);
// })

// let modebtn=document.querySelector("#mode");
// let currmode="light";
// modebtn.addEventListener("click",()=>{
//     if (currmode==="light"){
//         currmode="dark";
//         document.querySelector("body").style.backgroundColor="black";
//     }
//     else{
//         currmode="light";
//         document.querySelector("body").style.backgroundColor="white"
//     }
// console.log(currmode);
// })

// let modebtn=document.querySelector("#mode");
// let body=document.querySelector("body");
// let currmode="light";
// modebtn.addEventListener("click",()=>{
//     if(currmode==="light"){
//         currmode="dark";
//         body.classList.add("dark");
//     }else{
//         currmode="light"
//         body.classList.add("light");
//     }
//     console.log(currmode);
// })

// let modebtn=document.querySelector("#mode");
// let body=document.querySelector("body");
// let currmode="light";
// modebtn.addEventListener("click",()=>{
//     if(currmode==="light"){
//         currmode="dark";
//         body.classList.add("dark");
//         body.classList.remove("light");
//     }else{
//         currmode="light";
//         body.classList.add("light");
//         body.classList.remove("dark");
//     }
//     console.log(currmode);
// })


// let p=document.querySelector("p");
// let body=document.querySelector("body");
// let currmode="light";
// p.onmouseover("click",()=>{
//     if(currmode==="light"){
//         currmode="dark";
//         body.classList.add("dark");
//         body.classList.remove("light");
//     }else{
//         currmode="light";
//         body.classList.add("light");
//         body.classList.remove("dark");
//     }
//     console.log(currmode);
// })


// let modebtn=document.querySelector("#mode");
// modebtn.addEventListener('onmouseover',()=>{
//     console.log("Button was clicked");
// })

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener('mouseover',(event)=>{
//     console.log ("event");
//     console.log("event.type");
// })

// let btn1=document.querySelector("#btn1");
// btn1.addEventListener('mouseover',(event)=>{
//     console.log("Button1 was clicked-Handler1");
// })
// btn1.addEventListener('mouseover',(event)=>{
//     console.log("Button1 was clicked Handler2");
// })
// const Handler3=()=>{
//     console.log("Button1 was clicked-handler3");
// }
// btn1.addEventListener('mouseover',(event));
// btn1.addEventListener('mouseover',(event)=>{
//     console.log("Button was clicked-handler4");
// })
// btn1.removeEventListener('mouseover',(event));
// btn2.addEventListener('mouseover',(event)=>{
//     console.log("you are able to click this button");
// })