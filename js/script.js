var hourTime=document.getElementById('hour')
var minTIME=document.getElementById('minute')
var secTime=document.getElementById('seconds')
setInterval(function(){
var TimeNow=new Date()
hourTime.innerHTML=TimeNow.getHours()
minTIME.innerHTML=TimeNow.getMinutes()
if((TimeNow.getSeconds()) < 10){
    secTime.innerHTML='0'+ TimeNow.getSeconds()
}else{
    secTime.innerHTML=TimeNow.getSeconds()
}


},1000)


