function finalGrade(grade , numOfProjects){
    if(grade >= 90 || numOfProjects >= 10) return 100;
    else if((grade < 90 && grade >= 75) && numOfProjects >= 5) return 90;
    else if((grade < 75 && grade >= 50) && numOfProjects >= 2) return 75;
    else return 0;
}
console.log(finalGrade(100,12));
console.log(finalGrade(99,0));
console.log(finalGrade(10,15));
console.log(finalGrade(85,5));
console.log(finalGrade(55,3));
console.log(finalGrade(55,0));