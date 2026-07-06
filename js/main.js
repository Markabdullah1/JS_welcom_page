// start validate function 

function Validate(){

var user = document.getElementById("user").value;  

var email = document.getElementById("email").value;

var password = document.getElementById("password").value;

var confirmPassword = document.getElementById("confirm_password").value;

var errorMessage = document.getElementById("errorMessage");


errorMessage.setAttribute("class", "alert alert-danger text-center p-3");


if(user=="" && email=="" && password=="" && confirmPassword==""){
    errorMessage.innerHTML = "Please Fill All Fields";
    return false;
}else if(user.length <5 || user.length >15){
    errorMessage.innerHTML = "Enter User Name Between 5 to 15 Character";
    return false;
}else if(email.indexOf("@",3)==-1 ||email.indexOf(".com")==-1){
    errorMessage.innerHTML = "Please Enter Valid Email";
    return false;
}else if (password.length<8){
    errorMessage.innerHTML = "Please Insert at least 8 characters in password";
    return false;
}else if(password != confirmPassword){
    errorMessage.innerHTML = "Please Match the Password";
    return false;
}
else{
   
    return true;
}


}




// end validate function 






