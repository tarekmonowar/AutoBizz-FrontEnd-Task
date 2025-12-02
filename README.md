# AutoBizz Sales Dashboard

A simple one-page dashboard to view and analyze sales data. Built using
**Next.js** and **React**, this dashboard communicates with a backend API to
fetch and display sales data with filtering, sorting, pagination, and a line
chart for total sales over time.

---

## Live Demo

[https://auto-bizz-front-end-task.vercel.app]

---

## Screenshots

![Dashboard Screenshot](public/AutoBizz.png)

## Features

### 1. Date Range Filter

- Two inputs: **Start Date** and **End Date**.
- Selecting dates reloads the sales data from the API.

### 2. Additional Filter Options

- **Minimum Price**
- **Customer Email**
- **Phone Number**
- Filters update the sales table in real-time using API parameters.

### 3. Time-Series Chart

- Displays **Total Sales over Time**.
- Implemented using **Recharts**.
- Updates automatically when the date range or other filters are changed.

### 4. Sales Table

- Displays all sales items in a table.
- Shows **50 items per page**.
- Supports **sorting** by Date and Price.
- Implements **pagination** using `before` and `after` tokens from the API.

### 5. Sorting

- Small icon next to **Date** and **Price** columns.
- Clicking toggles ascending/descending order.

### 6. Pagination

- **Next** button uses the `after` token.
- **Previous** button uses the `before` token.
- Correctly handles last page scenarios to prevent blank jumps.

### 7. Features

- **Caching** with **React Query** to avoid refetching old pages/filters.
- Fully **responsive design** for Desktop, Tablet, and Mobile.

---

## Technologies Used

- **Framework:** Next.js / React
- **State Management:** React Query
- **Styling:** Tailwind CSS
- **Chart Library:** Recharts
- **Icons:** Lucide React
- **Table Components:** Shadcn/UI Table

---

### Installation

1. Clone the repository:

```bash
git clone https://github.com/tarekmonowar/AutoBizz-FrontEnd-Task.git
npm install
cd ./my-app
npm run dev
```
