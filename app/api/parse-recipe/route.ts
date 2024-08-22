import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: 'Recipe text is required.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return NextResponse.json({
                recipeName: "Mock Chocolate Chip Cookies",
                baseServings: 12,
                ingredients: [
                    { name: "All-purpose flour", quantity: 2.25, unit: "cups", isSpice: false },
                    { name: "Baking soda", quantity: 1, unit: "teaspoon", isSpice: true },
                    { name: "Salt", quantity: 0.5, unit: "teaspoon", isSpice: true },
                    { name: "Butter (softened)", quantity: 1, unit: "cup", isSpice: false },
                    { name: "White sugar", quantity: 0.75, unit: "cup", isSpice: false },
                    { name: "Eggs", quantity: 2, unit: "large", isSpice: false },
                    { name: "Chocolate chips", quantity: 2, unit: "cups", isSpice: false }
                ]
            });
        }

        const systemPrompt = \`You are an expert culinary assistant.
        The user will provide unstructured text of a recipe.
        Extract the recipe name, the base number of servings, and a structured list of ingredients.
        Convert any fractions in the text (like "1 1/2") into decimals (like 1.5) for the quantity field.
        Mark "isSpice" as true for things like salt, baking soda, baking powder, vanilla extract, and strong spices (these scale differently in massive batches).
        
        Output MUST be in strict JSON format:
        {
          "recipeName": "string",
          "baseServings": number, // Default to 4 if not specified
          "ingredients": [
            {
              "name": "string",
              "quantity": number, // Must be a decimal number. If no quantity (e.g. "salt to taste"), use 0
              "unit": "string", // e.g. cups, tsp, tbsp, grams. Empty string if none.
              "isSpice": boolean
            }
          ]
        }\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: text }
            ],
            temperature: 0.1,
        });

        const content = response.choices[0].message.content || '{}';
        const parsed = JSON.parse(content);

        return NextResponse.json(parsed);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
