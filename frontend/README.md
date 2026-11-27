# Notificial – Department-Wise Notice Board

Notificial is a frontend-based digital notice board designed to simplify how colleges display and access department-wise announcements. It provides a virtual classroom-style interface where students can view notices from different departments in one place.

## Features

- **Interactive Classroom Interface:** A classroom-inspired design with a digital notice board.
- **Department Selection:** Switch between departments such as CSE, ECE, IT and ME.
- **Department-Wise Notices:** View announcements specific to the selected department.
- **Expandable Notices:** Click on a notice to view its complete description and additional details.
- **File Attachments:** Display links to PDF and Excel attachments associated with notices.
- **Dynamic Calendar:** Displays the current date and month automatically.
- **Login Interface:** Provides a dedicated login page for the teacher interface.

## Tech Stack

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM

## Project Structure

```text
notificial/
│
├── frontend/
│   ├── public/
│   │   └── files/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── Home.jsx
│   │   ├── Calendar.jsx
│   │   ├── Login.jsx
│   │   ├── notices.js
│   │   ├── Home.css
│   │   └── App.jsx
│   │
│   ├── index.html
│   └── package.json
│
└── README.md
```

*Note: The structure may vary depending on the final project organization.*

## Installation and Setup

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the frontend directory:

```bash
cd notificial/frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal to view the application.

## Current Implementation

Notificial currently uses mock data stored in JavaScript files to demonstrate notice display, department switching and expandable notice details.

The project is developed as a frontend prototype. Backend integration, database connectivity, actual authentication and teacher-side notice management are not currently implemented.

Deployment Link:

https://notificial.netlify.app/

## Future Enhancements

- Backend integration and database connectivity.
- Teacher authentication and authorization.
- Create, edit and delete notices.
- Upload and manage PDF, Excel and image attachments.
- Automatic notice expiry.
- Improved search and filtering functionality.

## Purpose

The project aims to provide a simple, organized and accessible digital alternative to traditional physical college notice boards.