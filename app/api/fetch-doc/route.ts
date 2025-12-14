import { NextResponse } from 'next/server';

const GOOGLE_DOC_ID = '1mc3NOEjgcCuxRHpK5Ns52SDbJLzOcWLVyqZuPt_rdQk';

interface FilteredContent {
  evaluationFees: string[];
  medications: string[];
  locations: string[];
  treatmentApproach: string[];
}

// Keywords to identify relevant content
const KEYWORDS = {
  evaluationFees: [
    'evaluation fee', 'evaluation cost', 'evaluation price', 'evaluation offer',
    'evaluation includes', 'evaluation provides', 'evaluation covers',
    'fee', 'cost', 'price', 'pricing', 'offer', 'offers'
  ],
  medications: [
    'medication', 'medications', 'prescribe', 'prescription', 'prescribed',
    'drug', 'drugs', 'treatment medication', 'medication options',
    'prescription medication', 'medication management'
  ],
  locations: [
    'location', 'locations', 'operate', 'operates', 'operating',
    'available in', 'serving', 'serve', 'states', 'state',
    'cities', 'city', 'areas', 'area', 'regions', 'region',
    'where we', 'available', 'coverage', 'service area'
  ],
  treatmentApproach: [
    'treatment approach', 'approach to treatment', 'treatment method',
    'treatment philosophy', 'how we treat', 'our approach',
    'treatment model', 'care approach', 'treatment strategy',
    'methodology', 'treatment plan', 'treatment process'
  ]
};

function extractTextFromHTML(html: string): string {
  // Remove HTML tags and decode entities
  let text = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  return text;
}

function findRelevantSections(text: string, keywords: string[]): string[] {
  const sections: string[] = [];
  const seen = new Set<string>();
  
  // Split by sentences, but also consider context
  const sentences = text.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 0);
  
  for (let i = 0; i < sentences.length; i++) {
    const sentence = sentences[i];
    const lowerSentence = sentence.toLowerCase();
    
    for (const keyword of keywords) {
      if (lowerSentence.includes(keyword.toLowerCase())) {
        // Get context: current sentence + previous and next if available
        let context = sentence.trim();
        
        // Add previous sentence for context if it exists
        if (i > 0 && sentences[i - 1].trim().length > 0) {
          const prev = sentences[i - 1].trim();
          if (prev.length < 200) {
            context = prev + ' ' + context;
          }
        }
        
        // Add next sentence for context if it exists
        if (i < sentences.length - 1 && sentences[i + 1].trim().length > 0) {
          const next = sentences[i + 1].trim();
          if (next.length < 200) {
            context = context + ' ' + next;
          }
        }
        
        const trimmed = context.trim();
        if (trimmed.length > 20 && trimmed.length < 600) {
          // Use a normalized version to avoid duplicates
          const normalized = trimmed.toLowerCase().replace(/\s+/g, ' ');
          if (!seen.has(normalized)) {
            seen.add(normalized);
            sections.push(trimmed);
          }
        }
        break; // Only add once per sentence
      }
    }
  }
  
  return sections;
}

function extractParagraphs(text: string, keywords: string[]): string[] {
  const paragraphs: string[] = [];
  const seen = new Set<string>();
  
  // Split by double newlines (paragraph breaks) or single newlines with spacing
  const paraSplits = text.split(/\n\s*\n|\r\n\s*\r\n/);
  
  for (const para of paraSplits) {
    const trimmed = para.trim().replace(/\s+/g, ' ');
    if (trimmed.length < 30 || trimmed.length > 1200) continue;
    
    const lowerPara = trimmed.toLowerCase();
    for (const keyword of keywords) {
      if (lowerPara.includes(keyword.toLowerCase())) {
        const normalized = lowerPara;
        if (!seen.has(normalized)) {
          seen.add(normalized);
          paragraphs.push(trimmed);
        }
        break;
      }
    }
  }
  
  return paragraphs;
}

export async function GET() {
  try {
    // Try multiple export formats - HTML is most reliable for public docs
    const exportUrls = [
      `https://docs.google.com/document/d/${GOOGLE_DOC_ID}/export?format=html`,
      `https://docs.google.com/document/d/${GOOGLE_DOC_ID}/export?format=txt`,
    ];

    let text = '';
    let lastError: Error | null = null;

    // Try each export format
    for (const exportUrl of exportUrls) {
      try {
        const response = await fetch(exportUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          },
          cache: 'no-store', // Always fetch fresh content
          next: { revalidate: 0 }, // Disable caching
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const content = await response.text();
        
        if (exportUrl.includes('format=html')) {
          text = extractTextFromHTML(content);
        } else {
          text = content;
        }

        if (text.length > 100) {
          // Successfully got content
          break;
        }
      } catch (err) {
        lastError = err instanceof Error ? err : new Error('Unknown error');
        continue; // Try next format
      }
    }

    if (!text || text.length < 100) {
      throw lastError || new Error('Failed to fetch document content. Please ensure the document is set to "Anyone with the link can view".');
    }

    // Filter content by category
    const filteredContent: FilteredContent = {
      evaluationFees: [
        ...findRelevantSections(text, KEYWORDS.evaluationFees),
        ...extractParagraphs(text, KEYWORDS.evaluationFees)
      ].slice(0, 10), // Limit to top 10 results
      medications: [
        ...findRelevantSections(text, KEYWORDS.medications),
        ...extractParagraphs(text, KEYWORDS.medications)
      ].slice(0, 10),
      locations: [
        ...findRelevantSections(text, KEYWORDS.locations),
        ...extractParagraphs(text, KEYWORDS.locations)
      ].slice(0, 10),
      treatmentApproach: [
        ...findRelevantSections(text, KEYWORDS.treatmentApproach),
        ...extractParagraphs(text, KEYWORDS.treatmentApproach)
      ].slice(0, 10),
    };

    // Remove duplicates
    Object.keys(filteredContent).forEach(key => {
      const category = key as keyof FilteredContent;
      filteredContent[category] = Array.from(new Set(filteredContent[category]));
    });

    return NextResponse.json(filteredContent);
  } catch (error) {
    console.error('Error fetching document:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch document' },
      { status: 500 }
    );
  }
}

