function main() 
{
    let num1=parseInt(document.getElementById("num1").value);
    let num2=parseInt(document.getElementById("num2").value);
    let check=0;
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    if(num1>0 && num2>0)
    {
        check = checkRemainder(num1,num2)
        if(check===0)
        {
            document.getElementById("result").innerHTML="יש שארית";
        }
        else
        {
            document.getElementById("result").innerHTML=check.toString();
        }
    }
    
}

function checkRemainder(num1,num2)
{
    let big = Math.max(num1, num2);
    let small = Math.min(num1, num2);
    if(big%small===0)
    {
        return big/small;
    }
    else
    {
        return 0;
    }
}


