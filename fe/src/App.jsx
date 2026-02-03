import React from 'react'
import axios from 'axios'

const App = () => {

  const Paynow = async () => {
  const {data}=await axios.post("http://localhost:8888/create-order",{amount:500})
  console.log(data);

  const options={
    key:"rzp_test_SBiQ3EO0wQ4dH5",
    amount:data.amount,
    currency:"INR",
    order_id:data.id,
    hanlder: async(response)=>{
      const verify= axios.post("http://localhost:8888/verify-payment",response)

      if(verify.data.success){
        alert("Payment Successful")
      }else{
        alert("Payment Failed")
    }
  }


  }
  const rzp=  new window.Razorpay(options);
  rzp.open();


  }
  return (
    <div>


      <button onClick={Paynow}>Pay 500</button>
      
    </div>
  )
}

export default App
