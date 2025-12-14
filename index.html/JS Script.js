//dynamic greetings
const greetings=document.getElementById("greetings");
if(greeting) {
    const hour =new Date().getHours();
    let text = "Hello";
    
    if(hour < 12) text = "Good Morning";
    else if(hour < 18) text = "Good Aternoon";
    else text = "Good Evening";

    greeting.textContent = text;
}
//Today's date
const date = document.getElementById("date");
if (date) {
    date.textContent ="Today is: "+ new
    Date().toDateString();
}
//Add to cart
let cart =0;
const cartCount =document .getElementById("cartCount");
const buttons =document .querySelectorAll(".addToCart");

buttons.forEach(btn => {
    btn.oneclick = () =>{
        cart++;
        cartCount.textContent= cart;
    };
});
//Form validation
const form =document.getElementById("contactForm");
if(form){
    form.onsubmit =(e) => {
        const email =
    document.getElementById("email").value;
            if(!email.includes("@")) {
                alert("Email must contain '@'");
                e.preventDefault();
            } else {
                alert("Form submitted successfully!");
            }
    };
}
document.querySelectorAll(".addToCart").forEach(btn => {
    btn.addEventListener("click", ()=> {
        btn.innerText ="Selected";
        btn.computedStyleMap.backgroundColor ="green";;
    });
});