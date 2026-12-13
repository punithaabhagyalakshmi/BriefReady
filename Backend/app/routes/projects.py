
import uuid
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.project import Project
from app.auth import get_current_user

router = APIRouter(prefix="/api/projects", tags=["Projects"])


class ProjectCreate(BaseModel):
    name: str
    client: str | None = None
    description: str | None = None
    category: str | None = None
    audience: str | None = None
    features: str | None = None
    budget: str | None = None
    deadline: str | None = None
    raw_requirements: str | None = None


class ProjectUpdate(BaseModel):
    name: str | None = None
    client: str | None = None
    description: str | None = None
    category: str | None = None
    audience: str | None = None
    features: str | None = None
    budget: str | None = None
    deadline: str | None = None
    raw_requirements: str | None = None
    status: str | None = None


def project_response(project):
    return {
        "id": str(project.id),
        "user_id": str(project.user_id),
        "name": project.name,
        "client": project.client,
        "description": project.description,
        "category": project.category,
        "audience": project.audience,
        "features": project.features,
        "budget": project.budget,
        "deadline": project.deadline,
        "raw_requirements": project.raw_requirements,
        "status": project.status,
        "created_at": project.created_at,
        "updated_at": project.updated_at
    }


@router.post("/")
def create_project(
    project_data: ProjectCreate,
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    new_project = Project(
        user_id=uuid.UUID(user["id"]),
        **project_data.model_dump()
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return {
        "message": "Project created successfully",
        "project": project_response(new_project)
    }


@router.get("/")
def get_projects(
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    projects = db.query(Project).filter(
        Project.user_id == uuid.UUID(user["id"])
    ).order_by(Project.created_at.desc()).all()

    return {
        "total_projects": len(projects),
        "projects": [project_response(project) for project in projects]
    }


@router.get("/{project_id}")
def get_project(
    project_id: uuid.UUID,
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    project = db.query(Project).filter(
        Project.id == project_id,
        Project.user_id == uuid.UUID(user["id"])
    ).first()

    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    return project_response(project)


@router.put("/{project_id}")
def update_project(
    project_id: uuid.UUID,
    project_data: ProjectUpdate,
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    project = db.query(Project).filter(
        Project.id == project_id,
        Project.user_id == uuid.UUID(user["id"])
    ).first()

    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    for key, value in project_data.model_dump(exclude_unset=True).items():
        setattr(project, key, value)

    db.commit()
    db.refresh(project)

    return {
        "message": "Project updated successfully",
        "project": project_response(project)
    }


@router.delete("/{project_id}")
def delete_project(
    project_id: uuid.UUID,
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    project = db.query(Project).filter(
        Project.id == project_id,
        Project.user_id == uuid.UUID(user["id"])
    ).first()

    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    db.delete(project)
    db.commit()

    return {
        "message": "Project deleted successfully",
        "project_id": str(project_id)
    }
