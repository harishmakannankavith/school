
function add(){
    let gp=document.getElementById("11").value
    let hp=document.getElementById("12").value
    let ip=document.getElementById("13").value
    let jp=document.getElementById("14").value
    let kp=document.getElementById("15").value
    let lp=document.getElementById("16").value
    let mp=document.getElementById("17").value
}
if(gp==""){
    document.getElementById("no").innerHTML="Not successfully"
}
else if(hp==""){
    document.getElementById("no").innerHTML="Not successfully"
}
else if(ip==""){
     document.getElementById("no").innerHTML="Not successfully"
}
else if(jp==""){
    document.getElementById("no").innerHTML="Not successfully"
}
else if(kp==""){
    document.getElementById("no").innerHTML="Not successfully" 
 }
  else if(lp==""){
    document.getElementById("no").innerHTML="Not successfully" 
}
else if(mp==""){
    document.getElementById("no").innerHTML="Not successfully" 
}

else{
    document.getElementById("no").innerHTML="Submitted Successfully";
}
function clearmsg()
{
    document.getElementById("k0").innerHTML=""
}