export const creditCard = async () => {
    console.log("creditCard :Processing credit card payment...");
  
   const confNum = await new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("creditCard :Payment processed successfully.");

            const num = Math.floor(Math.random() * 1000000);
            resolve(num);
        }, 2000);
    });
    return confNum;
}


const sendOrderToWearhouse = async (confNum) => {
    console.log("sendOrderToWearhouse :Order has been sent to the warehouse with confirmation number:", confNum);
}


const conformationNumber = await creditCard();
sendOrderToWearhouse(conformationNumber);
    