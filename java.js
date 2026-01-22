//adding atask when aclick btn
//check if there is no value send an alaert msg 
//if there is a value create list item and add that list item to ul 

const inputtask=document.getElementById("input-task");
const tasklist=document.getElementById("task-list");
const btn=document.querySelector(".btn");

//add new task to the list 
function addtask()
{
    let taskvalue =inputtask.value
    if(!taskvalue){
        alert ("add ur task first!!")
    }
    else{
         let li=document.createElement("li")
         let span=document.createElement("span")
        li.innerHTML=taskvalue
        tasklist.appendChild(li);
        span.innerHTML="&times;";
        li.appendChild(span);  

    }
    inputtask.value="";
}

btn.addEventListener("click",addtask);
tasklist.addEventListener("click",function(e)
{
    if(e.target.tagName==="LI")
    {
        e.target.classList.toggle("checked");

    }
    else if (e.target.tagName==="SPAN"){
        e.target.parentElement.remove()
    }

});