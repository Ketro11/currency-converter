const amountInput =
document.querySelector('#amount');

const fromCurrency =
document.querySelector('#fromCurrency');

const toCurrency =
document.querySelector('#toCurrency');

const convertBtn =
document.querySelector('#convertBtn');

const result =
document.querySelector('#result');



const exchangeRates = {

   USD: {
      INR: 83,
      EUR: 0.92,
      USD: 1
   },

   INR: {
      USD: 0.012,
      EUR: 0.011,
      INR: 1
   },

   EUR: {
      USD: 1.08,
      INR: 90,
      EUR: 1
   }

};



convertBtn.addEventListener(
   'click',
   convertCurrency
);



function convertCurrency(){

   try{

      const amount =
      Number(amountInput.value);

      if(amount <= 0){

         throw new Error(
            'Please enter valid amount'
         );

      }


      const from =
      fromCurrency.value;

      const to =
      toCurrency.value;


      const rate =
      exchangeRates[from][to];


      const convertedAmount =
      (amount * rate).toFixed(2);


      result.textContent =
      `${amount} ${from} = ${convertedAmount} ${to}`;

   }

   catch(error){

      result.textContent =
      error.message;

   }

}