import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const MyAllBookings = () => {
  const [myBookings, setMyBookings] = useState([]);

  const fetchMyAllBookings = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/bookings/all-bookings",
        {
          withCredentials: true,
        },
      );
      console.log(response.data);
    } catch (error) {
      toast.error("Sorry!!!,Not able to fetch your bookings");
    }
  };

  useEffect(() => {
    fetchMyAllBookings();
  }, []);

  return (
    <>
      <div className="bg-light min-vh-100">
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
          <div className="container">
            <a className="navbar-brand fw-bold fs-3 text-primary" href="#">
              SKYWAY<span className="text-dark">.</span>
            </a>

            <div className="d-flex align-items-center gap-3 ms-auto">
              <Link
                to={"/user-dashboard"}
                className="text-decoration-none text-secondary d-none d-md-block"
              >
                Home
              </Link>
              <a
                href="#"
                className="text-decoration-none fw-semibold text-primary"
              >
                My Bookings
              </a>
              <div
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-semibold"
                style={{ width: "38px", height: "38px" }}
              >
                TA
              </div>
            </div>
          </div>
        </nav>

        <main className="container py-5">
          {/* Page Header */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
            <div>
              <span className="text-primary fw-semibold small text-uppercase">
                Your travel dashboard
              </span>
              <h2 className="fw-bold mt-2 mb-1">My Bookings</h2>
              <p className="text-secondary mb-0">
                Manage your flights and keep track of your journeys.
              </p>
            </div>

            <button className="btn btn-primary rounded-pill px-4 py-2 fw-semibold">
              + Book a Flight
            </button>
          </div>

          {/* Booking Summary */}
          <div className="row g-3 mb-4">
            {[
              {
                title: "Total Bookings",
                value: "08",
                icon: "bi-ticket-perforated",
                color: "primary",
              },
              {
                title: "Upcoming Trips",
                value: "03",
                icon: "bi-airplane",
                color: "success",
              },
              {
                title: "Completed Trips",
                value: "04",
                icon: "bi-check-circle",
                color: "info",
              },
            ].map((item, index) => (
              <div className="col-12 col-md-4" key={index}>
                <div className="card border-0 shadow-sm rounded-4 h-100">
                  <div className="card-body p-4 d-flex align-items-center justify-content-between">
                    <div>
                      <p className="text-secondary small mb-2">{item.title}</p>
                      <h3 className="fw-bold mb-0">{item.value}</h3>
                    </div>
                    <div
                      className={`bg-${item.color}-subtle text-${item.color} rounded-4 p-3`}
                    >
                      <i className={`bi ${item.icon} fs-4`}></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-3">
              <div className="row g-3 align-items-center">
                <div className="col-12 col-md-5">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="bi bi-search text-secondary"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0 shadow-none"
                      placeholder="Search by booking reference..."
                    />
                  </div>
                </div>

                <div className="col-6 col-md-3">
                  <select className="form-select shadow-none">
                    <option>All Bookings</option>
                    <option>Upcoming</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </div>

                <div className="col-6 col-md-4">
                  <select className="form-select shadow-none">
                    <option>All Payment Status</option>
                    <option>Paid</option>
                    <option>Pending</option>
                    <option>Refunded</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Booking List */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Your Recent Trips</h5>
            <span className="text-secondary small">Showing 3 bookings</span>
          </div>

          <div className="d-flex flex-column gap-3">
            {/* Booking 1 */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="card-body p-4">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                  <div>
                    <span className="text-secondary small">
                      Booking Reference
                    </span>
                    <h6 className="fw-bold text-primary mb-0 mt-1">
                      SKY-8X92KL
                    </h6>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                      Confirmed
                    </span>
                    <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
                      Payment Successful
                    </span>
                  </div>
                </div>

                <div className="row align-items-center g-3">
                  <div className="col-12 col-md-5">
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-primary-subtle text-primary rounded-3 p-3">
                        <i className="bi bi-airplane-fill fs-4"></i>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">Mumbai</h5>
                        <span className="text-secondary small">
                          BOM · India
                        </span>
                      </div>
                      <div className="flex-grow-1 text-center">
                        <i className="bi bi-arrow-right text-primary fs-4"></i>
                        <div className="text-secondary small">Direct</div>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">Dubai</h5>
                        <span className="text-secondary small">DXB · UAE</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-6 col-md-2">
                    <span className="text-secondary small">Departure</span>
                    <p className="fw-semibold mb-0 mt-1">25 Dec 2026</p>
                  </div>

                  <div className="col-6 col-md-2">
                    <span className="text-secondary small">Passengers</span>
                    <p className="fw-semibold mb-0 mt-1">2 Adults</p>
                  </div>

                  <div className="col-12 col-md-3 text-md-end">
                    <span className="text-secondary small">Total Amount</span>
                    <h5 className="fw-bold mb-0 mt-1">₹24,500</h5>
                  </div>
                </div>

                <hr className="my-4 text-secondary opacity-25" />

                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
                  <span className="text-secondary small">
                    <i className="bi bi-calendar3 me-2"></i>
                    Booked on 14 Dec 2026
                  </span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary btn-sm rounded-pill px-3">
                      View Details
                    </button>
                    <button className="btn btn-primary btn-sm rounded-pill px-3">
                      <i className="bi bi-ticket-perforated me-1"></i>
                      View Ticket
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking 2 */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="card-body p-4">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                  <div>
                    <span className="text-secondary small">
                      Booking Reference
                    </span>
                    <h6 className="fw-bold text-primary mb-0 mt-1">
                      SKY-5P71MN
                    </h6>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                      Confirmed
                    </span>
                    <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
                      Payment Successful
                    </span>
                  </div>
                </div>

                <div className="row align-items-center g-3">
                  <div className="col-12 col-md-5">
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-primary-subtle text-primary rounded-3 p-3">
                        <i className="bi bi-airplane-fill fs-4"></i>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">Delhi</h5>
                        <span className="text-secondary small">
                          DEL · India
                        </span>
                      </div>
                      <div className="flex-grow-1 text-center">
                        <i className="bi bi-arrow-right text-primary fs-4"></i>
                        <div className="text-secondary small">1 Stop</div>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">London</h5>
                        <span className="text-secondary small">LHR · UK</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-6 col-md-2">
                    <span className="text-secondary small">Departure</span>
                    <p className="fw-semibold mb-0 mt-1">18 Nov 2026</p>
                  </div>

                  <div className="col-6 col-md-2">
                    <span className="text-secondary small">Passengers</span>
                    <p className="fw-semibold mb-0 mt-1">1 Adult</p>
                  </div>

                  <div className="col-12 col-md-3 text-md-end">
                    <span className="text-secondary small">Total Amount</span>
                    <h5 className="fw-bold mb-0 mt-1">₹52,800</h5>
                  </div>
                </div>

                <hr className="my-4 text-secondary opacity-25" />

                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
                  <span className="text-secondary small">
                    <i className="bi bi-calendar3 me-2"></i>
                    Booked on 10 Nov 2026
                  </span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary btn-sm rounded-pill px-3">
                      View Details
                    </button>
                    <button className="btn btn-primary btn-sm rounded-pill px-3">
                      <i className="bi bi-ticket-perforated me-1"></i>
                      View Ticket
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking 3 */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="card-body p-4">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                  <div>
                    <span className="text-secondary small">
                      Booking Reference
                    </span>
                    <h6 className="fw-bold text-primary mb-0 mt-1">
                      SKY-2R44AB
                    </h6>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-secondary-subtle text-secondary rounded-pill px-3 py-2">
                      Completed
                    </span>
                    <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
                      Payment Successful
                    </span>
                  </div>
                </div>

                <div className="row align-items-center g-3">
                  <div className="col-12 col-md-5">
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-primary-subtle text-primary rounded-3 p-3">
                        <i className="bi bi-airplane-fill fs-4"></i>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">Mumbai</h5>
                        <span className="text-secondary small">
                          BOM · India
                        </span>
                      </div>
                      <div className="flex-grow-1 text-center">
                        <i className="bi bi-arrow-right text-primary fs-4"></i>
                        <div className="text-secondary small">Direct</div>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">Goa</h5>
                        <span className="text-secondary small">
                          GOI · India
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="col-6 col-md-2">
                    <span className="text-secondary small">Departure</span>
                    <p className="fw-semibold mb-0 mt-1">02 Oct 2026</p>
                  </div>

                  <div className="col-6 col-md-2">
                    <span className="text-secondary small">Passengers</span>
                    <p className="fw-semibold mb-0 mt-1">3 Adults</p>
                  </div>

                  <div className="col-12 col-md-3 text-md-end">
                    <span className="text-secondary small">Total Amount</span>
                    <h5 className="fw-bold mb-0 mt-1">₹18,200</h5>
                  </div>
                </div>

                <hr className="my-4 text-secondary opacity-25" />

                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
                  <span className="text-secondary small">
                    <i className="bi bi-calendar3 me-2"></i>
                    Booked on 25 Sep 2026
                  </span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary btn-sm rounded-pill px-3">
                      View Details
                    </button>
                    <button className="btn btn-primary btn-sm rounded-pill px-3">
                      <i className="bi bi-ticket-perforated me-1"></i>
                      View Ticket
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-center mt-5">
            <nav>
              <ul className="pagination gap-1">
                <li className="page-item disabled">
                  <a className="page-link rounded-3" href="#">
                    Previous
                  </a>
                </li>
                <li className="page-item active">
                  <a className="page-link rounded-3" href="#">
                    1
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link rounded-3" href="#">
                    2
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link rounded-3" href="#">
                    Next
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-top py-4 mt-4">
          <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <span className="fw-bold text-primary fs-5">SKYWAY.</span>
            <span className="text-secondary small">
              © 2026 SKYWAY. Your journey, our priority.
            </span>
          </div>
        </footer>
      </div>
    </>
  );
};

export default MyAllBookings;
