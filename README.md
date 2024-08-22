# AI Recipe Scaler App

A smart culinary tool for bakers and caterers. Paste any raw recipe text. The AI extracts the ingredients, baseline servings, and determines the scaling logic (e.g., salt scales differently than flour in large batches). Use the interactive slider to scale from 1 to 500 servings and watch the ingredient math calculate instantly using readable culinary fractions.

## Features
- **Unstructured to Structured:** Converts messy recipe text into a clean JSON array of ingredients.
- **Interactive Scaling:** Fast, client-side math recalculates ingredient quantities as you drag the slider.
- **Fraction Formatting:** Converts raw decimal math (e.g., 1.33) into readable kitchen fractions (e.g., 1 1/3).

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
