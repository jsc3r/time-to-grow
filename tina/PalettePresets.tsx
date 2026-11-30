import React from 'react';
import { wrapFieldsWithMeta } from 'tinacms';

const presets = {
  'Green (original)': {
    primary: '#304b3c',
    secondary: '#e8eee3',
    accent: '#a14d28',
    background: '#faf7f0',
    text: '#24362a',
    mutedText: '#526453',
    buttonText: '#ffffff',
    border: '#d3dacf',
    controlBorder: '#9dad9b',
  },
  Lavender: {
    primary: '#514078',
    secondary: '#ebe5f8',
    accent: '#674a9b',
    background: '#f8f6ff',
    text: '#2b223d',
    mutedText: '#574967',
    buttonText: '#ffffff',
    border: '#d9cfe9',
    controlBorder: '#8c7ca6',
  },
  Lilac: {
    primary: '#6d3d6c',
    secondary: '#f1e2f1',
    accent: '#8b4b83',
    background: '#fdf7fc',
    text: '#382535',
    mutedText: '#664b62',
    buttonText: '#ffffff',
    border: '#e6d3e4',
    controlBorder: '#9c7496',
  },
  Pink: {
    primary: '#823c52',
    secondary: '#fae3ea',
    accent: '#a33f61',
    background: '#fff7f8',
    text: '#3d252e',
    mutedText: '#6b4a55',
    buttonText: '#ffffff',
    border: '#eed0db',
    controlBorder: '#a97185',
  },
  'Baby blue': {
    primary: '#2e5574',
    secondary: '#e0edf8',
    accent: '#25638d',
    background: '#f5faff',
    text: '#203447',
    mutedText: '#456073',
    buttonText: '#ffffff',
    border: '#cddfed',
    controlBorder: '#6688a1',
  },
};

export const PalettePresets = wrapFieldsWithMeta(({ input, form }) => (
  <select
    id={input.name}
    className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
    value=""
    onChange={(event) => {
      const palette = presets[event.currentTarget.value as keyof typeof presets];
      if (!palette) return;
      form.batch(() => {
        for (const [name, value] of Object.entries(palette)) {
          form.change(`palette.${name}`, value);
        }
      });
    }}
  >
    <option value="" disabled>Choose a color scheme</option>
    {Object.keys(presets).map((name) => <option key={name} value={name}>{name}</option>)}
  </select>
));
