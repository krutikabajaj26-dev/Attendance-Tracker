# Attendance Tracker

A lightweight classroom attendance app for teachers and students. Teachers can mark attendance by subject and date, review class summaries, and export the summary as CSV. Students can view their attendance charts, recent records, and 75% eligibility status.

## Website

GitHub Actions is configured to publish the site at [Attendance Tracker](https://krutikabajaj26-dev.github.io/Attendance-Tracker/). In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. After that, pushes to `main` deploy the site automatically.

## Run the app

1. Download or clone this repository.
2. Keep `web.html`, `web1.css`, and `web2.js` together in the same folder.
3. Open `web.html` in a modern browser.

The charts use Chart.js from a CDN, so an internet connection is needed to load them.

## Demo logins

- **Teacher:** ID `100`, PIN `9999`
- **Student:** enter your PRN as the ID. The password is the last three digits of your PRN, including any leading zero. For example, PRN `126B1B067` uses password `067`.

## Attendance data

Attendance records are stored in the browser's local storage on the device where the app is used. The roster starts with no attendance records. Use **Reset attendance data** on the login screen to clear saved records in that browser.

The available subjects are Digital Electronics, Mathematics, Physics, and Programming.
