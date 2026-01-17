const form=document.querySelector('#form');
const username=document.querySelector('#username');
const email=document.querySelector('#email');
const password=document.querySelector('#password');
const confirmPassword=document.querySelector('#confirm-password');

form.addEventListener('submit',(e)=>{
   
   if(! ValidateInputs()){
        e.preventDefault();
   }
});

function ValidateInputs(){
    const usernameValue=username.value.trim();
    const emailValue=email.value.trim();
    const passwordValue=password.value.trim();
    const confirmPasswordValue=confirmPassword.value.trim();
    let success=true;

    if(usernameValue===''){
        success=false;
        setError(username,'Username is required');
    }
    else{
        setSuccess(username);
    }

    if(emailValue===''){
        success=false;
        setError(email,'Email is required');
    }
    else if(!validEmail(emailValue)){
        success=false;
        setError(email,'Please enter a valid email');
    }
    else{
        setSuccess(email);
    }

    if(passwordValue===''){
        success=false;
        setError(password,'Password is required');
    }
    else if(passwordValue.length<8){
        success=false;
        setError(password,'Password must be at least 8 characters');
    }
    else{
        setSuccess(password);
    }

    if(confirmPasswordValue===''){
        success=false;
        setError(confirmPassword,'Please confirm your password');
    }
    else if(passwordValue!==confirmPasswordValue){
        success=false;
        setError(confirmPassword,'Passwords do not match');
    }
    else{
        setSuccess(confirmPassword);
    }
     return success;
}
function setError(element,message){
    const inputGroup=element.parentElement;
    const errorDisplay=inputGroup.querySelector('.error');
    errorDisplay.innerText=message;
    inputGroup.classList.add('error');
    inputGroup.classList.remove('success');
}

function setSuccess(element){
    const inputGroup=element.parentElement;
    const errorDisplay=inputGroup.querySelector('.error');
    errorDisplay.innerText='';
    inputGroup.classList.remove('error');
    inputGroup.classList.add('success');
}

const validEmail=(email)=>{
    return String(email).toLowerCase().match(
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
    
}