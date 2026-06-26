# DataForge AI

DataForge AI is a premium frontend landing page for an AI-driven data automation platform. It helps users clean, modify, validate, automate, and export messy data without depending on manual spreadsheet work or repeated scripts.

This project was built for **Frontend Battle 3.0** with focus on polished UI, responsive layout, smooth animation, and interactive pricing logic.

## Idea

Modern teams collect data from spreadsheets, APIs, forms, dashboards, and databases. But before that data becomes useful, it usually needs cleaning, formatting, validation, and approval.

DataForge AI presents a platform that turns messy data into ready-to-use workflows.

## Key Features

- Animated hero section with dynamic typing text
- Premium dark hero layout with 3D-style product visual
- Light animated background across sections
- Four vertical feature cards explaining core platform actions
- Smart pricing section with billing and currency controls
- Monthly and annual pricing toggle
- INR, USD, and EUR currency switching
- 20% annual discount calculation
- Regional tariff-based price calculation
- Responsive layout for desktop, tablet, and mobile
- Footer section with contact links, services, payment methods, partners, and awards

## Core Platform Features Shown

1. **Clean messy files**  
   Remove duplicates, fix blanks, correct formats, and prepare raw spreadsheets.

2. **Modify data fast**  
   Rename columns, merge fields, split values, and reshape datasets quickly.

3. **Validate quality**  
   Check rows against rules, required fields, allowed values, and business logic.

4. **Automate workflows**  
   Save repeated cleaning steps as reusable flows for reports, dashboards, and teams.

## Pricing Logic

The pricing section is not static. It uses a small pricing matrix in JavaScript.

The user can switch:

- Billing: Monthly / Annual
- Currency: USD / INR / EUR

The final price is calculated using:

- Base tier price
- Currency conversion rate
- Regional tariff
- Annual discount

Annual billing applies a **20% discount**.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript

No external UI libraries are used. Animations are created using CSS keyframes and simple JavaScript.

## Project Structure

```txt
DataForge-AI/
│
├── index.html
└── README.md