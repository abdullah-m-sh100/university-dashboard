# University Dashboard

Admin dashboard interface for a university: key figures, usage charts and a student list.

![Dashboard overview](docs/screenshots/dashboard.jpg)

## Features

- **Overview cards:** total students, today's attendance, pending grades and file uploads.
- **Charts:** area and line charts built with Recharts.
- **Student list:** department, level and status for each student.
- **Sections:** attendance, grades, weekly schedule, student accounts, file uploads and registration requests.
- **Search, status filter, sorting and pages** on every table.
- **Three languages:** English, French and Arabic (right to left), with the sample data, dates and numbers translated too.
- **Reusable table:** columns are defined as configuration, with custom rendering per cell.

## Tech stack

React 19, Vite 7, React Router 7, Tailwind CSS 4, Recharts

## Run it locally

```bash
git clone https://github.com/abdullah-m-sh100/university-dashboard.git
cd university-dashboard
npm install
npm run dev
```

## Languages

Texts live in `src/i18n/messages`, one file per language, and the translated sample data in `src/i18n/data`. The first visit follows the browser's language, then the choice is saved in the browser.

To add a language, add it to `src/i18n/languages.js` and `src/i18n/translator.js`, then create its files. A missing text falls back to English.

## Status

This is a UI project with made-up sample data, kept in `src/data`. Adding or editing records and notifications are not connected yet.

The login page shows its own demo account (set in `src/data/demoAccount.js`). It is there for the demo only and does not protect any data.

## Author

Abdullah Abu Shamla · [Portfolio](https://abdullahdev-dusky.vercel.app/)
