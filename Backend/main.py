
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.projects import router as projects_router
from app.routes.analysis import router as analysis_router

app = FastAPI(
    title="BriefReady API",
    description="Backend API for the BriefReady project",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8443",
        "http://127.0.0.1:8443",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(projects_router)
app.include_router(analysis_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to BriefReady Backend!",
        "status": "Backend is running successfully"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
