# Study Summarizer — Frontend

Web interface for The Study Summarizer, an application that helps
students generate summaries from their study documents.

Built with React and Vite.

The backend API lives in a separate repository:
[study-summarizer-backend](https://github.com/cirdei-alin/study-summarizer-backend).

## Current functionality

- Uploads a PDF, DOCX or TXT file, or a photo of notes; the title is filled in
  from the file name
- Lists all documents with their file type and status
- Downloads the original file
- Edits a document's title
- Deletes a document and its file, after a confirmation
- Opens a page for each document, with its text and its summaries:
  - shows the text read from the file; for photos, it reminds the student
    that the AI can make mistakes
  - lets the student correct the text
  - 6 summary types: concise, detailed, exam questions, flashcards,
    explained simply and glossary
  - generates or regenerates the chosen type; saved types are marked with ✓
  - warns when a summary was made before the text was corrected
  - shows the summary formatted from Markdown, with tables, formulas
    (LaTeX, drawn with KaTeX) and its date
  - copies the summary to the clipboard
- Shows loading messages, errors in Romanian and a page for wrong addresses

## Structure

```
src/
  main.jsx                   # starts React with the router and renders App
  App.jsx                    # the pages of the app (routes)
  api.js                     # all requests to the backend
  summaryTypes.js            # the summary types and their labels
  fileTypes.js               # the accepted files and which of them are photos
  pages/
    DocumentsPage.jsx        # / : upload form and the list of documents
    DocumentPage.jsx         # /documents/:id : one document, its text and its summaries
    NotFoundPage.jsx         # any other address
  components/
    DocumentForm.jsx         # form for uploading a document
    DocumentItem.jsx         # one document in the list: open, download, edit, delete
    TextPanel.jsx            # shows the document text and lets the student correct it
    SummaryPanel.jsx         # choose a summary type, generate it and show it
    Markdown.jsx             # shows Markdown text with tables and formulas
    PlainText.jsx            # shows the text of a file unchanged, with formulas
    StatusBadge.jsx          # the document status, in Romanian
  App.css, index.css         # styles
```

## Requirements

- Node.js 24 (LTS) and npm
- The backend running locally at http://127.0.0.1:8000
  (see the backend README)

## Local setup

```bash
git clone https://github.com/cirdei-alin/study-summarizer-frontend.git
cd study-summarizer-frontend
npm install
```

## Run the application

Start the backend first, then:

```bash
npm run dev
```

The app runs at http://localhost:5173.

The app uses the backend at http://127.0.0.1:8000. To use another
address, create a `.env.local` file (ignored by Git) based on
`.env.example`:

```
VITE_API_URL=http://127.0.0.1:8000
```

## Checks

```bash
npm run lint    # checks the code with ESLint
npm run build   # builds the app for production into dist/
```

GitHub Actions runs both checks on every push and pull request to `main`.
