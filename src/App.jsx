function App() {
  return (
    <div
      style={{
        backgroundColor: "#f3f3f3",
        minHeight: "100vh",
        paddingBottom: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >

      {/* Navbar */}

      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderBottom: "1px solid #e5e5e5",
        }}
      >

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >

          <input
            type="text"
            placeholder="Find influencers to collaborate with"
            style={{
              flex: 1,
              minWidth: "250px",
              maxWidth: "500px",
              height: "50px",
              padding: "0 18px",
              border: "1px solid #dcdcdc",
              borderRadius: "10px",
              fontSize: "15px",
              outline: "none",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              flexWrap: "wrap",
            }}
          >

            <button style={upgradeButton}>
              Upgrade
            </button>

            <button style={campaignButton}>
              + Create Campaign
            </button>

            <div style={profileCircle}></div>

          </div>

        </div>

      </div>

      {/* Main Layout */}

      <div
        style={{
          display: "flex",
          gap: "30px",
          padding: "30px",
          flexWrap: "wrap",
        }}
      >

        {/* Left Section */}

        <div
          style={{
            backgroundColor: "white",
            flex: "2",
            minWidth: "320px",
            borderRadius: "14px",
            padding: "40px",
          }}
        >

          <p
            style={{
              color: "#7d7d7d",
              marginBottom: "28px",
              fontSize: "14px",
            }}
          >
            ← Back to plans
          </p>

          <h1
            style={{
              fontSize: "clamp(38px, 6vw, 64px)",
              lineHeight: "1.1",
              marginBottom: "22px",
              color: "#111827",
              fontWeight: "700",
            }}
          >
            Review your details
          </h1>

          <h2
            style={{
              fontSize: "28px",
              marginBottom: "35px",
              color: "#111827",
              fontWeight: "700",
            }}
          >
            Billing Information
          </h2>

          {/* Form */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
            }}
          >

            <input placeholder="Company Name" style={inputStyle} />
            <input placeholder="Email" style={inputStyle} />

            <input placeholder="GST Number" style={inputStyle} />
            <input placeholder="PAN Number" style={inputStyle} />

            <input placeholder="Premise/House no." style={inputStyle} />
            <input placeholder="Street" style={inputStyle} />

            <input placeholder="Select state" style={inputStyle} />
            <input placeholder="Select city" style={inputStyle} />

            <input placeholder="Country" style={inputStyle} />
            <input placeholder="Pincode" style={inputStyle} />

          </div>

          {/* Buttons */}

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "18px",
              marginTop: "45px",
              flexWrap: "wrap",
            }}
          >

            <button style={cancelButton}>
              Cancel
            </button>

            <button style={saveButton}>
              Save Details
            </button>

          </div>

        </div>

        {/* Right Section */}

        <div
          style={{
            backgroundColor: "white",
            flex: "1",
            minWidth: "700px",
            borderRadius: "14px",
            padding: "32px",
          }}
        >

          <h2
            style={{
              fontSize: "32px",
              marginBottom: "28px",
              color: "#111827",
              fontWeight: "700",
            }}
          >
            Order Summary
          </h2>

          {/* Plan Card */}

          <div style={cardStyle}>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "20px",
              }}
            >

              <div>
                <h1
                  style={{
                    fontSize: "54px",
                    color: "#111827",
                    fontWeight: "700",
                  }}
                >
                  ₹4,999
                </h1>

                <p
                  style={{
                    color: "#7d7d7d",
                    marginTop: "4px",
                  }}
                >
                  /month
                </p>
              </div>

              <div>
                <p
                  style={{
                    color: "#2f6fed",
                    fontSize: "13px",
                    fontWeight: "700",
                    marginBottom: "8px",
                  }}
                >
                  SELECTED PLAN
                </p>

                <h3
                  style={{
                    fontSize: "28px",
                    fontWeight: "700",
                  }}
                >
                  Startup
                </h3>
              </div>

            </div>

            <p
              style={{
                color: "#7d7d7d",
                marginTop: "20px",
              }}
            >
              Includes 5,000 credits/mo.
            </p>

          </div>

          <button style={outlineButton}>
            Upgrade to Growth Plan
          </button>

          {/* Wallet */}

          <div style={cardStyle}>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "15px",
              }}
            >

              <div>
                <h3
                  style={{
                    marginBottom: "6px",
                  }}
                >
                  Wallet Balance
                </h3>

                <p
                  style={{
                    color: "#7d7d7d",
                  }}
                >
                  ₹500.00 available
                </p>
              </div>

              <button style={smallButton}>
                Apply
              </button>

            </div>

          </div>

          {/* Coupon */}

          <div style={cardStyle}>

            <h3
              style={{
                marginBottom: "20px",
                fontSize: "18px",
              }}
            >
              Apply Coupon
            </h3>

            <div
              style={{
                display: "flex",
                gap: "12px",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}
            >

              <input
                placeholder="Enter coupon code"
                style={{
                  flex: 1,
                  minWidth: "200px",
                  height: "50px",
                  padding: "0 16px",
                  borderRadius: "10px",
                  border: "1px solid #dcdcdc",
                  outline: "none",
                  fontSize: "14px",
                }}
              />

              <button style={smallButton}>
                Apply
              </button>

            </div>

            <div style={selectedCoupon}>
              <h4 style={{ marginBottom: "8px" }}>
                WELCOME20
              </h4>

              <p style={couponText}>
                20% off on your first month
              </p>
            </div>

            <div style={normalCoupon}>
              <h4 style={{ marginBottom: "8px" }}>
                ANNUAL50
              </h4>

              <p style={couponText}>
                50% off on annual plans
              </p>
            </div>

          </div>

          {/* Totals */}

          <div
            style={{
              marginTop: "30px",
            }}
          >

            <div style={priceRow}>
              <p>Subtotal</p>
              <p>₹14,999.00</p>
            </div>

            <div style={priceRow}>
              <p>Tax (18% GST)</p>
              <p>₹1,079.64</p>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "28px",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >

              <h2
                style={{
                  fontSize: "28px",
                }}
              >
                Total due today
              </h2>

              <h1
                style={{
                  color: "#2f6fed",
                  fontSize: "42px",
                  fontWeight: "700",
                }}
              >
                16,078.64
              </h1>

            </div>

            <button style={paymentButton}>
              Proceed to Payment
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

/* Styles */

const inputStyle = {
  height: "56px",
  padding: "0 18px",
  borderRadius: "10px",
  border: "1px solid #dcdcdc",
  fontSize: "15px",
  outline: "none",
}

const upgradeButton = {
  backgroundColor: "#f2b544",
  color: "white",
  border: "none",
  padding: "12px 22px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
}

const campaignButton = {
  backgroundColor: "#2f6fed",
  color: "white",
  border: "none",
  padding: "12px 22px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
}

const profileCircle = {
  width: "42px",
  height: "42px",
  backgroundColor: "#d9d9d9",
  borderRadius: "50%",
}

const cancelButton = {
  padding: "15px 34px",
  borderRadius: "10px",
  border: "1px solid #dcdcdc",
  backgroundColor: "white",
  cursor: "pointer",
  fontWeight: "600",
}

const saveButton = {
  padding: "15px 34px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#2f6fed",
  color: "white",
  cursor: "pointer",
  fontWeight: "600",
}

const cardStyle = {
  border: "1px solid #e5e5e5",
  borderRadius: "14px",
  padding: "22px",
  marginBottom: "20px",
}

const outlineButton = {
  width: "100%",
  height: "56px",
  borderRadius: "40px",
  border: "1px solid #2f6fed",
  backgroundColor: "white",
  color: "#2f6fed",
  fontWeight: "700",
  marginBottom: "25px",
  cursor: "pointer",
}

const smallButton = {
  padding: "12px 20px",
  borderRadius: "10px",
  border: "1px solid #dcdcdc",
  backgroundColor: "white",
  cursor: "pointer",
  fontWeight: "600",
}

const selectedCoupon = {
  border: "1px solid #2f6fed",
  borderRadius: "12px",
  padding: "18px",
  marginBottom: "14px",
}

const normalCoupon = {
  border: "1px solid #dcdcdc",
  borderRadius: "12px",
  padding: "18px",
}

const couponText = {
  color: "#7d7d7d",
  fontSize: "14px",
}

const priceRow = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "18px",
}

const paymentButton = {
  width: "100%",
  height: "60px",
  borderRadius: "12px",
  border: "none",
  backgroundColor: "#2f6fed",
  color: "white",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
}

export default App