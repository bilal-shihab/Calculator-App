// تأكد إنو هيدا السطر فوق خالص بالملف
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
   
    const value = button.textContent.trim();

    if (value === "AC") {
      display.value = "";
    } else if (value === "⌫") {
      display.value = display.value.slice(0, -1);
    } else if (value === "=") {
      try {
    
        let expression = display.value.replaceAll("×", "*").replaceAll("÷", "/");
        display.value = eval(expression);
      } catch {
        display.value = "Error";
      }
    } else {
     
      display.value += value;
    }
  });
});