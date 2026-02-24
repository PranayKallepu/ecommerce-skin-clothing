import { tokens } from './tokens';

/** @type {import('tailwindcss').Config} */
export const ecommerceSkinPreset = {
    theme: {
        extend: {
            colors: {
                skin: tokens.colors,
            },
            spacing: {
                skin: tokens.spacing,
            },
            borderRadius: {
                skin: tokens.borderRadius,
            },
        },
    },
};
