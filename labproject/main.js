console.log(" js file connected");



document.getElementById("love-icon-1").addEventListener("click",function(){
    console.log("love clicked");
    const love_count = parseInt(document.getElementById("love-count").innerText);
    //console.log(love_count)
    const updated_love_count = love_count + 1;
    //console.log(updated_love_count)
    document.getElementById("love-count").innerText = updated_love_count ;
})

document.getElementById("love-icon-2").addEventListener("click",function(){
    console.log("love clicked");
    const love_count = parseInt(document.getElementById("love-count").innerText);
    //console.log(love_count)
    const updated_love_count = love_count + 1;
    //console.log(updated_love_count)
    document.getElementById("love-count").innerText = updated_love_count ;
})

document.getElementById("love-icon-3").addEventListener("click",function(){
    console.log("love clicked");
    const love_count = parseInt(document.getElementById("love-count").innerText);
    //console.log(love_count)
    const updated_love_count = love_count + 1;
    //console.log(updated_love_count)
    document.getElementById("love-count").innerText = updated_love_count ;
})



document.getElementById("call-button-1").addEventListener("click",function(){
    
    alert("Calling ...");
})

document.getElementById("call-button-2").addEventListener("click",function(){
    
    alert("Calling ...");
})

document.getElementById("call-button-3").addEventListener("click",function(){
    
    alert("Calling ...");
})
