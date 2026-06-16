


const orderPizza = async (tosafot = "only chesse") => {
    //2.1
    console.log("3. getting order for a pizza with:",tosafot);

    //2.2
    const pizza =  await new Promise (resolve =>  setTimeout(()=> resolve(`Pizza with ${tosafot}`),5000) ) 
    //2.3
    console.log("4. packeging");
    
    console.log("5. sending", pizza );  
    return pizza
    
}



//1
console.log("1. getting home");

//2 
 console.log("2. order pizza");
 
//3
orderPizza("corn,onions")
//4
console.log("5. showerrr");


