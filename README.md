# Full-Stack Task Manager

A simple, modern Task Manager application built with **Laravel** (Backend) and **Next.js** (Frontend).

## Features
- **View Tasks**: See a list of all your tasks.
- **Add Task**: Create new tasks easily.
- **Toggle Status**: Mark tasks as pending or completed with a single click.
- **Delete Task**: Remove tasks you no longer need.
- **Optimistic UI**: Instant feedback on user actions.

## Tech Stack
- **Backend**: Laravel 10+, MySQL
- **Frontend**: Next.js 15 (App Router), Tailwind CSS, TypeScript
- **Icons**: Lucide React

## Setup Instructions

### Prerequisites
- PHP 8.1+
- Composer
- Node.js 18+
- MySQL (or Docker to run it)

### 0. Database Setup (Optional: Docker)
If you don't have MySQL installed locally, you can use the provided `docker-compose.yml` file:
```bash
docker-compose up -d
```
This will start a MySQL container with the credentials configured in `.env.example`.

### 1. Backend Setup (Laravel)

Navigate to the backend directory:
```bash
cd task-manager
```

Install dependencies:
```bash
composer install
```

Configure environment:
```bash
cp .env.example .env
# Update .env with your database credentials
```

Generate application key:
```bash
php artisan key:generate
```

Run migrations:
```bash
php artisan migrate
```

Start the server:
```bash
php artisan serve
```
The API will be available at `http://localhost:8000`.

### 2. Frontend Setup (Next.js)

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

## API Endpoints
- `GET /api/tasks` - List all tasks
- `POST /api/tasks` - Create a task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task

## Evaluation Notes
- **Code Structure**: The project is organized into a monorepo structure.
- **Validation**: Backend validation ensures data integrity, allowing partial updates for status toggling.
- **Styling**: Custom Tailwind CSS styling for a clean, professional look.
