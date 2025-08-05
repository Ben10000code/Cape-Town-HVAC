
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GoogleGenAI, Type } from "@google/genai";
import { AIDiagnosis } from '../types';
import { Sparkles, Phone, ShieldCheck, Wrench, Zap, ExclamationTriangle } from '../components/icons';

const diagnosisSchema = {
  type: Type.OBJECT,
  properties: {
    possibleCauses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 2-4 likely causes for the user's described HVAC problem."
    },
    suggestedActions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 1-3 simple, safe actions the user could check themselves (e.g., 'Check if the thermostat is set to cool')."
    },
    urgency: {
      type: Type.STRING,
      enum: ['Low', 'Medium', 'High', 'Immediate'],
      description: "An assessment of the urgency. 'Immediate' for safety issues like burning smells."
    },
    recommendedService: {
      type: Type.STRING,
      description: "The name of the most appropriate professional service to book (e.g., 'Aircon Repair', 'Emergency Service')."
    },
    disclaimer: {
      type: Type.STRING,
      description: "A standard disclaimer that this is an AI analysis and a professional should be consulted."
    },
  },
  required: ['possibleCauses', 'suggestedActions', 'urgency', 'recommendedService', 'disclaimer']
};


const AIAssistantPage: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [diagnosis, setDiagnosis] = useState<AIDiagnosis | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const getUrgencyStyles = (urgency: AIDiagnosis['urgency']) => {
        switch (urgency) {
            case 'Immediate':
            case 'High':
                return {
                    bgColor: 'bg-red-100',
                    textColor: 'text-red-800',
                    borderColor: 'border-brand-red',
                    icon: <Zap className="h-6 w-6 text-brand-red" />
                };
            case 'Medium':
                return {
                    bgColor: 'bg-yellow-100',
                    textColor: 'text-yellow-800',
                    borderColor: 'border-yellow-500',
                    icon: <ExclamationTriangle className="h-6 w-6 text-yellow-600" />
                };
            default: // Low
                return {
                    bgColor: 'bg-blue-100',
                    textColor: 'text-blue-800',
                    borderColor: 'border-brand-blue',
                    icon: <ShieldCheck className="h-6 w-6 text-brand-blue" />
                };
        }
    };

    const handleDiagnose = async () => {
        if (!prompt.trim()) {
            setError('Please describe your HVAC issue.');
            return;
        }
        setIsLoading(true);
        setError('');
        setDiagnosis(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Analyze the following user-described HVAC problem and provide a diagnosis: "${prompt}"`,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: diagnosisSchema,
                    systemInstruction: `You are a helpful AI assistant for "Cape Town HVAC Services". Your role is to provide a preliminary diagnosis of a user's air conditioning or heating problem. Be helpful and reassuring. Do not provide dangerous advice. Always prioritize safety. Your response must be in JSON format matching the provided schema.`,
                },
            });

            const jsonText = response.text.trim();
            const parsedDiagnosis: AIDiagnosis = JSON.parse(jsonText);
            setDiagnosis(parsedDiagnosis);

        } catch (err) {
            console.error(err);
            setError('Sorry, we couldn\'t get a diagnosis at this time. Please try again or contact us directly.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const urgencyStyles = diagnosis ? getUrgencyStyles(diagnosis.urgency) : null;

    return (
        <div className="bg-gray-50">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-brand-blue pt-14">
                 <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
                    <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ffc107] to-[#004aad] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'}}></div>
                </div>
                <div className="max-w-4xl mx-auto py-24 sm:py-32 text-center text-white px-4">
                    <p className="text-base font-semibold leading-7 text-brand-yellow flex items-center justify-center gap-2"><Sparkles className="w-5 h-5"/>AI-Powered Assistant</p>
                    <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">HVAC Problem Diagnoser</h1>
                    <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">Describe your issue in plain English, and our AI assistant will provide an instant preliminary diagnosis and recommend the next steps.</p>
                </div>
            </div>

            {/* Assistant Section */}
            <div className="py-16 sm:py-24">
                <div className="max-w-3xl mx-auto px-6 lg:px-8">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl">
                        <div className="space-y-6">
                             <div>
                                <label htmlFor="prompt" className="block text-lg font-medium text-gray-800">Describe your HVAC problem below:</label>
                                <textarea
                                    id="prompt"
                                    name="prompt"
                                    rows={4}
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    className="mt-2 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                                    placeholder="e.g., 'My aircon is making a loud buzzing noise but it's not blowing cold air at all.'"
                                />
                            </div>
                            <button
                                onClick={handleDiagnose}
                                disabled={isLoading}
                                className="w-full flex justify-center items-center gap-x-3 py-4 px-4 border border-transparent rounded-lg shadow-sm text-xl font-medium text-white bg-brand-blue hover:bg-brand-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    Diagnosing...
                                    </>
                                ) : (
                                    <>
                                    <Sparkles className="w-6 h-6" />
                                    Get Diagnosis
                                    </>
                                )}
                            </button>
                            {error && <p className="text-sm text-red-600 text-center">{error}</p>}
                        </div>
                    </div>
                    
                    {diagnosis && urgencyStyles && (
                        <div className="mt-12 bg-white p-8 rounded-2xl shadow-2xl animate-fade-in">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">AI Diagnosis Results</h2>
                            
                            <div className={`p-4 rounded-lg border-l-4 ${urgencyStyles.bgColor} ${urgencyStyles.textColor} ${urgencyStyles.borderColor}`}>
                                <div className="flex">
                                    <div className="flex-shrink-0">{urgencyStyles.icon}</div>
                                    <div className="ml-3">
                                        <p className="text-sm font-bold uppercase tracking-wide">Urgency Level: {diagnosis.urgency}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="mt-6">
                                <h3 className="font-semibold text-gray-800 flex items-center gap-2"><Wrench className="w-5 h-5 text-gray-500" />Possible Causes:</h3>
                                <ul className="mt-2 list-disc list-inside space-y-1 text-gray-600 pl-4">
                                    {diagnosis.possibleCauses.map((cause, i) => <li key={i}>{cause}</li>)}
                                </ul>
                            </div>
                            
                            <div className="mt-6">
                                <h3 className="font-semibold text-gray-800 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-gray-500" />Suggested Simple Checks:</h3>
                                 <ul className="mt-2 list-disc list-inside space-y-1 text-gray-600 pl-4">
                                    {diagnosis.suggestedActions.map((action, i) => <li key={i}>{action}</li>)}
                                </ul>
                            </div>
                            
                            <div className="mt-8 bg-blue-50 p-6 rounded-lg border border-brand-blue">
                                 <h3 className="font-semibold text-gray-800">Recommended Next Step:</h3>
                                 <p className="mt-1 text-gray-700">Based on this analysis, we recommend our <strong>{diagnosis.recommendedService}</strong>.</p>
                                  <Link to="/contact" className="mt-4 inline-block rounded-lg bg-brand-yellow px-6 py-3 text-base font-semibold text-brand-blue-dark shadow-sm hover:bg-brand-yellow-dark">
                                    Book Professional Service
                                </Link>
                            </div>
                            
                             <p className="mt-8 text-xs text-gray-500 italic text-center">{diagnosis.disclaimer}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIAssistantPage;
