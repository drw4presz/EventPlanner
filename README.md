# Event Planner

**Application Name:** Event Planner

**Application Description:** A responsive web application designed to centralize personal and group organization through interactive calendars, task management, and independent group workspaces. done using React architecture, HTML, CSS, Node.js, JavaScript and Vite

**Live Application:** https://drw4presz.github.io/EventPlanner/

## Major Features

1. Create, complete, and delete personal tasks.
2. Create and manage events through an interactive calendar.
3. Create and manage groups and their member lists.
4. Access independent group dashboards, calendars, and task lists.
5. View upcoming events and pending tasks through a centralized dashboard.
6. Preserve application data between browser sessions using local storage.

## Pages and Screens

- **Dashboard:** Overview of pending tasks, upcoming events, and existing groups.
- **Calendar:** Interactive monthly calendar with event creation and deletion.
- **Tasks:** Personal task management with completion tracking.
- **Groups:** Group creation, member management, and access to individual group workspaces.
- **Group Dashboard:** A dedicated workspace containing a group's own calendar, tasks, and members.

## Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- Vite
- Node.js and npm
- Browser Local Storage
- GitHub Pages

## Application Architecture

The application uses a component-based React architecture. Individual components handle navigation, dashboards, calendars, tasks, and group management. React state enables dynamic updates to the interface without requiring page reloads.

Reusable components allow personal and group workspaces to share functionality while maintaining independent data.

## Running Locally

Clone the repository and execute the following commands:

```bash
npm install
npm run dev
```

Open in a web browser.

## Deployment

The application is deployed through GitHub Pages. A production build can be generated and published using:

```bash
npm run deploy
```
