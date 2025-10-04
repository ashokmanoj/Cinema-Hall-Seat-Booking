import React, { useMemo, useState } from "react";

const CinemaSeatBooking = ({
  layout = { rows: 8, seatsPerRow: 12, aislePosition: 5 },
  seatTypes = {
    regular: { name: "Regular", price: 100, rows: [5, 6, 7, 8], color: "bg-blue-500" },
    premium: { name: "Premium", price: 200, rows: [3, 4], color: "bg-yellow-500" },
    vip: { name: "VIP", price: 300, rows: [1, 2], color: "bg-red-500" },
  },
  bookedSeats = [],
  currency = "INR",
  onBookingComplete = () => {},
  title = "Cinema Seat Booking",
  subtitle = "Select your favourite seats",
}) => {

  // Helper: Get seat type by row number
  const getSeatType = (row) => {
    for (const [typeKey, typeInfo] of Object.entries(seatTypes)) {
      if (typeInfo.rows.includes(row)) {
        return { type: typeKey, ...typeInfo };
      }
    }
    return { type: "regular", ...seatTypes.regular };
  };

  // Initialize seats layout
  const initializeSeats = useMemo(() => {
    const seats = [];
    for (let row = 1; row <= layout.rows; row++) {
      const seatRow = [];
      const seatTypeInfo = getSeatType(row);
      for (let seatNum = 1; seatNum <= layout.seatsPerRow; seatNum++) {
        const seatId = `${String.fromCharCode(64 + row)}${seatNum}`;
        seatRow.push({
          id: seatId,
          row,
          seatNum,
          type: seatTypeInfo.type,
          price: seatTypeInfo.price,
          color: seatTypeInfo.color,
          status: bookedSeats.includes(seatId) ? "booked" : "available",
          selected: false,
        });
      }
      seats.push(seatRow);
    }
    return seats;
  }, [layout, seatTypes, bookedSeats]);

  const [seats, setSeats] = useState(initializeSeats);
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Toggle seat selection
  const toggleSeat = (rowIdx, seatIdx) => {
    const newSeats = seats.map((row, r) =>
      row.map((seat, s) => {
        if (r === rowIdx && s === seatIdx && seat.status !== "booked") {
          return { ...seat, selected: !seat.selected };
        }
        return seat;
      })
    );

    const updatedSelected = [];
    newSeats.forEach((row) =>
      row.forEach((seat) => {
        if (seat.selected) updatedSelected.push(seat);
      })
    );

    setSeats(newSeats);
    setSelectedSeats(updatedSelected);
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const handleBooking = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }
    alert(`🎉 Booking confirmed for: ${selectedSeats.map((s) => s.id).join(", ")}\nTotal: ${currency} ${totalPrice}`);
    onBookingComplete(selectedSeats);
  };

  return (
    <div className="flex flex-col items-center bg-gray-900 text-white p-6 rounded-xl shadow-xl w-full max-w-3xl">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      <h3 className="text-gray-400 mb-6">{subtitle}</h3>

      {/* Screen */}
      <div className="w-full text-center mb-4">
        <div className="bg-gray-300 h-6 w-2/3 mx-auto rounded-md" />
        <p className="text-sm text-gray-400 mt-1">SCREEN</p>
      </div>

      {/* Seats Layout */}
      <div className="flex flex-col space-y-2 mb-6">
        {seats.map((row, rowIdx) => (
          <div key={rowIdx} className="flex justify-center items-center space-x-1">
            <span className="w-6 text-gray-400 text-sm">
              {String.fromCharCode(64 + rowIdx + 1)}
            </span>
            {row.map((seat, seatIdx) => (
              <button
                key={seat.id}
                onClick={() => toggleSeat(rowIdx, seatIdx)}
                disabled={seat.status === "booked"}
                className={`w-8 h-8 rounded-md text-xs font-semibold transition-all 
                  ${seat.status === "booked"
                    ? "bg-gray-600 cursor-not-allowed"
                    : seat.selected
                    ? "bg-green-500"
                    : seat.color} hover:opacity-80`}
              >
                {seat.seatNum}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-center space-x-4 mb-6 text-sm">
        <div className="flex items-center space-x-1">
          <span className="w-4 h-4 bg-green-500 rounded-sm"></span>
          <span>Selected</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-4 h-4 bg-gray-600 rounded-sm"></span>
          <span>Booked</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-4 h-4 bg-blue-500 rounded-sm"></span>
          <span>Regular</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-4 h-4 bg-yellow-500 rounded-sm"></span>
          <span>Premium</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-4 h-4 bg-red-500 rounded-sm"></span>
          <span>VIP</span>
        </div>
      </div>

      {/* Summary */}
      <div className="text-center mb-4">
        <p className="text-gray-300">
          Selected Seats:{" "}
          <span className="font-semibold text-white">
            {selectedSeats.length > 0
              ? selectedSeats.map((s) => s.id).join(", ")
              : "None"}
          </span>
        </p>
        <p className="text-gray-300">
          Total Price:{" "}
          <span className="font-semibold text-white">
            {currency} {totalPrice}
          </span>
        </p>
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleBooking}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition"
      >
        Confirm Booking
      </button>
    </div>
  );
};

export default CinemaSeatBooking;
