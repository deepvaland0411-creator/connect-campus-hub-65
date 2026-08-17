# Alumni ConnectHub

Digital Alumni Management & Engagement Platform — Frontend Only

Create a modern, professional and responsive frontend-only web application for a college/university alumni management platform.

Goal

The platform should allow a college to manage alumni information and help alumni connect with current students, faculty, and other alumni.

Important: Build ONLY the frontend. Do not create a backend, database, authentication API, or server-side functionality. Use realistic dummy/mock data wherever required.

Technology

React.js

Vite

JavaScript

HTML5

CSS3

React Router

Use reusable React components

Use icons such as Lucide React

Do not use unnecessary complex libraries

Main Pages

1. Landing Page

Create an attractive homepage containing:

Navbar with logo: "AlumniConnect"

Home

Alumni

Events

Jobs & Internships

Mentorship

About

Login button

Hero section explaining the platform

"Connect. Grow. Give Back." tagline

CTA buttons: "Explore Alumni" and "Join Network"

Statistics such as:

5,000+ Alumni

500+ Mentors

250+ Companies

100+ Events

Benefits/features section

Upcoming events preview

Alumni success stories

Footer

2. Alumni Directory

Create a searchable alumni directory.

Include:

Search bar

Filters:

Graduation Year

Department

Location

Industry

Alumni cards containing:

Profile photo

Name

Graduation year

Department

Current job

Company

Location

Skills

"View Profile" button

"Connect" button

Use at least 12 realistic dummy alumni profiles.

3. Alumni Profile

Create a detailed profile page containing:

Profile photo

Name

Graduation year

Department

Current company and job role

Location

About section

Skills

Education

Career timeline

Social/contact buttons

Mentorship availability

"Connect" button

4. Events Page

Display upcoming and past college events.

Each event card should show:

Event image

Event name

Date

Time

Location

Description

Number of attendees

"Register" button

Include:

Search/filter options

Upcoming Events

Past Events

5. Jobs & Internships

Create a job/internship board.

Each job card should contain:

Job title

Company

Location

Job type

Experience

Posted date

Skills required

"Apply" button

Add filters for:

Job/Internship

Location

Industry

Experience

6. Mentorship Page

Create a mentorship section where students can find alumni mentors.

Include mentor cards with:

Profile photo

Name

Job role

Company

Expertise

Experience

Available for mentorship

"Request Mentorship" button

Add filters based on expertise such as:

Software Development

Data Science

AI/ML

Finance

Marketing

Entrepreneurship

7. Student Dashboard

Create a dashboard for current students.

Include:

Welcome message

Recommended mentors

Recommended alumni

Available internships

Upcoming events

Recent notifications

Quick actions:

Find Mentor

Find Internship

Explore Alumni

Events

8. Alumni Dashboard

Create an alumni dashboard.

Include:

Welcome message

Profile completion percentage

Upcoming events

Mentorship requests

Job postings

Recent alumni activity

Quick actions:

Update Profile

Become a Mentor

Post a Job

View Events

9. Admin Dashboard

Create a professional admin dashboard.

Include:

Total Alumni

Active Alumni

Total Students

Mentors

Events

Donations

Create charts/graphs for:

Alumni by graduation year

Alumni by department

Alumni by industry

Alumni engagement

Include tables for:

Recent alumni registrations

Upcoming events

Mentorship requests

Add sidebar navigation:

Dashboard

Alumni

Students

Events

Jobs

Mentorship

Donations

Reports

Settings

10. Donations Page

Create a donation/fundraising page.

Include:

Donation campaign cards

Campaign progress bars

Goal amount

Amount raised

Donor count

"Donate Now" button

Recent donors section

Since this is frontend-only, donation buttons can show a simple confirmation/modal instead of processing real payments.

UI/UX Requirements

Create a modern university-tech style UI.

Design should be:

Clean

Professional

Modern

Responsive

Easy to navigate

Mobile-friendly

Suitable for a hackathon project

Use:

Cards

Rounded corners

Subtle shadows

Modern typography

Proper spacing

Attractive dashboard layouts

Responsive tables

Modals where appropriate

Toast notifications for actions

Important Frontend Interactions

Even though there is no backend, make the UI feel functional.

Implement:

Search

Filtering

Sorting

Navigation between pages

Profile viewing

Register buttons

Connect buttons

Mentorship request modal

Event registration modal

Donation modal

Job application modal

Sidebar navigation

Responsive mobile menu

Toast notifications

Use React state and mock data for these interactions.

Folder Structure

Use a clean structure similar to:

src/
├── components/
│ ├── Navbar.jsx
│ ├── Sidebar.jsx
│ ├── Footer.jsx
│ ├── AlumniCard.jsx
│ ├── EventCard.jsx
│ ├── JobCard.jsx
│ ├── MentorCard.jsx
│ └── Modal.jsx
│
├── pages/
│ ├── Home.jsx
│ ├── Alumni.jsx
│ ├── AlumniProfile.jsx
│ ├── Events.jsx
│ ├── Jobs.jsx
│ ├── Mentorship.jsx
│ ├── StudentDashboard.jsx
│ ├── AlumniDashboard.jsx
│ ├── AdminDashboard.jsx
│ └── Donations.jsx
│
├── data/
│ └── mockData.js
│
├── App.jsx
├── main.jsx
└── index.css

Final Requirements

Make every page visually complete.

Make all navigation links work using React Router.

Use mock data instead of a backend/database.

No PHP.

No MySQL.

No API calls.

No authentication backend.

No payment gateway.

Make the project easy to connect to a backend later.

Ensure there are no broken links or empty pages.

Make the UI presentation-ready for a college hackathon.

The final result should look like a real production-ready alumni platform, even though all data is currently mock/frontend data.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a6fcbe02-6b10-4eec-86cb-3d211f3382a5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitLab and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
