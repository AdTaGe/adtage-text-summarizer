# AdTaGe Text Summarizer

A browser-based, zero-cost extractive summarization tool. No backend and no APIs — built with React, TypeScript, and Tailwind.

## Features

- **Privacy Focused:** No text data leaves your browser.
- **Extractive Summarization:** Analyzes word frequency to identify and extract the most significant sentences.
- **Adjustable Length:** Choose between Short (~15%), Medium (~25%), or Long (~35%) summaries.
- **Instant Stats:** View keyword analysis, sentence reduction counts, and processing time.
- **Multilingual Support (Basic):** Includes stop-word filtering for both English and Turkish.

## Tech Stack

- **Framework:** React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Build Tool:** Vite (Recommended for production)

## Setup & Installation

Since this project output is provided as raw files, here is how you would initialize it in a standard environment:

1.  **Initialize Project:**
    ```bash
    npm create vite@latest adtage-summarizer -- --template react-ts
    cd adtage-summarizer
    npm install
    ```

2.  **Install Dependencies:**
    You will need the icon library.
    ```bash
    npm install lucide-react
    ```

3.  **Tailwind Setup:**
    For the provided code, I have used the Tailwind CDN in `index.html` for immediate usability. For a production app, install Tailwind via npm:
    ```bash
    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p
    ```

4.  **Copy Files:**
    Place the provided `.tsx` and `.ts` files into the `src/` folder structure as defined in the output.

5.  **Run Development Server:**
    ```bash
    npm run dev
    ```

## How It Works (The Algorithm)

The logic is located in `utils/summarize.ts`. It follows a classic Extractive Summarization pipeline:

1.  **Tokenization:** Splits the text into individual sentences and words.
2.  **Filtering:** Removes common "stop words" (e.g., "the", "is", "ve", "bir") that don't add semantic value.
3.  **Frequency Analysis:** Calculates how often each meaningful word appears in the text.
4.  **Scoring:** Assigns a score to each sentence based on the sum of frequencies of the words it contains.
5.  **Selection:** Sorts sentences by score and selects the top N% based on the user's chosen length setting.
6.  **Reordering:** Sorts the selected sentences back to their original order to maintain the narrative flow.

## Future Improvements

- **TF-IDF:** Implement Term Frequency-Inverse Document Frequency for better keyword weighting.
- **Stemming:** Add a stemmer (e.g., Snowball) to treat "run", "running", and "ran" as the same word for more accurate frequency counts.
- **PDF/Docx Upload:** Add ability to parse file uploads.
- **Graph-based Algorithms:** Implement TextRank (similar to PageRank) for finding centrality of sentences.