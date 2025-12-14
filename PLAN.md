# Social Media Content Filter - Implementation Plan

## Overview
Build a Next.js website deployed on Vercel that fetches content from a Google Doc and displays the most relevant sections for Fountain's social media team.

## Architecture

### 1. **Google Docs Integration**
   - **Option A (Recommended)**: Use Google Docs API with service account
     - Requires: Google Cloud project, service account, API key
     - Pros: Reliable, secure, real-time updates
     - Cons: Requires setup
   
   - **Option B**: Export doc as public and fetch via URL
     - Requires: Document set to "Anyone with link can view"
     - Pros: Simple setup
     - Cons: Less secure, may have rate limits

   - **Option C**: Manual export/import
     - User exports doc periodically
     - Pros: No API setup needed
     - Cons: Not automated

### 2. **Content Analysis & Filtering**
   Filter content based on social media relevance:
   - Keywords: hashtags, campaigns, content ideas, brand voice, visual guidelines
   - Sections: Look for headings/titles that suggest social media content
   - Context: Analyze document structure to identify relevant sections

### 3. **Tech Stack**
   - **Framework**: Next.js 14 (App Router)
   - **Language**: TypeScript
   - **Styling**: Tailwind CSS
   - **Deployment**: Vercel
   - **Google Docs API**: `googleapis` npm package

### 4. **Features**
   - Clean, modern UI displaying filtered content
   - Categorized sections (if applicable)
   - Search/filter functionality
   - Responsive design
   - Auto-refresh capability (if using API)

## Implementation Steps

1. ✅ Initialize Next.js project with TypeScript
2. ✅ Set up Tailwind CSS
3. ✅ Create Google Docs API integration
4. ✅ Implement content filtering logic
5. ✅ Build UI components
6. ✅ Configure for Vercel deployment
7. ✅ Add environment variables setup
8. ✅ Create documentation

## Questions for You

1. **Google Docs Access**: Do you have a Google Cloud project/service account, or should we use a public link approach?

2. **Filtering Criteria**: What specific types of content should be highlighted?
   - Campaign ideas?
   - Hashtags?
   - Content calendars?
   - Brand guidelines?
   - Visual assets references?

3. **Update Frequency**: Should the site auto-refresh from the doc, or is manual refresh acceptable?

4. **Authentication**: Should the site be public or require authentication?

## Next Steps

Once you answer the questions above, I'll proceed with implementation. If you'd like, I can start with a flexible solution that works with a public Google Doc link and can be enhanced later.

