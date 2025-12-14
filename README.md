# Fountain Social Media Content Filter

A Next.js website that fetches content from a Google Doc and displays the most relevant information for Fountain's social media team.

## Features

- 🔄 Auto-refreshes content every 5 minutes
- 🎯 Filters content by 4 key categories:
  - Evaluation Fees & Offers
  - Medications We Prescribe
  - Where We Operate
  - Treatment Approach
- 📱 Responsive, modern UI
- ⚡ Fast and lightweight

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Import your repository to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel will automatically detect Next.js and configure the build

3. Deploy! Vercel will build and deploy your site automatically.

## How It Works

The app fetches the Google Doc content via its public export URL, extracts text, and filters it based on keyword matching for each category. The filtered content is displayed in an organized, easy-to-read format.

## Note

The Google Doc must be set to "Anyone with the link can view" for the public export to work.

