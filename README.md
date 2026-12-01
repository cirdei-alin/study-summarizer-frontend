# Study Summarizer — Frontend

Web interface for The Study Summarizer, an application that helps
students generate summaries from their study documents.

Built with React and Vite.

The backend API lives in a separate repository:
[study-summarizer-backend](https://github.com/cirdei-alin/study-summarizer-backend).

## Current functionality

- Lists all documents with their file type and status
- Adds a document (title and file type: PDF, DOCX or TXT)
- Edits a document's title
- Deletes a document, after a confirmation
- Shows loading and error messages

## Structure

```
src/
  main.jsx                   # starts React and renders App
  App.jsx                    # main page: loads the documents and shows the list
  api.js                     # all requests to the backend
  components/
    DocumentForm.jsx         # form for adding a document
    DocumentItem.jsx         # one document in the list, with edit and delete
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

The backend address is set in `src/api.js` (`API_URL`).

## Checks

```bash
npm run lint    # checks the code with ESLint
npm run build   # builds the app for production into dist/
```

GitHub Actions runs both checks on every push and pull request to `main`.