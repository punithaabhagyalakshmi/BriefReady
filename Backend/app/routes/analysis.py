
import logging

from fastapi import APIRouter, HTTPException, Depends

from app.auth import get_current_user
from app.schemas.brief import BriefCreate
from app.schemas.analysis import (
    AnalysisResponse,
    ClarificationRequest,
    ClarificationResponse,
    ClarificationSubmit
)
from app.services.ai_service import (
    analyze_requirements,
    generate_clarifications,
    reanalyze_requirements
)

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api",
    tags=["AI Analysis"]
)


@router.post("/analyze", response_model=AnalysisResponse)
def analyze_brief(
    brief: BriefCreate,
    current_user: dict = Depends(get_current_user)
):
    try:
        requirements = analyze_requirements(brief.model_dump())
        return {"requirements": requirements}

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    except Exception:
        logger.exception("Groq AI analysis failed")
        raise HTTPException(
            status_code=500,
            detail="AI analysis failed. Please try again."
        )


@router.post("/clarifications", response_model=ClarificationResponse)
def create_clarifications(
    request: ClarificationRequest,
    current_user: dict = Depends(get_current_user)
):
    try:
        clarifications = generate_clarifications(request.requirements)
        return {"clarifications": clarifications}

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Clarification generation failed. Please try again."
        )


@router.post("/reanalyze", response_model=AnalysisResponse)
def reanalyze(
    request: ClarificationSubmit,
    current_user: dict = Depends(get_current_user)
):
    try:
        requirements = reanalyze_requirements(
            request.requirements,
            request.clarifications
        )
        return {"requirements": requirements}

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Reanalysis failed. Please try again."
        )
