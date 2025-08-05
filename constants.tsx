import React from 'react';
import { NodeData, CustomNode } from './types';

// --- Icons ---
// Using Heroicons (MIT License)

const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-6 h-6 text-gray-400">{children}</div>
);

export const InputIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15m0-3-3-3m0 0-3 3m3-3v11.25" /></svg></IconWrapper>;
export const OutputIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-6 6m0 0-6-6m6 6V9a6 6 0 0 1 12 0v3" /></svg></IconWrapper>;
export const LLMIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Z" /></svg></IconWrapper>;
export const TextIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg></IconWrapper>;
export const PromptIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg></IconWrapper>;
export const CodeIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 12" /></svg></IconWrapper>;
export const CsvIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125v-1.5c0-.621.504-1.125 1.125-1.125h17.25c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h-1.5m1.5 0h1.5m-1.5 0H3.375m0 0h17.25m-17.25 0a1.125 1.125 0 0 0-1.125-1.125v-1.5c0-.621.504-1.125 1.125-1.125h17.25c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0v-1.5m17.25 1.5v-1.5m-17.25-3h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125V9.75c0-.621.504-1.125 1.125-1.125h17.25c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0v-1.5m17.25 1.5v-1.5m-17.25-3h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125V4.5c0-.621.504-1.125 1.125-1.125h17.25c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125" /></svg></IconWrapper>;
export const JsonIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5h7.5m-7.5 3h7.5m-7.5 3h7.5m3-9h.375c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-12.75c-.621 0-1.125-.504-1.125-1.125V4.875c0-.621.504-1.125 1.125-1.125h.375m11.25 0a2.25 2.25 0 0 0-2.25-2.25h-6.75a2.25 2.25 0 0 0-2.25 2.25m11.25 0" /></svg></IconWrapper>;
export const FilterIcon = () => <IconWrapper><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.572a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" /></svg></IconWrapper>;
export const TrashIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.067-2.09 1.02-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>);


// --- Node Definitions ---

export const NODE_DEFINITIONS: Record<string, Omit<NodeData, 'description'> & { type: string }> = {
    // Original Nodes
    INPUT: { type: 'custom', label: 'Input Node', icon: <InputIcon />, inputs: [], outputs: [{ id: 'output', label: 'Value' }] },
    OUTPUT: { type: 'custom', label: 'Output Node', icon: <OutputIcon />, inputs: [{ id: 'input', label: 'Value' }], outputs: [] },
    LLM: { type: 'custom', label: 'LLM Node', icon: <LLMIcon />, inputs: [{ id: 'prompt', label: 'Prompt' }], outputs: [{ id: 'response', label: 'Response' }] },
    TEXT: { type: 'text', label: 'Text Node', icon: <TextIcon />, inputs: [], outputs: [{ id: 'text', label: 'Text' }] },
    
    // 5 New Nodes
    PROMPT: { type: 'custom', label: 'Prompt Template', icon: <PromptIcon />, inputs: [{ id: 'var1', label: 'Variable 1' }, { id: 'var2', label: 'Variable 2' }], outputs: [{ id: 'prompt', label: 'Formatted Prompt' }] },
    CODE_EXECUTOR: { type: 'custom', label: 'Code Executor', icon: <CodeIcon />, inputs: [{ id: 'code', label: 'Code' }, { id: 'data_in', label: 'Input Data' }], outputs: [{ id: 'data_out', label: 'Output Data' }, { id: 'error', label: 'Error' }] },
    CSV_LOADER: { type: 'custom', label: 'CSV Loader', icon: <CsvIcon />, inputs: [{ id: 'path', label: 'File Path' }], outputs: [{ id: 'data', label: 'Dataframe' }] },
    JSON_PARSER: { type: 'custom', label: 'JSON Parser', icon: <JsonIcon />, inputs: [{ id: 'json_string', label: 'JSON String' }], outputs: [{ id: 'data', label: 'Parsed Data' }] },
    FILTER: { type: 'custom', label: 'Filter Data', icon: <FilterIcon />, inputs: [{ id: 'data_in', label: 'Input Data' }, { id: 'condition', label: 'Condition' }], outputs: [{ id: 'passed', label: 'Passed' }, { id: 'failed', label: 'Failed' }] },
};

export const INITIAL_NODES: CustomNode[] = [
    { id: '1', type: NODE_DEFINITIONS.INPUT.type, position: { x: 50, y: 150 }, data: { ...NODE_DEFINITIONS.INPUT, description: 'Provides a starting value.' } },
    { id: '2', type: NODE_DEFINITIONS.TEXT.type, position: { x: 350, y: 100 }, data: { ...NODE_DEFINITIONS.TEXT, text: 'This is a text node. You can add variables like {{input}}.' } },
    { id: '3', type: NODE_DEFINITIONS.OUTPUT.type, position: { x: 700, y: 150 }, data: { ...NODE_DEFINITIONS.OUTPUT, description: 'Receives the final value.' } },
];