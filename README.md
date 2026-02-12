# Event Ticket Booking Platform

A fully server-rendered event ticket booking platform built with Node.js, Express, and EJS. Features glassmorphism-style UI with JavaScript-free CSS animations.

## 🎫 Features

- **Home Page**: Display events in glassmorphic cards with event details
- **Event Detail Page**: Visual seat selection grid with real-time booking summary
- **Booking Page**: Collect customer information and display pricing breakdown
- **Booking Confirmation**: Confirmation page with booking details
- **Glassmorphism UI**: Pure CSS-based glassmorphism effects with backdrop blur
- **Responsive Design**: Fully responsive layout for all screen sizes
- **JSON Data Storage**: Simple JSON file-based storage for events and bookings
- **MVC Architecture**: Clean separation of routes, controllers, and views

## 📁 Project Structure

```
event/
├── app.js                          # Main Express server
├── package.json                    # Project dependencies
├── .gitignore                      # Git ignore file
│
├── routes/
│   ├── events.js                   # Event routes
│   └── bookings.js                 # Booking routes
│
├── controllers/
│   ├── eventController.js          # Event logic
│   └── bookingController.js        # Booking logic
│
├── views/
│   ├── index.ejs                   # Home page
│   ├── event-detail.ejs            # Event details & seat selection
│   ├── booking.ejs                 # Booking form page
│   ├── confirmation.ejs            # Confirmation page
│   ├── layout.ejs                  # Layout template
│   ├── error.ejs                   # Error page
│   └── 404.ejs                     # 404 page
│
├── public/
│   └── css/
│       └── style.css               # Glassmorphism styling
│
└── data/
    ├── events.json                 # Sample events data
    └── bookings.json               # Bookings storage
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
```bash
cd event
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the server:
```bash
npm start
```

Or alternatively:
```bash
node app.js
```

The application will be available at:
```
http://localhost:3000
```

## 🎨 Design Features

### Glassmorphism Effects

The platform uses pure CSS to implement glassmorphism:
- **Backdrop Blur**: `backdrop-filter: blur(20px)`
- **Transparency**: `rgba(30, 41, 59, 0.7)`
- **Soft Borders**: `border: 1px solid rgba(148, 163, 184, 0.4)`
- **Smooth Shadows**: `box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2)`
- **Rounded Corners**: `border-radius: 20px`

### Color Scheme

- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#8b5cf6` (Purple)
- **Success**: `#10b981` (Green)
- **Dark Background**: `#0f172a`
- **Glass Background**: `rgba(30, 41, 59, 0.7)`

### Interactive Elements

- **Hover Effects**: Cards lift and glow on hover
- **Smooth Transitions**: All transitions use `cubic-bezier(0.23, 1, 0.320, 1)`
- **Seat Selection**: Real-time price calculation
- **Form Validation**: Client-side input validation

## 📊 Sample Data

The application comes with 6 sample events:
1. **Tech Conference 2026** - $149
2. **Music Festival 2026** - $89
3. **Art Exhibition** - $25
4. **Business Summit** - $199
5. **Comedy Night** - $50
6. **Sports Tournament** - $75

## 🔄 Data Flow

1. **Home Page**: Loads all events from `events.json`
2. **Event Detail**: Displays full details and generates seat grid
3. **Seat Selection**: JavaScript calculates total cost in real-time
4. **Booking Form**: Collects customer information
5. **Confirmation**: Updates seat availability and stores booking in `bookings.json`

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with all features
- **Tablet (768px and below)**: Stacked layouts, adjusted spacing
- **Mobile (480px and below)**: Single-column layout, optimized controls

## 📝 API Endpoints

- `GET /` - Home page with all events
- `GET /events/:id` - Event detail page with seat selection
- `GET /bookings/new` - Booking form page
- `POST /bookings/create` - Create a new booking

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Templating**: EJS
- **Styling**: Pure CSS3 (Glassmorphism)
- **Data Storage**: JSON files
- **Architecture**: MVC Pattern

## ✨ Key Highlights

✅ No external libraries (except Express & EJS)
✅ No databases - JSON file storage
✅ No frontend frameworks - Pure HTML & CSS
✅ All glassmorphism effects in CSS
✅ Fully responsive design
✅ MVC architecture for scalability
✅ Ready to deploy
✅ High-performance server rendering

## 📄 License

MIT License - Feel free to use this project for learning and personal use.

## 🤝 Contributing

This is a learning project. Feel free to fork, modify, and improve!

---

**Built with ❤️ using Express & EJS**
