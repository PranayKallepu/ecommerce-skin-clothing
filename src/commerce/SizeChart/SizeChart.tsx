import React from 'react';
import { ComponentOverrides } from '../../types';

interface SizeChartProps extends ComponentOverrides {
    isOpen: boolean;
    onClose: () => void;
    unit?: 'cm' | 'in';
}

export const SizeChart: React.FC<SizeChartProps> = ({ isOpen, onClose, unit = 'in', className = '' }) => {
    if (!isOpen) return null;

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 ${className}`.trim()}>
            <div className="bg-white w-full max-w-sm rounded-lg p-6 relative animate-in fade-in zoom-in duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-black"
                    aria-label="Close Size Chart"
                >
                    ✕
                </button>

                <h2 className="text-xl font-bold mb-4">Size Guide</h2>
                <p className="text-sm text-gray-500 mb-4">All measurements are in {unit === 'in' ? 'inches' : 'centimeters'}.</p>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-center">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="py-2 text-left">Size</th>
                                <th className="py-2">Chest</th>
                                <th className="py-2">Length</th>
                                <th className="py-2">Shoulder</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr>
                                <td className="py-3 font-medium text-left">S</td>
                                <td className="py-3">36-38</td>
                                <td className="py-3">27</td>
                                <td className="py-3">17</td>
                            </tr>
                            <tr>
                                <td className="py-3 font-medium text-left">M</td>
                                <td className="py-3">38-40</td>
                                <td className="py-3">28</td>
                                <td className="py-3">18</td>
                            </tr>
                            <tr>
                                <td className="py-3 font-medium text-left">L</td>
                                <td className="py-3">40-42</td>
                                <td className="py-3">29</td>
                                <td className="py-3">19</td>
                            </tr>
                            <tr>
                                <td className="py-3 font-medium text-left">XL</td>
                                <td className="py-3">42-44</td>
                                <td className="py-3">30</td>
                                <td className="py-3">20</td>
                            </tr>
                            <tr>
                                <td className="py-3 font-medium text-left">XXL</td>
                                <td className="py-3">44-46</td>
                                <td className="py-3">31</td>
                                <td className="py-3">21</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <button
                    onClick={onClose}
                    className="w-full mt-6 py-2.5 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
                >
                    Got it
                </button>
            </div>
        </div>
    );
};
