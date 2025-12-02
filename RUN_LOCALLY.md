# Run Locally

To run this application locally on your computer or mobile device, follow these steps.

**Note:** This is a **Web Application** (React + Vite), not a native mobile app. To "run" it on mobile, you will access the web application via your mobile browser.

## Prerequisites

1.  **Node.js**: You need Node.js installed. Version 20 (LTS) or higher is recommended.
2.  **Package Manager**: `npm` (comes with Node.js), `yarn`, or `pnpm`.

## Installation & Setup

1.  **Download the Code**: Download the project files to a folder on your computer.
2.  **Install Dependencies**: Open your terminal/command prompt in the project folder and run:
    ```bash
    npm install
    ```

## Running the Application

To start the development server:

```bash
npm run dev
```

*   The application will typically start on `http://localhost:5000`.
*   Open this URL in your web browser to view the app.

## Running on Mobile (Local Network)

To view the app on your mobile device while running it on your computer:

1.  Ensure your computer and mobile device are on the **same Wi-Fi network**.
2.  Find your computer's **Local IP Address**:
    *   **Windows**: Run `ipconfig` in command prompt (look for IPv4 Address).
    *   **Mac/Linux**: Run `ifconfig` or `ip a` (look for `inet` like `192.168.x.x`).
3.  On your mobile device, open a browser (Chrome/Safari) and navigate to:
    `http://<YOUR_COMPUTER_IP>:5000`
    *(Example: `http://192.168.1.5:5000`)*

## Build for Production

If you want to build the optimized files for deployment:

```bash
npm run build
```

This creates a `dist` folder with the static assets which can be served by any static file server.
