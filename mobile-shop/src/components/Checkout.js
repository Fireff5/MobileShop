import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  const [activeStep, setActiveStep] = useState(1);
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod] = useState("Cash on Delivery");
  const [loading, setLoading] = useState(false);

  const toggleStep = (step) => {
    setActiveStep(step === activeStep ? null : step);
  };

  // ✅ Place order function with loader
  const placeOrder = async () => {
    if (!product) {
      alert("🚨 No product selected!");
      return;
    }

    setLoading(true);

    const orderData = {
      email,
      mobile,
      address,
      orderSummary: [
        {
          name: product?.name,
          qty: 1,
          price: product?.price,
        },
      ],
      paymentMethod,
    };

    try {
      const res = await fetch("http://localhost:5000/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (res.ok) {
        navigate("/order-success", { state: { order: data, product } });
      } else {
        alert(data.error || "Order failed ❌");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Error placing order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      {/* LEFT SIDE */}
      <div className="checkout-steps">
        {/* Step 1: Login */}
        <div className="checkout-step">
          <div
            className={`step-header ${activeStep === 1 ? "active" : ""}`}
            onClick={() => toggleStep(1)}
          >
            <span className="step-number">1</span> LOGIN OR SIGNUP
          </div>
          {activeStep === 1 && (
            <div className="step-body">
              <input
                type="text"
                placeholder="Enter Email"
                className="input-field1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Enter Mobile Number"
                className="input-field1"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />

              <button
                className="btn-continue"
                onClick={() => {
                  if (!email || !mobile) {
                    alert("🚨 Please fill in both Email and Mobile Number.");
                    return;
                  }
                  setActiveStep(2);
                }}
              >
                CONTINUE
              </button>
              <ul className="advantages">
                <li>🚚 Easily Track Orders, Hassle free Returns</li>
                <li>🔔 Get Relevant Alerts and Recommendations</li>
                <li>⭐ Wishlist, Reviews, Ratings and more</li>
              </ul>
            </div>
          )}
        </div>

        {/* Step 2: Delivery Address */}
        <div className="checkout-step">
          <div
            className={`step-header ${activeStep === 2 ? "active" : ""}`}
            onClick={() => toggleStep(2)}
          >
            <span className="step-number">2</span> DELIVERY ADDRESS
          </div>
          {activeStep === 2 && (
            <div className="step-body">
              <input
                type="text"
                placeholder="Enter Delivery Address"
                className="input-field2"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <button
                className="btn-continue"
                onClick={() => {
                  if (!address) {
                    alert("🚨 Please fill your delivery address!!");
                    return;
                  }
                  setActiveStep(3);
                }}
              >
                CONTINUE
              </button>
            </div>
          )}
        </div>

        {/* Step 3: Order Summary */}
        <div className="checkout-step">
          <div
            className={`step-header ${activeStep === 3 ? "active" : ""}`}
            onClick={() => toggleStep(3)}
          >
            <span className="step-number">3</span> ORDER SUMMARY
          </div>
          {activeStep === 3 && (
            <div className="step-body">
              {product ? (
                <div className="order-summary">
                  <h4>{product.name}</h4>
                  <p>Price: ₹{product.price}</p>
                  <p>Quantity: 1</p>
                  <p>Total: ₹{product.price}</p>
                </div>
              ) : (
                <p>No product selected</p>
              )}
              <button
                className="btn-continue"
                onClick={() => setActiveStep(4)}
              >
                CONTINUE
              </button>
            </div>
          )}
        </div>

        {/* Step 4: Payment Options */}
        <div className="checkout-step">
          <div
            className={`step-header ${activeStep === 4 ? "active" : ""}`}
            onClick={() => toggleStep(4)}
          >
            <span className="step-number">4</span> PAYMENT OPTION
          </div>
          {activeStep === 4 && (
            <div className="step-body">
              <p>Cash On Delivery only accepted.</p>

              <button
                className="btn-continue"
                onClick={placeOrder}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span> Processing...
                  </>
                ) : (
                  "Purchase"
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="checkout-info">
        <p>✔ Safe and Secure Payments</p>
        <p>✔ Easy Returns</p>
        <p>✔ 100% Authentic Products</p>
      </div>
    </div>
  );
};

export default Checkout;
