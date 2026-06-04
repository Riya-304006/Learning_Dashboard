# Next-Gen Learning Dashboard

## Overview

NovaLearn is a futuristic, responsive student learning dashboard built with Next.js, Supabase, Tailwind CSS, and Framer Motion. The application demonstrates modern frontend engineering practices including Server Components, dynamic data fetching, smooth animations, and responsive Bento Grid layouts.

The dashboard fetches live course data from Supabase and presents it through an interactive learning interface with animated progress tracking, activity visualization, and responsive navigation.

---

## Features

### Dashboard

* Welcome Hero Section with learning streak indicator
* Dynamic Course Cards fetched from Supabase
* Learning Activity Visualization
* Quick Statistics Panel
* Responsive Bento Grid Layout

### Animations

* Staggered page load animations
* Spring-based hover interactions
* Animated progress bars
* Smooth sidebar navigation transitions
* Hardware-accelerated Framer Motion animations

### Data Integration

* Live Supabase PostgreSQL database
* Server-side data fetching using Next.js Server Components
* Dynamic Lucide icon rendering
* Loading skeleton states
* Graceful error handling

### Responsive Design

* Desktop Layout (>1024px)
* Tablet Layout (768px - 1024px)
* Mobile Layout (<768px)

---

## Tech Stack

* Next.js 15 (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion
* Supabase
* Lucide React

---

## Database Schema

### courses

| Column     | Type               |
| ---------- | ------------------ |
| id         | uuid (Primary Key) |
| title      | text               |
| progress   | integer            |
| icon_name  | text               |
| created_at | timestamp          |

Example Data:

* Advanced React Patterns
* Data Structures & Algorithms
* Machine Learning Fundamentals
* System Design Basics

---

## Project Architecture

### Server Components

Course data is fetched using Next.js Server Components to ensure:

* Faster initial page load
* Reduced client-side JavaScript
* Better SEO
* Secure database communication

### Client Components

Client Components are used only for:

* Framer Motion animations
* Interactive navigation
* Hover effects
* Progress animations

---

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/novalearn-dashboard.git
```

Navigate into the project:

```bash
cd novalearn-dashboard
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file and add your Supabase credentials.

Run the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

---

## Deployment

The application is deployed using Vercel.

Production Build:

```bash
npm run build
```

Deploy:

```bash
vercel
```

---

## Challenges Faced

* Implementing Server Component based data fetching with Supabase
* Dynamically rendering Lucide icons from database values
* Creating a responsive Bento Grid layout
* Building performant Framer Motion animations without layout shifts
* Maintaining smooth hover interactions using spring physics
* Designing reusable and modular UI components

---

## Performance Considerations

* Server-side data fetching
* Minimal client-side JavaScript
* Hardware-accelerated transforms
* Responsive image-free design
* Reusable component architecture
* Optimized Framer Motion animations

---

## Author

Riya Singh

Frontend Intern Challenge Submission
