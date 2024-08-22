"use client";
import React, { useState } from 'react';
import { ChefHat, Loader2, Sparkles } from 'lucide-react';

interface RecipeInputProps {
    onParse: (text: string) => void;
    isLoading: boolean;
}

export default function RecipeInput({ onParse, isLoading }: RecipeInputProps) {
    const [text, setText] = useState("");

    const handleParse = () => {
        if (text.trim()) {
            onParse(text);
        }
    };

    return (
        <div className="w-full h-full flex flex-col bg-white rounded-3xl shadow-xl border border-orange-100 overflow-hidden">
            <div className="p-6 border-b border-orange-50 bg-orange-50/50 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-md">
                    <ChefHat className="w-5 h-5" />
                </div>
                <div>
                    <h2 className="font-bold text-slate-800">Paste Your Recipe</h2>
                    <p className="text-xs text-slate-500">Raw text from any website or book.</p>
                </div>
            </div>
            
            <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="e.g. Classic Chocolate Chip Cookies (Makes 12)&#10;- 2 1/4 cups flour&#10;- 1 tsp baking soda&#10;- 1 cup butter&#10;..."
                className="flex-1 w-full p-6 bg-white resize-none focus:outline-none text-slate-700 leading-relaxed custom-scrollbar"
                spellCheck={false}
            />
            
            <div className="p-6 bg-slate-50 border-t border-slate-100">
                <button
                    onClick={handleParse}
                    disabled={isLoading || !text.trim()}
                    className="w-full py-4 bg-orange-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors disabled:opacity-50 shadow-lg shadow-orange-500/25"
                >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                    {isLoading ? 'Extracting Ingredients...' : 'Analyze Recipe'}
                </button>
            </div>
        </div>
    );
}
