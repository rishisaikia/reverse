# Stich - Reverse Auction Real Estate Platform (Alpha)

This is the Alpha version of the Stich Reverse Auction Platform, a Next.js application designed to facilitate real estate transactions through a reverse auction mechanism.

## Features (Alpha)

- **Landing Page**: Visually striking hero section, educational content, featured auctions.
- **Browse Properties**: View active auctions with real-time price updates (simulated).
- **Property Details**: Detailed view with image gallery, specs, and auction console.
- **Buyer Dashboard**: Track active bids and watchlist.
- **Seller Dashboard**: Manage listings and view analytics.
- **Mock Interactions**: Simulate EMD payment and winning an auction.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS (v4) with custom "premium" theme.
- **Language**: TypeScript.
- **Icons**: Lucide React.
- **Animation**: Framer Motion.

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser.

## Deployment

### Deploy to Netlify

This project is configured for easy deployment on Netlify.

1.  **Push to GitHub**: Initialize a git repository and push this code.
2.  **Import to Netlify**:
    - Log in to Netlify.
    - Click "Add new site" -> "Import an existing project".
    - Select your GitHub repository.
3.  **Configure Build**:
    - Build command: `npm run build`
    - Publish directory: `.next`
    - (Optional) The included `netlify.toml` should handle most settings automatically.

## Project Structure

- `src/app`: Application routes (Next.js App Router).
- `src/components`: Reusable UI components.
- `src/lib`: Utility functions and mock data.
