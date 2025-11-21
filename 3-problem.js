function quarterOfTheYear(mon){
        if(mon==1 || mon ==2|| mon==3)    console.log("Is part of the first quarter");
        if(mon==4 || mon ==5|| mon==6)    console.log("Is part of the second quarter");
        if(mon==7 || mon ==8|| mon==9)    console.log("Is part of the third quarter");
        if(mon==10 || mon ==11|| mon==12)   console.log("Is part of the last quarter");
}
console.log(quarterOfTheYear(2));
console.log(quarterOfTheYear(6));
console.log(quarterOfTheYear(12));