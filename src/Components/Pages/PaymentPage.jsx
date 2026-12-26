import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

const PaymentPage = () => {
  const location = useLocation();
  console.log(location?.state);
  const [bookingDetail, setBookingDetail] = useState({});

  const flightData = location?.state?.flightData;
  const rate = location?.state?.rate;
  const passengerDetails = location?.state?.passengerDetails;
  const bookingId = location?.state?.bookingId;

  const fetchBookingDetail = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/bookings/get-booking/${bookingId}`,
        { withCredentials: true },
      );
      console.log(response.data);
      setBookingDetail(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createOrder = async () => {
    try {
      const response = await axios.post(
        `http://localhost:8080/payment/create-order/${bookingId}`,
        {},
        { withCredentials: true },
      );
      console.log(response.data);

      const orderData = response.data;

      const options = {
        key: orderData.razorpayKeyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "SKYWAY",
        description: "Flight Booking Payment",
        order_id: orderData.razorpayOrderId,

        handler: async function (paymentResponse) {
          console.log("1. Handler Started");
          console.log("2. Payment Response:", paymentResponse);
          try {
            console.log("3.Api calling started");

            const verifyResponse = await axios.post(
              "http://localhost:8080/payment/verify-payment",
              {
                bookingId,
                razorpayOrderId: paymentResponse.razorpay_order_id,
                razorpayPaymentId: paymentResponse.razorpay_payment_id,
                razorpaySignature: paymentResponse.razorpay_signature,
              },
              {
                withCredentials: true,
              },
            );

            console.log("Verification:", verifyResponse.data);
            toast.success("Payment Successful!!!");

            try {
              const duffelResponse = await axios.post(
                `http://localhost:8080/bookings/confirm-flight-booking/${bookingId}`,
                {},
                { withCredentials: true },
              );
              console.log(duffelResponse.data);
              toast.success(
                "Booking of your Flight is Confirmed,We wish you a happy journey!!!",
              );
            } catch (error) {
              toast.error(
                "Payment successful, but flight booking confirmation failed. Please contact support.",
              );
            }
            await fetchBookingDetail();
          } catch (error) {
            console.log("Verification failed:", error);
            toast.error("Payment verification failed");
          }
        },

        theme: {
          color: "#072a74",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    fetchBookingDetail();
  }, []);

  return (
    <div className="min-vh-100 bg-body-tertiary">
      {/* Navbar */}
      <nav className="navbar bg-white border-bottom py-3">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4 text-primary" href="#">
            ✈ SKYWAY
          </a>

          <div className="d-flex align-items-center gap-2 text-body-secondary small">
            <span className="text-success">●</span>
            Secure Checkout
            <span>🔒</span>
          </div>
        </div>
      </nav>

      <main className="container py-5">
        {/* Heading */}
        <div className="mb-5">
          <div className="text-primary fw-semibold small mb-2">
            BOOKING · FINAL STEP
          </div>

          <h1 className="fw-bold display-6 mb-2">Complete your payment</h1>

          <p className="text-body-secondary mb-0">
            Your journey is almost ready. Review your booking and proceed with
            secure payment.
          </p>
        </div>

        <div className="row g-4">
          {/* Left Section */}
          <div className="col-12 lg:col-8">
            {/* Flight Card */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <div className="text-body-secondary small mb-1">
                      YOUR JOURNEY
                    </div>
                    <h5 className="fw-bold mb-0">Flight itinerary</h5>
                  </div>

                  <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                    ✓ Details verified
                  </span>
                </div>

                <div className="row align-items-center">
                  <div className="col-5">
                    <div className="text-body-secondary small">FROM</div>
                    <h2 className="fw-bold mb-0">
                      {" "}
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.origin
                          ?.iata_city_code
                      }
                    </h2>
                    <div className="fw-semibold">
                      {" "}
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.origin
                          ?.city_name
                      }
                    </div>
                    <div className="text-body-secondary small mt-2">
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.departing_at.split(
                          "T",
                        )[0]
                      }
                    </div>
                    <h5 className="fw-bold mt-1">
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.departing_at.split(
                          "T",
                        )[1]
                      }
                    </h5>
                  </div>

                  <div className="col-2 text-center">
                    <div className="small text-body-secondary">3h 09m</div>
                    <div className="d-flex align-items-center my-2">
                      <div className="border-top flex-grow-1"></div>
                      <span className="text-primary mx-1 fs-5">✈</span>
                      <div className="border-top flex-grow-1"></div>
                    </div>
                    <small className="text-success fw-semibold">
                      {" "}
                      {flightData?.slices?.[0]?.segments?.[0]?.stops.length ===
                      0
                        ? "Non-Stop"
                        : "Via"}
                    </small>
                  </div>

                  <div className="col-5 text-end">
                    <div className="text-body-secondary small">TO</div>
                    <h2 className="fw-bold mb-0">
                      {" "}
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.destination
                          ?.iata_city_code
                      }
                    </h2>
                    <div className="fw-semibold">
                      {" "}
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.destination
                          ?.city_name
                      }
                    </div>
                    <div className="text-body-secondary small mt-2">
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.arriving_at.split(
                          "T",
                        )[0]
                      }
                    </div>
                    <h5 className="fw-bold mt-1">
                      {" "}
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.arriving_at.split(
                          "T",
                        )[1]
                      }
                    </h5>
                  </div>
                </div>

                <hr className="my-4" />

                <div className="row g-3">
                  <div className="col-6 md:col-4">
                    <div className="text-body-secondary small">Passengers</div>
                    <div className="fw-semibold mt-1">
                      {passengerDetails.length} Adults
                    </div>
                  </div>

                  <div className="col-6 md:col-4">
                    <div className="text-body-secondary small">Cabin class</div>
                    <div className="fw-semibold mt-1">
                      {" "}
                      {
                        flightData?.slices?.[0]?.segments?.[0]?.passengers?.[0]
                          ?.cabin_class_marketing_name
                      }
                    </div>
                  </div>

                  <div className="col-6 md:col-4">
                    <div className="text-body-secondary small">Flight type</div>
                    <div className="fw-semibold mt-1">
                      {" "}
                      {flightData?.slices?.[0]?.origin?.iata_country_code !==
                      flightData?.slices?.[0]?.destination?.iata_country_code
                        ? "International"
                        : "Domestic"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Information */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
              <div className="card-body p-4">
                <div className="text-body-secondary small mb-1">
                  RESERVATION DETAILS
                </div>

                <h5 className="fw-bold mb-4">Booking information</h5>

                <div className="row g-4">
                  <div className="col-4">
                    <div className="text-body-secondary small">Booking ID</div>
                    <div className="fw-bold mt-1">
                      # {bookingDetail?.bookingId}
                    </div>
                  </div>

                  <div className="col-4">
                    <div className="text-body-secondary small">
                      Booking status
                    </div>
                    {bookingDetail?.bookingStatus === "CONFIRMED" ? (
                      <span className="badge bg-success-subtle text-success mt-1">
                        {bookingDetail?.bookingStatus}
                      </span>
                    ) : (
                      <span className="badge bg-danger-subtle text-danger mt-1">
                        {bookingDetail?.bookingStatus}
                      </span>
                    )}
                  </div>

                  <div className="col-4">
                    <div className="text-body-secondary small">
                      Payment status
                    </div>
                    {bookingDetail?.paymentStatus === "SUCCESS" ? (
                      <span className="badge bg-success-subtle text-success mt-1">
                        {bookingDetail?.paymentStatus}
                      </span>
                    ) : (
                      <span className="badge bg-danger-subtle text-danger mt-1">
                        {bookingDetail?.paymentStatus}
                      </span>
                    )}
                  </div>

                  <div className="col-6">
                    <div className="text-body-secondary small">
                      Contact email
                    </div>
                    <div className="fw-semibold mt-1">
                      {bookingDetail?.email}
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="text-body-secondary small">
                      Phone number
                    </div>
                    <div className="fw-semibold mt-1">
                      {bookingDetail?.phoneNumber}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secure Payment */}
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <div className="d-flex gap-3 align-items-start">
                  <div
                    className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: "48px", height: "48px" }}
                  >
                    <span className="fs-4">🔒</span>
                  </div>

                  <div>
                    <h5 className="fw-bold mb-2">
                      Secure payment powered by Razorpay
                    </h5>

                    <p className="text-body-secondary small mb-3">
                      Your payment will be processed through Razorpay's secure
                      checkout. Choose your preferred payment method after
                      clicking Pay Now.
                    </p>

                    <div className="d-flex flex-wrap gap-2">
                      <span className="badge bg-body-tertiary text-body border px-3 py-2">
                        Cards
                      </span>
                      <span className="badge bg-body-tertiary text-body border px-3 py-2">
                        UPI
                      </span>
                      <span className="badge bg-body-tertiary text-body border px-3 py-2">
                        Net Banking
                      </span>
                      <span className="badge bg-body-tertiary text-body border px-3 py-2">
                        Wallets
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-12 lg:col-4">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="card-body p-4">
                <div className="text-body-secondary small mb-1">
                  PAYMENT SUMMARY
                </div>

                <h5 className="fw-bold mb-4">Fare breakdown</h5>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-body-secondary">Base fare</span>
                  <span className="fw-semibold">
                    ₹ {Math.ceil(rate?.baseAmount)}
                  </span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-body-secondary">Taxes & fees</span>
                  <span className="fw-semibold">
                    ₹ {Math.ceil(rate?.taxAmount)}
                  </span>
                </div>

                <hr className="my-4" />

                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold">Total payable</span>
                  <h3 className="fw-bold text-primary mb-0">
                    ₹ {Math.ceil(rate?.totalAmount)}
                  </h3>
                </div>

                <div className="text-body-secondary small mt-2">
                  Amount payable in INR
                </div>

                <div className="bg-success-subtle rounded-3 p-3 mt-4">
                  <div className="d-flex align-items-center gap-2 text-success fw-semibold small">
                    <span>✓</span>
                    Secure transaction
                  </div>
                  <div className="text-body-secondary small mt-1">
                    Your payment information is protected.
                  </div>
                </div>

                {/* Pay Button */}
                <button
                  type="button"
                  className="btn btn-primary btn-lg w-100 rounded-3 fw-semibold py-3 mt-4"
                  onClick={() => {
                    createOrder();
                  }}
                >
                  Pay ₹ {Math.ceil(rate?.totalAmount)}
                  <span className="ms-2">→</span>
                </button>

                <div className="text-center mt-3">
                  <small className="text-body-secondary">
                    By proceeding, you agree to our payment terms.
                  </small>
                </div>
              </div>

              <div className="bg-body-tertiary border-top p-3 text-center">
                <small className="text-body-secondary">
                  Need help? Contact our support team.
                </small>
              </div>
            </div>

            {/* Trust Information */}
            <div className="d-flex justify-content-center gap-3 mt-4 text-body-secondary small">
              <span>✓ Secure</span>
              <span>✓ Protected</span>
              <span>✓ Reliable</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-top py-4 mt-4">
        <div className="container d-flex flex-column md:flex-row justify-content-between gap-2">
          <span className="fw-bold text-primary">✈ SKYWAY</span>
          <small className="text-body-secondary">
            © 2026 Skyway Airlines. All rights reserved.
          </small>
        </div>
      </footer>
    </div>
  );
};

export default PaymentPage;
