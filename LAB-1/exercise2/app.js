function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${ok ? "✔" : "✘"} ${label}`, ok ? "" : { actual, expected });
}
function letter(grade) {
    if(grade>=16)
    {
        return "A";
    }
    else if(grade>=14)
    {
     return "B";
    }
    else if(grade>=12)
    {
        return "C";
    }
    else if(grade>=10)
    {
        return "D";
    }
    else 
    {
        return "F";
    }
}
check("letter A",    letter(17), "A");
check("letter B",    letter(14), "B");
check("letter C",    letter(12), "C");
check("letter D",    letter(10), "D");
check("letter F",    letter(9.5), "F");
function status(grade) {
  return grade>=10? "Pass":"Fail"
}
check("status",      [status(10), status(9)], ["Pass", "Fail"]);

function sum(numbers) {
    let sum=0;
    for(let number of numbers)
    {
        sum+=number;  
    }
    return sum;
    
}
check("sum",   sum([4, 6, 10]), 20);

function countPassed(grades) {
    let countPassed=0;
    for(let grade of grades)
    {
        if(grade>=10)
            countPassed++;
    }
    return countPassed;
        

}
check("countPassed", countPassed([8, 12, 10, 15, 3]), 3);

function countdown(n) {
    let result=[]
    for(let i=0;i<=3;i--)
    {
        result.push(i);
    }
    return result;
}
check("countdown",   countdown(3), [3, 2, 1]);
