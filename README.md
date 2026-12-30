# Study Summarizer — Frontend

Web interface for The Study Summarizer, an application that helps
students generate summaries from their study documents.

Built with React and Vite.

The backend API lives in a separate repository:
[study-summarizer-backend](https://github.com/cirdei-alin/study-summarizer-backend).

## Current functionality

- Uploads a PDF, DOCX or TXT file, or a photo of notes; the title is filled in
  from the file name
- Lists all documents with their file type, upload date and whether they have a summary
- Downloads the original file
- Edits a document's title
- Deletes a document and its file, after a confirmation
- Opens a page for each document, built as three learning steps:
  - understand (simple, concise), go deeper (detailed, glossary) and check
    yourself (flashcards, exam study sheet)
  - generates or regenerates each type; the buttons show which types
    are missing, being generated, saved or outdated
  - long summaries are read one section at a time, with progress
  - flashcards turn around to show the answer
  - the exam sheet shows all the topics at once, in order of priority
  - a summary that is being generated is still shown after leaving the page or
    refreshing it; the page checks every 2 seconds whether it is ready
  - "Arată tot" shows the whole text, and it can be copied
  - formulas are drawn with KaTeX; tables and code are kept
- Shows the text of the document and lets the student correct it; for photos, it
  reminds the student that the AI can make mistakes
- Has a day and a night theme; the choice is saved in the browser
- Works on phones; the font is included in the app (Fontsource), so it also loads
  without internet

## Structure

```
src/
  main.jsx                   # starts React with the router and renders App
  App.jsx                    # the top bar and the pages of the app (routes)
  api.js                     # all requests to the backend
  summaryTypes.js            # the learning steps and the summary types
  studyParts.js              # splits the AI text into sections and cards
  studyParts.test.js         # tests for splitting the text
  dates.js                   # shows dates in Romanian
  fileTypes.js               # the accepted files and which of them are photos
  pages/
    DocumentsPage.jsx        # / : upload form and the list of documents
    DocumentPage.jsx         # /documents/:id : one document, its text and its summaries
    NotFoundPage.jsx         # any other address
  components/
    DocumentForm.jsx         # form for uploading a document
    DocumentItem.jsx         # one document in the list: open, download, edit, delete
    TextPanel.jsx            # shows the document text and lets the student correct it
    SummaryPanel.jsx         # the learning steps and the chosen summary
    TypeButton.jsx           # the button of a summary type, with its state
    Sections.jsx             # shows a long summary one section at a time
    Flashcards.jsx           # shows the questions one card at a time
    ExamSheet.jsx            # shows the exam topics, coloured by priority
    Progress.jsx             # the progress bar
    Markdown.jsx             # shows Markdown text with tables and formulas
    PlainText.jsx            # shows the text of a file unchanged, with formulas
    ThemeButton.jsx          # switches between the day and the night theme
    FileTag.jsx              # the coloured file type label
  index.css                  # colours, fonts and buttons used everywhere; day and night
  App.css                    # styles for the pages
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
npm test        # runs the tests
npm run build   # builds the app for production into dist/
```

GitHub Actions runs all the checks on every push and pull request to `main`.
