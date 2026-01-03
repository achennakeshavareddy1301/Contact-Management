# Contact Management App - MERN Stack

A simple yet powerful Contact Management Web Application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)

## Features

✅ **Contact Form** - Add contacts with name, email, phone, and optional message  
✅ **Client-side Validation** - Real-time form validation with error messages  
✅ **RESTful API** - GET, POST, DELETE endpoints for contact management  
✅ **MongoDB Database** - Persistent storage with Mongoose ODM  
✅ **Responsive Design** - Mobile-friendly UI with modern CSS  
✅ **Toast Notifications** - Success/error feedback messages  
✅ **Sorting** - Sort contacts by name or date  
✅ **Delete Contacts** - Remove contacts with confirmation  

## Project Structure

```
contact-management-app/
├── backend/
│   ├── models/
│   │   └── Contact.js        # Mongoose schema
│   ├── routes/
│   │   └── contacts.js       # API routes
│   ├── server.js             # Express server
│   ├── package.json
│   └── .env                  # Environment variables
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ContactForm.js   # Form component
│   │   │   ├── ContactList.js   # List component
│   │   │   ├── ContactItem.js   # Single contact row
│   │   │   └── Toast.js         # Notification component
│   │   ├── App.js               # Main app component
│   │   ├── App.css              # Styles
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Setup Instructions

### 1. Configure MongoDB

Open `backend/.env` and update the MongoDB connection string:

```env
# For MongoDB Atlas:
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/contactsdb

# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/contactsdb

PORT=5000
```

### 2. Install Backend Dependencies

```bash
cd contact-management-app/backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd contact-management-app/frontend
npm install
```

### 4. Run the Application

**Start Backend Server** (Terminal 1):
```bash
cd backend
npm run dev
```
Server runs on: http://localhost:5000

**Start Frontend** (Terminal 2):
```bash
cd frontend
npm start
```
App runs on: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts` | Get all contacts |
| POST | `/api/contacts` | Create a new contact |
| DELETE | `/api/contacts/:id` | Delete a contact |

### Query Parameters (GET)

- `sortBy` - Field to sort by (`name`, `email`, `createdAt`)
- `order` - Sort order (`asc`, `desc`)

Example: `GET /api/contacts?sortBy=name&order=asc`

## Contact Schema

```javascript
{
  name: String (required, min 2 chars),
  email: String (required, valid email),
  phone: String (required, 10+ digits),
  message: String (optional),
  createdAt: Date (auto-generated)
}
```

## Tech Stack

- **Frontend**: React.js 18, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **State Management**: React useState Hook

## Screenshots

### Desktop View
- Clean, modern UI with gradient background
- Side-by-side form and contact list

### Mobile View
- Responsive card-based layout
- Touch-friendly interface

## License

MIT License
