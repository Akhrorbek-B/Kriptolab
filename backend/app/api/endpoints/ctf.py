"""
CTF Challenge API Endpoints
==============================
Provides:
  - GET  /challenges → barcha topshiriqlar (javoblarsiz)
  - POST /validate   → javobni serverda tekshirish

Topshiriqlar scripts/build-ctf.mjs orqali generatsiya qilinadi.
"""

from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.services.ctf_data import get_all_challenges, validate_flag

router = APIRouter()


class FlagSubmission(BaseModel):
    challenge_id: int
    flag: str = Field(..., min_length=1, max_length=200)


class FlagResponse(BaseModel):
    valid: bool
    message: str
    points: int


@router.get("/challenges")
def list_challenges():
    """Barcha CTF topshiriqlari (javoblar mijozga yuborilmaydi)."""
    return get_all_challenges()


@router.post("/validate", response_model=FlagResponse)
def submit_flag(submission: FlagSubmission):
    """
    Validate a submitted flag.
    The flag is checked server-side — the correct answer is never
    exposed to the frontend.
    """
    return validate_flag(submission.challenge_id, submission.flag)
