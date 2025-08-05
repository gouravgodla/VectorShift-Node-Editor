import { CustomNode, CustomEdge, PipelineResponse } from '../types';

// The URL of the FastAPI backend.
// This assumes the backend is running on the default port 8000.
const BACKEND_URL = 'http://127.0.0.1:8000';

/**
 * Submits the pipeline to the FastAPI backend for analysis.
 * @param nodes - The array of nodes in the pipeline.
 * @param edges - The array of edges connecting the nodes.
 * @returns A promise that resolves to an object with node/edge counts and DAG status.
 */
export const submitPipeline = async (nodes: CustomNode[], edges: CustomEdge[]): Promise<PipelineResponse> => {
    console.log("Submitting pipeline to backend...", { nodes, edges });

    try {
        const response = await fetch(`${BACKEND_URL}/pipelines/parse`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ nodes, edges }),
        });

        if (!response.ok) {
            // Try to get more detailed error info from the backend response body
            const errorData = await response.text();
            throw new Error(`Backend error: ${response.status} ${response.statusText}. Details: ${errorData}`);
        }

        const result: PipelineResponse = await response.json();
        console.log("Pipeline analysis complete:", result);
        return result;

    } catch (error) {
        console.error("Failed to submit pipeline:", error);
        // Re-throw the error so the calling component (Toolbar) can handle it.
        // This allows the UI to show a specific error message.
        throw error;
    }
};
