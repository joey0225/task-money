  let dollar=document.getElementById("dollar")
  let pound=document.getElementById("pound")
  let euro=document.getElementById("euro")

 
  pound.onkeyup=function(){
     dollar.value=pound.value/50
     euro.value=pound.value/55
 }
     dollar.onkeyup=function(){
     pound.value=dollar.value*50
     euro.value=dollar.value/1.18
  } 
     euro.onkeyup=function(){
     pound.value=euro.value*55
     dollar.value=euro.value*1.18
  } 


