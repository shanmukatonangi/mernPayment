const express= require("express")
const Razorpay= require("razorpay")
const crypto= require("crypto")
const cors= require("cors")
require("dotenv").config()
const app= express()

app.use(cors())
app.use(express.json())

const razorpay= new Razorpay({
    key_id:"rzp_test_SBiQ3EO0wQ4dH5",
    key_secret:"C65sEhnqocLllOIHxwzP8ohO"
})



app.post("/create-order",async(req,res)=>{
    try {
        const {amount}=req.body;
        const order=await razorpay.orders.create(
            {
                amount:amount *100,
                currency:"INR",
            }
        )
        
        res.json(order)
        
    } catch (error) {
        res.status(500).send("Something went wrong")
        
    }
})


app.post("/verify-payment",async(req,res)=>{
    try {
        const {razorpay_order_id, razorpay_payment_id, razorpay_signature}= req.body;

        const data= razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature= crypto.createHmac("sha256","C65sEhnqocLllOIHxwzP8ohO").update(data).digest("hex");

       if(razorpay_signature=== expectedSignature){
        return res.json({"success":true,"message":"Payment verified successfully"})
       }else{
        return res.json({"success":false,"message":"Invalid signature sent!"})
       }

        
    } catch (error) {
        res.status(500).send("Something went wrong")
        
    }
})

app.get("/",(req,res)=>{
    res.send("Welcome to Razorpay Payment Gateway Integration")
})

app.listen(8888,()=>{
    console.log("Server is running at port 8888")
})