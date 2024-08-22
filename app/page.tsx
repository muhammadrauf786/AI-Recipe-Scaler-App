"use client";
import { useState } from 'react';
import RecipeInput from '@/components/RecipeInput';
import ServingSlider from '@/components/ServingSlider';
import IngredientList, { Ingredient } from '@/components/IngredientList';
import { Soup } from 'lucide-react';

export default function Home() {
    const [recipeData, setRecipeData] = useState<{
        recipeName: string;
        baseServings: number;
        ingredients: Ingredient[];
    } | null>(null);
    const [currentServings, setCurrentServings] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleParse = async (text: string) => {
        setLoading(true);
        try {
            const res = await fetch("/api/parse-recipe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            const data = await res.json();
            
            if (data.ingredients) {
                setRecipeData(data);
                setCurrentServings(data.baseServings || 4);
            } else {
                alert(data.error || "Failed to parse recipe.");
            }
        } catch (error) {
            console.error(error);
            alert("Error communicating with AI.");
        }
        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-[#faf8f5] py-12 px-4 md:px-8 font-sans flex flex-col h-screen overflow-hidden">
            <div className="max-w-[1400px] w-full mx-auto flex flex-col h-full gap-8">
                
                <header className="flex justify-between items-center shrink-0">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/20">
                                <Soup className="w-6 h-6" />
                            </div>
                            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Recipe Scaler</h1>
                        </div>
                        <p className="text-slate-500 font-medium">Smart culinary math for large batches.</p>
                    </div>
                    {recipeData && (
                        <h2 className="text-xl font-bold text-slate-800 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
                            {recipeData.recipeName}
                        </h2>
                    )}
                </header>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
                    
                    {/* Left Column: Input */}
                    <div className="lg:col-span-4 h-full">
                        <RecipeInput onParse={handleParse} isLoading={loading} />
                    </div>

                    {/* Right Column: Interactive Scaling */}
                    <div className="lg:col-span-8 h-full flex flex-col">
                        <ServingSlider 
                            baseServings={recipeData?.baseServings || 4}
                            currentServings={currentServings}
                            onChange={setCurrentServings}
                        />
                        <IngredientList 
                            ingredients={recipeData?.ingredients || []}
                            baseServings={recipeData?.baseServings || 4}
                            currentServings={currentServings}
                        />
                    </div>

                </div>

            </div>
        </main>
    );
}
