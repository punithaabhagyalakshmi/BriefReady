
from typing import Literal
from pydantic import BaseModel, Field


class Requirement(BaseModel):
    id: str
    status: Literal["confirmed", "unclear", "missing"]
    title: str
    original: str
    extracted: str
    confidence: float | None = Field(default=None, ge=0, le=100)


class AnalysisResponse(BaseModel):
    requirements: list[Requirement]


class Clarification(BaseModel):
    id: str
    question: str
    answer: str = ""


class ClarificationResponse(BaseModel):
    clarifications: list[Clarification]

class ClarificationRequest(BaseModel):
    requirements: list[Requirement]

class ClarificationSubmit(BaseModel):
    clarifications: list[Clarification]
    requirements: list[Requirement]
