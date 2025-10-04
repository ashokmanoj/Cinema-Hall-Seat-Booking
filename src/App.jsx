import React from "react";
import CinemaSeatBooking from "./components/cinema-seat-booking";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white p-6">
      <CinemaSeatBooking
        layout={{ rows: 8, seatsPerRow: 12, aislePosition: 5 }}
        seatTypes={{
          regular: { name: "Regular", price: 100, rows: [5, 6, 7, 8], color: "bg-blue-500" },
          premium: { name: "Premium", price: 200, rows: [3, 4], color: "bg-yellow-500" },
          vip: { name: "VIP", price: 300, rows: [1, 2], color: "bg-red-500" },
        }}
        bookedSeats={["A3", "A4", "B6", "C2"]}
        currency="INR"
        title="🎬 Cinema Seat Booking"
        subtitle="Select your favourite seats"
        onBookingComplete={(seats) =>
          console.log("Booking confirmed for:", seats.map((s) => s.id))
        }
      />
    </div>
  );
};

export default App;
