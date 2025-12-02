# Task Manager Frontend Setup

## Prerequisites
- Node.js (v18 or higher)
- NPM

## Installation

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

The application expects the Laravel backend to be running at `http://localhost:8000`.
If your backend is running on a different port, update `src/lib/api.ts`.

## Features
- View all tasks
- Add new tasks
- Toggle task status (Pending/Completed)
- Delete tasks
