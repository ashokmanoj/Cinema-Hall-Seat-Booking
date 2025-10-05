🎬 Cinema Seat Booking App
Overview

The Cinema Seat Booking App is a web-based application built with React and Tailwind CSS that allows users to view, select, and book seats in a cinema hall.
It simulates a real-life cinema seating experience, including seat types, pricing, and a center aisle for better visualization.

This project demonstrates React component design, state management, and dynamic UI rendering.

📝 Features

Interactive Seat Selection: Users can select and deselect available seats.

Multiple Seat Types: Supports VIP, Premium, and Regular seats with different prices.

Center Aisle: Realistic gap between seats for a cinema-like experience.

Price Display: Each seat shows its price.

Booked Seats: Seats already booked are visually marked and cannot be selected.

Booking Summary: Shows selected seats and total price.

Responsive UI: Works on desktop and mobile screens.

🛠 Technology Stack

Frontend: React (JSX)

Styling: Tailwind CSS

State Management: React useState & useMemo hooks

Package Manager: npm / yarn

📁 Project Structure
src/
 ├── App.jsx                # Main app component
 ├── main.jsx               # React entry point
 ├── components/
 │    └── CinemaSeatBooking.jsx  # Seat booking component
 ├── index.css              # Tailwind CSS styles

⚙️ Installation & Setup

Clone the repository:

git clone <your-repo-url>
cd cinema-seat-booking


Install dependencies:

npm install
# or
yarn install


Start the development server:

npm run dev
# or
npm start


Open the app:
Visit http://localhost:5173 (Vite) or http://localhost:3000 (CRA) in your browser.

🚀 How to Use

View Seats: The screen is displayed at the top, and rows of seats are shown below.

Select Seats: Click on available seats (not greyed out) to select. Selected seats turn green.

View Prices: Each seat shows its price below the number.

Center Aisle: Notice the gap after the 6th seat for realistic cinema layout.

Confirm Booking: Press the "Confirm Booking" button to finalize seat selection. A summary alert appears.

👨‍💻 For Developers

Customize Layout: Change rows, seatsPerRow, and aislePosition in App.jsx.

Seat Types & Pricing: Modify the seatTypes object to add more categories or change prices.

Booked Seats: Update bookedSeats array to mark seats as already booked.

Extending Features: Integrate a backend API for persistent bookings or add localStorage to save selections.

🌟 Benefits

For Users: Simple and intuitive UI for booking cinema seats.

For Coders: Learn dynamic React rendering, hooks, component structuring, and Tailwind styling.

For HR / Recruiters: Demonstrates practical frontend skills: React, state management, responsive design, and user experience design.

📌 License

This project is open-source and available for personal and educational use.
Feel free to adapt or extend it according to your needs.

If you like this follow me for more updates...