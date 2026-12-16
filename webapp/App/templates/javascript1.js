function add(){
    let gp=document.getElementById("6").value
    let hp=document.getElementById("7").value
    let ip=document.getElementById("8").value
    let jp=document.getElementById("9").value
    let kp=document.getElementById("10").value
}
if(gp==""){
    document.getElementById("k0").innerHTML="Not successfully"
}
else if(hp==""){
    document.getElementById("k0").innerHTML="Not successfully"
}
else if(ip==""){
     document.getElementById("k0").innerHTML="Not successfully"
}
else if(jp==""){
    document.getElementById("k0").innerHTML="Not successfully"
}
else if(kp==""){
    document.getElementById("k0").innerHTML="Not successfully" 
}
else{
    document.getElementById("k0").innerHTML="Submitted Successfully";
}
function clearmsg()
{
    document.getElementById("k0").innerHTML=""
}