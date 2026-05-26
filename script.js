const numberInput = document.getElementById("number");
const holderInput = document.getElementById("holder");
const expiryInput = document.getElementById("expiry");
const cvvInput = document.getElementById("cvv");

const cardNumber = document.getElementById("cardNumber");
const cardHolder = document.getElementById("cardHolder");
const cardExpiry = document.getElementById("cardExpiry");
const cardCvv = document.getElementById("cardCvv");
const card = document.getElementById("card");


numberInput.addEventListener("input",()=>{
    cardNumber.innerText = numberInput.value || "";
});

holderInput.addEventListener("input",()=>{
    cardHolder.innerText = holderInput.value || "";
});

expiryInput.addEventListener("input",()=>{
    cardExpiry.innerText = expiryInput.value || "";
});


cvvInput.addEventListener("focus",()=>{
    card.classList.add("flip");
});

cvvInput.addEventListener("blur",()=>{
    card.classList.remove("flip");
});

cvvInput.addEventListener("input",()=>{
    cardCvv.innerText = cvvInput.value || "";
});


document.getElementById("paymentForm").addEventListener("submit",(e)=>{
    e.preventDefault();
    alert("Successfully");
});