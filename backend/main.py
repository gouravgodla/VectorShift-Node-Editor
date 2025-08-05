from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Any  # Adjust types later
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS for frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace * with frontend origin like ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define expected request model
class CustomNode(BaseModel):
    id: str
    type: str
    data: dict  # adjust to exact fields if needed
    position: dict

class CustomEdge(BaseModel):
    id: str
    source: str
    target: str

class PipelineRequest(BaseModel):
    nodes: List[CustomNode]
    edges: List[CustomEdge]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(request: PipelineRequest):
    # You can analyze request.nodes and request.edges here
    return {
        'status': 'parsed',
        'nodeCount': len(request.nodes),
        'edgeCount': len(request.edges),
        'isDag': True  # or implement DAG check
    }
