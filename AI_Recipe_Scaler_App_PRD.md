# Product Requirements Document (PRD)

**Project Title:** AI Recipe Scaler App
**Category:** React/Next.js - Web Applications
**Target Audience:** Bakers, Caterers.

## 1. Executive Summary & Objective
Scaling recipes (e.g., from 4 servings to 130 servings) isn't just basic math; yeast, salt, and spices scale differently. The "AI Recipe Scaler App" allows a user to paste a URL or raw recipe text. The AI extracts the ingredients, applies culinary logic to scale the recipe to the desired number of servings, and converts units (e.g., 200 teaspoons becomes 4 cups). 

## 2. Core Features & Capabilities
- **Recipe Parsing:** The LLM extracts unstructured text into a structured JSON array of `{ ingredient, quantity, unit }`.
- **Culinary Scaling Logic:** The AI is prompted to scale non-linear ingredients correctly (like baking soda) based on the target servings.
- **Interactive UI:** A React slider lets the user drag the number of servings from 1 to 500, with the frontend dynamically updating the quantities instantly.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Data Extraction & Client-Side Interactivity.
- **Dependencies:** `openai`, `framer-motion` (for slider animations).

### 3.1 Required Directory Structure
```text
AI_Recipe_Scaler_App/
├── AI_Recipe_Scaler_App_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/parse-recipe/route.ts
├── components/
│   ├── RecipeInput.tsx
│   ├── ServingSlider.tsx
│   └── IngredientList.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Culinary Tech" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Start AI Recipe Scaler App`.
  - **Commit 2:** Message: `Build React serving slider and dynamic ingredient UI`.
  - **Commit 3:** Message: `Add LLM text-to-JSON parsing for culinary math`.

## 5. Security & Edge Cases
- **Fractions vs Decimals:** Standard HTML ranges and JS math produce decimals (e.g., `1.333 cups`). The frontend MUST include a formatting utility to convert decimals back into readable culinary fractions (e.g., `1 1/3 cups`) for a better user experience.
