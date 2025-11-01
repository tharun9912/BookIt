Travel Experience Booking App

   A full-stack travel experience booking platform built using React(Vite) for the frontend 
   and Node.js + Express + MongoDB for the backend.
   Users can explore  experiences,apply promo codes for discounts and complete bookings with a confirmation screen.

Features

    Frontend(React+Tailwindcss)

        Fully responsive for mobile, tablet, and desktop.
        Dynamic search for destinations.
        Detailed experience view page.
        Checkout form with promo code validation and discount logic.
        Auto-clearing status messages and error alerts.
        Smooth navigation using React Router.
        Confirmation page with unique reference ID.

    Backend(Node.js+Express+MongoDB)

        RESTful API endpoints:
            GET /api/experiences → fetch all experiences
            GET /api/experiences/:id -> fetch a single experience
            POST /api/promo/validate -> verify promo codes
            POST /api/bookings/book  ->  records bookings 
        MongoDB schema for experience data (image,destination,description,price)

Installation and setup

    Clone the reposiory
        
        git clone https://github.com/tharun9912/travel-booking-app.git
        cd travel-booking-app
    
    Setup Backend
        
        cd backend
        npm install
        Start the backend
            npm start
        Server runs at http://localhost:8000
        
    Setup Frontend
        
        cd Frontend
        npm install
        npm run dev
        Frontend runs at http://localhost:5173