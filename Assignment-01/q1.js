var sub1=60;
var sub2=75;
var sub3=80;
var sub4=95;
var sub5=97;
var marks=sub1+sub2+sub3+sub4+sub5;
var percentage=(marks*100)/500;
console.log("Percentage is "+ percentage);
if(percentage>=90){
    console.log("Grade A");
}
else if(percentage>=80&&percentage<90){
    console.log("Grade B");
}
else if(percentage>=70&&percentage<80){
    console.log("Grade C");
}
else if(percentage>=60&&percentage<70){
    console.log("Grade D");
}
else{
    console.log("Fail");
}