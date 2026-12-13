
from pydantic import BaseModel, Field


class BriefCreate(BaseModel):
    title: str = Field(min_length=1)
    client: str = Field(min_length=1)
    description: str = Field(min_length=1)
    category: str = ""
    audience: str = ""
    features: str = ""
    budget: str = ""
    deadline: str = ""
    rawRequirements: str = Field(min_length=30)


class BriefResponse(BaseModel):
    id: int
    title: str
    client: str
    description: str
    category: str
    audience: str
    features: str
    budget: str
    deadline: str
    rawRequirements: str
