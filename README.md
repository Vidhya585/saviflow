# SaviFlow - AI Powered Workflow Visualizer

## Overview
SaviFlow is a React + Vite application that visualizes Saviynt workflow XML as an interactive graph using React Flow. Users can import workflow XML, inspect the workflow visually, edit selected workflow properties, execute graph operations, generate predefined workflows, and export the updated workflow back to XML.

## Features
- Import Saviynt workflow XML
- Visualize workflows as an interactive graph
- Edit reminder, escalation and notification properties
- Export updated workflow XML
- Create predefined workflows (Auto Approval, One-Level Manager, Two-Level Manager)
- Natural-language graph operations (add, delete, replace)
- AI-assisted workflow explanations and workflow modification planning using Gemini

## Technology Stack
- React
- Vite
- React Flow
- JavaScript
- Gemini API

## Installation

Prerequisites:
- Node.js 18+

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically http://localhost:5173).

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

The application can be deployed to Vercel, Netlify or any static hosting platform.

## Notes

The Gemini integration uses the Google Gemini API. API rate limits depend on the configured project and billing plan.

