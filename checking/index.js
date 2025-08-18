const myCheckBox = document.getElementById("myCheckBox")
const VisaBtn = document.getElementById("VisaBtn")
const masterCardBtn = document.getElementById("masterCardBtn")
const payPalBtn = document.getElementById("payPalBtn")
const SubmitBtn = document.getElementById("SubmitBtn")
const SubscribeResult = document.getElementById("SubscribeResult")
const paymentResult = document.getElementById("paymentResult")



SubmitBtn.onclick = function(){
    if(myCheckBox.checked){
        SubscribeResult.textContent = "You are subscribed"
    }
    else{
        SubscribeResult.textContent = "You are NOT subscribed"
    }

    if(VisaBtn.checked){
        paymentResult.textContent = "You are paying with Visa"
    }
    else if(masterCardBtn.checked){
        paymentResult.textContent = "You are paying with MasterCard"
    }
    else if(payPalBtn.checked){
        paymentResult.textContent = "You are paying with PayPal"
    }
    else{
        paymentResult.textContent = "Please Choose a payment method"
    }
}
