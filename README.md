# VectorShift Node Editor

This project is a fully functional, node-based pipeline editor created for the VectorShift frontend technical assessment. It features a sleek, modern, dark-themed UI where users can visually construct, modify, and analyze data flow pipelines. The application is built with a flexible frontend using React and React Flow, and it communicates with a powerful backend service built with Python and FastAPI for pipeline validation.

## Key Features

- **Advanced Node Abstraction**: A reusable `BaseNode` component allows for the rapid creation of new, consistently styled nodes with minimal boilerplate.
- **Dynamic Text Node**: A specialized `TextNode` that automatically resizes as you type and dynamically creates input handles based on `{{variable}}` syntax in the text.
- **Rich Node Library**: Includes a variety of pre-built nodes for I/O, LLM operations, text manipulation, and more, demonstrating the abstraction's flexibility.
- **Full Backend Integration**: A robust FastAPI backend that analyzes the structure of the user-created pipeline.
- **DAG Validation**: The backend intelligently checks if the pipeline is a valid Directed Acyclic Graph (DAG) and reports any cycles back to the user.
- **Interactive UI**: A smooth, intuitive interface for adding, connecting, and deleting nodes and edges, built with React Flow.
- **Modern Styling**: A clean, professional, and responsive design implemented with Tailwind CSS.

## Tech Stack

**Frontend:**

- **React 19**: Leverages modern React features, served via ES modules and import maps.
- **TypeScript**: For robust, type-safe code.
- **React Flow**: The core library for building interactive node-based editors.
- **Tailwind CSS**: For utility-first styling and a clean, consistent design.

**Backend:**

- **Python 3**: The language for the backend service.
- **FastAPI**: A high-performance web framework for building APIs.
- **Uvicorn**: An ASGI server to run the FastAPI application.

---

## Getting Started

To get the application running locally, you need to run both the frontend and backend services simultaneously.

### Prerequisites

- **Node.js & npm**: Required to serve the frontend. [Download here](https://nodejs.org/).
- **Python 3.7+ & pip**: Required for the backend server. [Download here](https://www.python.org/).

### 1. Backend Setup (FastAPI Server)

First, get the backend server running.

1.  **Navigate to the backend directory:**

    ```bash
    cd backend
    ```

2.  **Create and activate a virtual environment (recommended):**

    - On macOS/Linux:
      ```bash
      python3 -m venv venv
      source venv/bin/activate
      ```
    - On Windows:
      ```bash
      python -m venv venv
      .\venv\Scripts\activate
      ```

3.  **Install Python dependencies:**

    ```bash
    pip install -r requirements.txt
    ```

4.  **Run the FastAPI server:**
    ```bash
    uvicorn main:app --reload
    ```
    The backend is now running and listening on `http://127.0.0.1:8000`. Keep this terminal open.

### 2. Frontend Setup (React App)

Now, in a **new terminal window**, start the frontend.

1.  **Navigate to the project's root directory** (the one containing `index.html`).

2.  **Start a simple local web server:**
    The easiest way to do this without installing dependencies is using `npm`.

    ```bash
    npm run dev
    ```

    This will start a local server. If `serve` is not available, you can use Python's built-in server:

    ```bash
    python3 -m http.server
    ```

3.  **Open the application in your browser:**
    Navigate to the URL provided by the server (usually `http://localhost:3000` or `http://localhost:8000` or `http://localhost:5173/`).

You should now see the fully functional node editor in your browser.

## How to Use the Application

1.  **Add Nodes**: Use the buttons in the left-hand toolbar to add nodes to the canvas.
2.  **Connect Nodes**: Click and drag from a handle (the small circles) on one node to a handle on another to create an edge.
3.  **Delete Elements**: Click on a node or edge to select it, then click the **"Delete Selected"** button in the toolbar.
4.  **Submit for Analysis**: Once you have a pipeline, click the **"Submit Pipeline"** button. An alert will appear with the analysis from the backend, including the node/edge count and whether it's a valid DAG.
5.  **Test the Cycle Check**: Create a cycle (e.g., connect Node A to Node B, and Node B back to Node A) and submit. The alert will now correctly identify that the pipeline is not a valid DAG.

## Fulfilling the Assessment Requirements

This project successfully meets all parts of the technical assessment:

- **Part 1: Node Abstraction**: Implemented via `components/nodes/BaseNode.tsx`, which provides a reusable and stylable foundation. New nodes like `Prompt Template` and `Code Executor` are built on top of this abstraction, demonstrating its efficiency.
- **Part 2: Styling**: The entire application has a cohesive, modern, and appealing dark theme, styled with Tailwind CSS. All components, including nodes, the toolbar, and React Flow controls, are unified under this design.
- **Part 3: Text Node Logic**: The `TextNode` features a `textarea` that automatically resizes with content and dynamically creates new input handles when a user types a valid variable (e.g., `{{input_name}}`).
- **Part 4: Backend Integration**: The frontend's "Submit" button sends the graph's nodes and edges to the FastAPI backend. The backend calculates the node/edge count, performs a DAG check, and returns the results, which are then displayed in a user-friendly alert on the frontend.
