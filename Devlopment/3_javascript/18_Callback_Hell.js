
// Zomato Apllication:

const orderDetails = {
    orderId : 41894,
    food : ["Pizza" , "Biryani"],
    cost : 999,
    customer_name : "Rohit",
    Customer_Location : "Haldia",
    Restaurant_location : "Durgachuck"
}

function placeorder(orderDetails , Callback){
    console.log(` ${orderDetails.cost} Payment is in process`);

    setTimeout(()=>{
        console.log("payment  is recived and order get placed " );
        orderDetails.status = true;
        Callback(orderDetails);

    },3000);
}

function preparingorder(orderDetails , Callback){
    console.log(`your food ( ${orderDetails.food}) preparation started`);

    setTimeout(()=>{
        console.log("your order is now prepared");
        Callback();
    } , 3000);
}

function pickupOrder(Callback){
    console.log("Delevery boy is on way to pickpup order");
    setTimeout(()=>{
        console.log("I have pickup the order");
       Callback();
    })
}


function deleverOrder(){
    console.log("Your order is on the way ");

    setTimeout(()=>{
        console.log("Order delivered succesfully");
        
    } , 3000)
}
// ----- give incoret output : 

// placeorder();              
// preparingorder();

// placeorder(preparingorder);

placeorder(orderDetails , (orderDetails)=>{
    preparingorder(orderDetails , ()=>{
        pickupOrder(()=>{
            deleverOrder();
        });
    })
})