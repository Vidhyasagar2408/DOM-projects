flag=0
document.querySelector("button").addEventListener("click",function(){
    if(flag==0){
        document.querySelector("#bulb").style.backgroundColor="yellow"
        flag=1
        console.log("clicked")
    }
    else{
        document.querySelector("#bulb").style.backgroundColor="transparent"
        flag=0
        console.log("again clicked")
    }
})