"use client";
import React from 'react';
import { UtensilsCrossed, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface Ingredient {
    name: string;
    quantity: number;
    unit: string;
    isSpice: boolean;
}

interface IngredientListProps {
    ingredients: Ingredient[];
    baseServings: number;
    currentServings: number;
}

// Helper to convert decimals to fractions (e.g. 1.33 -> 1 1/3)
function formatQuantity(decimal: number): string {
    if (decimal === 0) return "";
    
    // Slight rounding to handle JS math weirdness (e.g. 1.333333333)
    const rounded = Math.round(decimal * 100) / 100;
    
    const whole = Math.floor(rounded);
    const fraction = rounded - whole;
    
    let fractionStr = "";
    if (fraction > 0.1) {
        if (fraction >= 0.1 && fraction <= 0.2) fractionStr = "1/8";
        else if (fraction > 0.2 && fraction <= 0.3) fractionStr = "1/4";
        else if (fraction > 0.3 && fraction <= 0.4) fractionStr = "1/3";
        else if (fraction > 0.4 && fraction <= 0.6) fractionStr = "1/2";
        else if (fraction > 0.6 && fraction <= 0.7) fractionStr = "2/3";
        else if (fraction > 0.7 && fraction <= 0.8) fractionStr = "3/4";
        else if (fraction > 0.8) fractionStr = "7/8";
    }

    if (whole === 0 && fractionStr) return fractionStr;
    if (whole > 0 && fractionStr) return \`\${whole} \${fractionStr}\`;
    return whole.toString();
}

export default function IngredientList({ ingredients, baseServings, currentServings }: IngredientListProps) {
    if (ingredients.length === 0) {
        return (
            <div className="flex-1 bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col items-center justify-center text-slate-400 text-center">
                <UtensilsCrossed className="w-16 h-16 mb-4 opacity-20" />
                <p>Awaiting recipe extraction...</p>
            </div>
        );
    }

    const scaleFactor = currentServings / baseServings;
    const hasSpices = ingredients.some(i => i.isSpice);

    return (
        <div className="flex-1 bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="font-bold text-slate-800">Scaled Ingredients</h3>
                <span className="text-xs font-bold text-slate-400 bg-slate-200 px-2 py-1 rounded-md">{ingredients.length} Items</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
                <ul className="space-y-1">
                    <AnimatePresence>
                        {ingredients.map((ing, i) => {
                            // Culinary logic: Spices don't scale perfectly linearly in massive batches (simplified for demo: applying a slight reduction if scaling > 4x)
                            let scaledQuantity = ing.quantity * scaleFactor;
                            
                            if (ing.isSpice && scaleFactor > 4) {
                                scaledQuantity = scaledQuantity * 0.85; // 15% reduction for massive spice scaling
                            }

                            return (
                                <motion.li 
                                    key={i}
                                    layout
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex justify-between items-center p-4 hover:bg-slate-50 rounded-2xl transition-colors group"
                                >
                                    <span className="font-medium text-slate-700 capitalize flex items-center gap-2">
                                        {ing.name}
                                        {ing.isSpice && scaleFactor > 4 && (
                                            <span title="Spices auto-reduced slightly for large batches." className="text-orange-400 cursor-help">
                                                <AlertCircle className="w-3 h-3" />
                                            </span>
                                        )}
                                    </span>
                                    <span className="font-mono text-slate-900 font-bold">
                                        {formatQuantity(scaledQuantity)} <span className="text-slate-400 text-sm font-sans font-normal ml-1">{ing.unit}</span>
                                    </span>
                                </motion.li>
                            );
                        })}
                    </AnimatePresence>
                </ul>
            </div>
            
            {hasSpices && scaleFactor > 4 && (
                <div className="p-4 bg-orange-50 border-t border-orange-100 text-xs text-orange-700 flex items-center gap-2 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Warning: Spices and leaveners do not scale linearly in very large batches. We've applied a slight automatic reduction, but taste as you go!
                </div>
            )}
        </div>
    );
}
