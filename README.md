# Cloud Service Advisor

A React application that helps users identify the most suitable Google Cloud Platform (GCP) services based on their requirements.

## Features

- **Interactive Questionnaire**: Simple step-by-step wizard to understand your workload.
- **Intelligent Recommendations**: Maps your answers (Traffic, Data type, etc.) to specific GCP products (Compute, DB, Storage).
- **Explanation Engine**: Tells you *why* a specific service was chosen.
- **Modern UI**: Built with React and Tailwind CSS v4.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```

3.  **Open the app:**
    Navigate to `http://localhost:5173` in your browser.

## Building for Production

To create a production build:

```bash
npm run build
```

The output will be in the `dist` folder.
