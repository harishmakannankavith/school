function num(){
    let ap=document.getElementById("1").value
    let bp=document.getElementById("2").value
    let cp=document.getElementById("3").value
    let dp=document.getElementById("3").value
    let ep=document.getElementById("4").value
    let fp=document.getElementById("5").value
if(ap==""){
    document.getElementById("0k").innerHTML="Not successfully"
}
else if(bp==""){
    document.getElementById("ok").innerHTML="Not successfully"
}
else if(cp==""){
     document.getElementById("ok").innerHTML="Not successfully"
}
else if(dp==""){
    document.getElementById("ok").innerHTML="Not successfully"
}
else if(ep==""){
    document.getElementById("ok").innerHTML="Not successfully"   
}
else if(fp=="")
    document.getElementById("ok").innerHTML="Not successfully"
else{
    document.getElementById("ok").innerHTML="Submitted Successfully";
}
}
function clearmsg()
{
    document.getElementById("ok").innerHTML=""
}

