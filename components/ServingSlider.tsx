"use client";
import React from 'react';
import { Users } from 'lucide-react';

interface ServingSliderProps {
    baseServings: number;
    currentServings: number;
    onChange: (servings: number) => void;
}

export default function ServingSlider({ baseServings, currentServings, onChange }: ServingSliderProps) {
    const scaleFactor = (currentServings / baseServings).toFixed(1);

    return (
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 mb-6">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-1">
                        <Users className="w-4 h-4 text-orange-500" /> Target Servings
                    </h3>
                    <div className="text-4xl font-extrabold text-slate-900">
                        {currentServings}
                    </div>
                </div>
                <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 font-bold rounded-lg text-sm">
                        {scaleFactor}x Scale
                    </span>
                    <p className="text-xs text-slate-400 mt-2 font-medium">Original: {baseServings}</p>
                </div>
            </div>

            <input 
                type="range" 
                min="1" 
                max="500" 
                value={currentServings} 
                onChange={(e) => onChange(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            
            <div className="flex justify-between text-xs text-slate-400 font-bold mt-3 px-1">
                <span>1</span>
                <span>500</span>
            </div>
        </div>
    );
}
