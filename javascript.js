//information about 
let name=prompt("Enter your Name") ;
let presentyear=2025;
let birth=prompt("Enter your birthyear");
let city=prompt("Enter your city");

//Eligiblity
let age=presentyear-birth;
if (age>=18)
{
    eligible=alert("you are"+age+"years old.Then,you are eligible");
}
else{
    eligible=alert("you are"+age+"years old.Then,you are not eligible");
}

//Greetings
const now=new Date();
const currentHour=now.getHours();
if(currentHour>"1" && currentHour<"12")
{
    alert("Good Morning");
}
else{
    alert("Good Evening");
}

//Mathematical operations
let a=10;
let b=5;
alert("Addition: "+(a+b));
alert("subtraction: "+(a-b));
alert("Multipication: "+(a*b));
alert("Divison: "+(a/b));

//Motivational Quotes
function showquote()
{
    let quote="Never Ever give Up!";
       alert(quote);
       alert("Never let yesterday use up too much of today.");
}
showquote();

//Json format
let student={name:"Sam",age:21};
function showJSON(){
    try{
        if(Object.keys(student).length===0)throw"profile not saved yet";
        alert(JSON.stringify(student));
       }catch(err){
        alert("Error: "+err);
       }
}
showJSON();