const inputNumber = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const output = document.getElementById("output");

const convertTable = [
    { number: 1, numeral: "I" },
    { number: 4, numeral: "IV" },
    { number: 5, numeral: "V" },
    { number: 9, numeral: "IX" },
    { number: 10, numeral: "X" },
    { number: 40, numeral: "XL" },
    { number: 50, numeral: "L" },
    { number: 90, numeral: "XC" },
    { number: 100, numeral: "C" },
    { number: 400, numeral: "CD" },
    { number: 500, numeral: "D" },
    { number: 900, numeral: "CM" },
    { number: 1000, numeral: "M" }
]

function convert(num) {
  let result = "";
  for (let i = convertTable.length - 1; i >= 0; i--) {
    while (num >= convertTable[i].number) {
      result += convertTable[i].numeral;
      num -= convertTable[i].number;
    }
  }
  return result;
}

convertBtn.addEventListener("click", () => {
    output.classList.toggle("hidden");
    if(!Number.isInteger(Number(inputNumber.value)) || inputNumber.value === ""){
        output.textContent = "Please enter a valid number."
    } else if(inputNumber.value < 1){
        output.textContent = "Please enter a number greater than or equal to 1."
    } else if(inputNumber.value > 3999){
        output.textContent = "Please enter a number less than or equal to 3999."
    } else {
        output.textContent = convert(inputNumber.value)
    }
});
