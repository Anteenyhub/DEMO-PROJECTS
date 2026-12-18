
const userName = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const passwordCheck = document.getElementById("password-check");
const checkBox = document.getElementById("checkbox");

const form = document.getElementById("reg-form");
const passMeter = document.getElementById("comment-password")
const valid = document.getElementById("green-check")
const validPass = document.getElementById("green-check-password")

const nameComment = document.getElementById("name-status-msg")
const emailComment = document.getElementById("email-status-msg")
const passComment = document.getElementById("pass-status-msg")
const confirmComment = document.getElementById("confirm-status-msg")
const termsComment = document.getElementById("terms-status-msg")

const greenCheck1 = document.getElementById("name-valid")
const greenCheck2 = document.getElementById("email-valid")
const greenCheck3 = document.getElementById("pass-valid")
const greenCheck4 = document.getElementById("confirm-valid")
const greenCheck5 = document.getElementById("terms-status-msg")






userName.addEventListener('input', function(){
  
  if(userName.value === "" || userName.value === null){
    nameComment.textContent = 'PENDING'
    greenCheck1.style.display = 'none'
  }
  
  else if(userName.value.length < 3){
    nameComment.textContent = "too short"
    greenCheck1.style.display = 'none'
             document.getElementById("comment-name").textContent = ""
  }

  else{
    nameComment.textContent = 'OK'
    greenCheck1.style.display = 'block'
  }
  
})


email.addEventListener('input', function(){
  
  if(email.value === "" || email.value === null){
    emailComment.textContent = 'PENDING'
    greenCheck2.style.display = 'none'
  }
  
  else if(!email.value.includes('@') || !email.value.includes(".")){
    emailComment.textContent = "MISFORMED"
    greenCheck2.style.display = 'none'
  }

  else{
    emailComment.textContent = 'OK'
    greenCheck2.style.display = 'block'
             document.getElementById("comment-email").textContent = ""
  }

})

password.addEventListener('input', function(){
    if(password.value.length > 0){
        passMeter.style.display = "block"
        document.getElementById("pass-comment").textContent = ""
    }
    else{
        passMeter.style.display = "none"

    }

    if(password.value.length < 4){
        passMeter.textContent = "Weak"
        passMeter.style.color = "red"
    }
    else if(password.value.length < 8){
        passMeter.textContent = "Fair"
        passMeter.style.color = "orange"
    }
     else if(password.value.length < 11){
        passMeter.textContent = "Good"
        passMeter.style.color = "green"
        passComment.textContent = "OK"
        greenCheck3.style.display= "block"
    }
     else{
        passMeter.textContent = "Strong"
        passMeter.style.color = "limegreen"
        passComment.textContent = "OK"
        greenCheck3.style.display= "block"
       
    }
})

passwordCheck.addEventListener('input', function(){
  if(password.value !== passwordCheck.value){
    confirmComment.textContent = "MISMATCH"
  }
  else{
    confirmComment.textContent = "OK"
    greenCheck4.style.display = "block"
  }
})

checkBox.addEventListener("input", function(){
  if(!checkBox.checked){
    termsComment.textContent = "REQUIRED"
    }

  else{
  termsComment.textContent = "OK"
  document.getElementById("comment-checkbox").textContent = ""
  }
 
})




form.addEventListener("submit", function (event){
  let messages = [];
  let isValid = true;
  const subBtn = document.getElementById("submit")
  
  event.preventDefault();

  if (userName.value === "" || userName.value === null) {
    messages[0] = "⨻ username field is required";
    isValid = false;
    document.getElementById("comment-name").textContent = messages[0];
    document.getElementById("comment-name").style.color = "red"
  } 
  else if (userName.value.length < 3) {
    messages[0] = "⨻ use atleast 3 characters";
    isValid = false;
    document.getElementById("comment-name").textContent = messages[0];
     document.getElementById("comment-name").style.color = "red"
  } 
  else if (userName.value.length >= 20) {
    messages[0] = "⨻ cant be longer than 20 characters";
    isValid = false;
    document.getElementById("comment-name").textContent = messages[0];
     document.getElementById("comment-name").style.color = "red"
  } 
  else {
    document.getElementById("comment-name").textContent = "";
  }


  if (email.value === "" || email.value === null) {
    messages[1] = "⨻ email is required";
    document.getElementById("comment-email").textContent = messages[1];
    document.getElementById("comment-email").style.color = "red"
    isValid = false;
  } 
  else if (!email.value.includes("@")) {
    messages[1] = "⨻ enter a valid email, like you@example.com";
    document.getElementById("comment-email").textContent = messages[1];
     document.getElementById("comment-email").style.color = "red"
    isValid = false;
  } 
  else {
    document.getElementById("comment-email").textContent = "";
    emailValid = true
  }


  if (password.value === "" || password.value === null) {
    isValid = false;
    messages[2] = "enter a password"
     document.getElementById("pass-comment").style.color = "red"
    document.getElementById("pass-comment").textContent = messages[2];
  } 
  else if (password.value.length < 8) {
    isValid = false;
    document.getElementById("comment-password").textContent = messages[2];
  } 
  else{
    document.getElementById("comment-password").textContent = ''
  }

  if (passwordCheck.value !== password.value) {
    messages[3] = "⨻ passwords dont match";
     document.getElementById("comment-password-check").style.color = "red"
    document.getElementById("comment-password-check").textContent = messages[3];
    isValid = false;
  } else {
    document.getElementById("comment-password-check").textContent = "";
  }

  if (!checkBox.checked) {
    messages[4] = "⨻ Accept the terms to continue";
     document.getElementById("comment-checkbox").style.color = "red"
    document.getElementById("comment-checkbox").textContent = messages[4];
    isValid = false;
  }else{
    document.getElementById("comment-checkbox").textContent = ''
  }

   if (!isValid) {
    return
  }
  else{
      subBtn.textContent = "Transmitting"
      subBtn.disabled = true
      subBtn.style.opacity = 0.5
    
      setTimeout(function(){
      form.innerHTML = 
      `<h1> <span class="light-green">//</span> HANDSHAKE COMPLETE</h1>
        <p id="text-box2"> Operator ${userName.value} provisioned. 
       Your account is ready. </p>
      <button> <a href="/">CONTINUE TO LOG IN </a> </button>
      `
      
    }, 3000) 
  }
    
})

const toggleBtn = document.getElementById('eye-icon1')

toggleBtn.addEventListener('click', function(){
    if(password.type === 'password'){
        password.type = 'text'
        toggleBtn.src = "assets/images/icon-eye-off.svg"
    }
    else{
        password.type = 'password'
        toggleBtn.src = "assets/images/icon-eye.svg"
    }
})

const toggleBtn2 = document.getElementById('eye-icon2')

toggleBtn2.addEventListener('click', function(){
    if(passwordCheck.type === 'password'){
        passwordCheck.type = 'text'
        toggleBtn2.src = "assets/images/icon-eye-off.svg"
    }
    else{
        passwordCheck.type = 'password'
        toggleBtn2.src = "assets/images/icon-eye.svg"
    }
})





