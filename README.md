# Cleanify - Professional Drainage Services

A modern React application built with Vite and Tailwind CSS for a drainage service company. The application provides a comprehensive platform for customers to request various drainage services.

## Features

### 🔐 Authentication
- Toggleable Login and Sign Up forms
- Form validation and error handling
- Persistent user sessions with localStorage
- Protected routes for authenticated users

### 🏠 Home Dashboard
- Beautiful services grid with glassmorphism design
- Three main service categories:
  - **Drainage Cleaning**: Professional drainage cleaning and maintenance
  - **Sewer Blockage**: Emergency sewer blockage removal and repair
  - **Regular Maintenance**: Scheduled maintenance services
- Company statistics and information
- Responsive design for all devices

### 📋 Service Request Forms
Each service has a unique, tailored form:

#### Drainage Cleaning
- Location input
- Urgency level selection
- Detailed complaint description
- Professional service expectations

#### Sewer Blockage
- Location input
- Urgency level selection
- Detailed complaint description
- **Image upload functionality** (up to 5 images, 5MB each)
- Emergency service expectations

#### Regular Maintenance
- Location input
- **Date picker** for preferred appointment date
- **Time picker** for preferred appointment time
- Maintenance frequency selection
- Additional notes field
- Maintenance benefits information

## Technology Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **React Icons** - Beautiful icon library
- **Appwrite** - Backend-as-a-Service for authentication and database
- **Context API** - State management for authentication

## Design Features

- **Blue Color Palette** - Professional blue gradient theme
- **Glassmorphism Design** - Modern glass-like UI elements
- **Blurred Background** - Beautiful gradient background with blur effects
- **Responsive Layout** - Works perfectly on desktop, tablet, and mobile
- **Smooth Animations** - Hover effects and transitions
- **Form Validation** - Real-time validation with error messages

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Appwrite**
   - Create an Appwrite account at [appwrite.io](https://appwrite.io)
   - Create a new project in your Appwrite console
   - Enable Email/Password authentication (see `APPWRITE_SETUP.md` for detailed instructions)

3. **Configure Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
   VITE_APPWRITE_PROJECT_ID=your_project_id_here
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── DrainageCleaningForm.jsx
│   ├── SewerBlockageForm.jsx
│   ├── RegularMaintenanceForm.jsx
│   └── ProtectedRoute.jsx
├── contexts/           # React Context for state management
│   └── AuthContext.jsx
├── lib/                # Appwrite configuration and services
│   └── appwrite.js
├── pages/              # Main page components
│   ├── AuthPage.jsx
│   ├── HomePage.jsx
│   └── ServicePage.jsx
├── utils/              # Utility functions
│   └── testAppwrite.js
├── config.js           # Environment configuration
├── App.jsx             # Main application component
├── index.css           # Global styles and Tailwind imports
└── main.jsx            # Application entry point
```

## Usage

1. **Authentication**: Users start at the auth page where they can login or sign up
2. **Home Dashboard**: After authentication, users see the services grid
3. **Service Selection**: Click on any service card to access the specific request form
4. **Form Submission**: Fill out the appropriate form and submit the request
5. **Confirmation**: Users receive confirmation with their request details

## Key Features Implemented

✅ **Appwrite Authentication** - Complete login/signup with Appwrite backend  
✅ **User Management** - User profiles managed by Appwrite authentication  
✅ **Session Management** - Persistent sessions with automatic login  
✅ **Protected Routes** - Secure access to authenticated pages  
✅ **Dynamic Routing** - Service-specific pages with URL parameters  
✅ **Form Validation** - Real-time validation with error handling  
✅ **Image Upload** - File upload functionality for sewer blockage service  
✅ **Date/Time Pickers** - Native HTML5 date and time inputs  
✅ **Responsive Design** - Mobile-first responsive layout  
✅ **Modern UI** - Glassmorphism design with blue theme  
✅ **Loading States** - Proper loading indicators and disabled states  
✅ **Success States** - Confirmation screens after form submission  
✅ **Error Handling** - Comprehensive error handling and user feedback  

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Cleanify drainage services company.# Cleanify
