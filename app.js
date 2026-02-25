// const BASE_URL =
//   "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button")
let fromCurr = document.querySelector(".form select")
let toCurr = document.querySelector(".to select")
const msg = document.querySelector(".msg")
// let i =0;
for (let select of dropdowns)
     {
    for(currCode in countryList)
        {
        let newOption =document.createElement("option")
        newOption.innerText = currCode;
        newOption.value=currCode
        select.append(newOption)
        if(select.name === "from" && currCode ==="USD")
            {
            newOption.selected ="selected"
        }
        else if(select.name === "to" && currCode ==="INR")
            {
            newOption.selected ="selected"
        }
    
            // select.append(newOption)
        }
        select.addEventListener("change",(evt) =>{
            updateFlag(evt.target)
        })
    }
    
const updateFlag = (element) => {
let currCode = element.value
  let countrycode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`
 let img= element.parentElement.querySelector("img")
 img.src = newSrc;
};

    btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtval = amount.value;

    if (amtval === "" || amtval < 1) {
        amount.value = "1";
        amtval = 1;
    }

    let from = fromCurr.value;
    let to = toCurr.value;

    const URL = `https://open.er-api.com/v6/latest/${from}`;

    try {
        let response = await fetch(URL);
        let data = await response.json();

        let rate = data.rates[to];

        let finalAmount = amtval * rate;

        msg.innerText = `${amtval} ${from} = ${finalAmount} ${to}`;

    } catch (error) {
        console.log(error);
        msg.innerText = "API failed!";
    }
});
    

