import React from "react";
import StripeCheckout from "react-stripe-checkout";
import { useState, useEffect } from "react";
import axios from "axios";

//apparently, instead of react-stripe checkout, we can use stripejs

const KEY =
  "pk_test_51SnJ37Dtu3v8h8vMyupnKH8fFcrQYUGqbQUwK7YC55bzOJQKEoIsir4KWjoN3TMTgbjGlSxZYT8m3jL5Uaajsw3b00l7zhuUBx";

const Pay = () => {
  const [stripeToken, setStripeToken] = useState(null);
  // Function called after Stripe token is received
  const onToken = (token) => {
    setStripeToken(token);
  };

  useEffect(() => {
    const makeRequest = async () => {
      try {
        const res = await axios.post(
          "http://localhost:9000/api/checkout/payment",
          {
            tokenId: stripeToken.id,
            amount: 2000,
          }
        );
        console.log(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    stripeToken && makeRequest();
  }, [stripeToken]);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >
      {/* <h2>Pay $50 for a Product</h2> */}
      <StripeCheckout
        name="My Product"
        image="https://shoepifystore.com/cdn/shop/files/MarcFisherSuedeBlockHeelPumpinBlack.webp?v=1768307756&width=800"
        billingAddress
        shippingAddress
        description=" Your total is $20"
        amount={5000} // Amount in cents ($50)
        token={onToken}
        stripeKey={KEY} // Replace with your Stripe public key
      >
        <br />

        <button
          style={{
            border: "none",
            width: 120,
            borderRadius: 5,
            padding: "10px 20px",
            backgroundColor: "black",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Pay Now
        </button>
      </StripeCheckout>
    </div>
  );
};

export default Pay;
