
import os
import json
from dotenv import load_dotenv
from groq import Groq
from app.schemas.analysis import Requirement, Clarification

load_dotenv()


def get_groq_client():
    """Create and return a Groq client."""
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise ValueError("GROQ_API_KEY is not configured.")

    return Groq(api_key=api_key)


def analyze_requirements(brief: dict) -> list[Requirement]:
    """Analyze a project brief and extract software requirements."""

    client = get_groq_client()

    prompt = f"""
You are an expert software requirements analyst.

Analyze this project brief:

{json.dumps(brief, indent=2)}

Extract clear, specific software requirements.

For each requirement:
- id: unique string such as r1, r2, r3
- status: confirmed, unclear, or missing
- title: short requirement title
- original: relevant text from the brief
- extracted: concise, specific interpretation
- confidence: number between 0 and 100

Rules:
- Identify genuinely unclear or missing details.
- Do not assume unspecified features are confirmed.
- Do not invent requirements.
- Keep each extracted description concise.
- Include all important requirements from the brief.
- Return a JSON object with a top-level "requirements" array.
"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=[
            {"role": "user", "content": prompt}
        ],
        response_format={
            "type": "json_schema",
            "json_schema": {
                "name": "requirements_response",
                "strict": True,
                "schema": {
                    "type": "object",
                    "properties": {
                        "requirements": {
                            "type": "array",
                            "items": {
                                "type": "object",
                                "properties": {
                                    "id": {"type": "string"},
                                    "status": {
                                        "type": "string",
                                        "enum": [
                                            "confirmed",
                                            "unclear",
                                            "missing"
                                        ]
                                    },
                                    "title": {"type": "string"},
                                    "original": {"type": "string"},
                                    "extracted": {"type": "string"},
                                    "confidence": {"type": "number"}
                                },
                                "required": [
                                    "id",
                                    "status",
                                    "title",
                                    "original",
                                    "extracted",
                                    "confidence"
                                ],
                                "additionalProperties": False
                            }
                        }
                    },
                    "required": ["requirements"],
                    "additionalProperties": False
                }
            }
        },
        temperature=0.2,
        max_completion_tokens=8192,
        reasoning_effort="low"
    )

    content = response.choices[0].message.content

    if not content:
        raise ValueError("Groq returned an empty analysis response.")

    result = json.loads(content)

    return [
        Requirement(**item)
        for item in result.get("requirements", [])
    ]


def generate_clarifications(
    requirements: list[Requirement]
) -> list[Clarification]:
    """Generate useful AI clarification questions."""

    client = get_groq_client()

    requirements_data = [
        item.model_dump() for item in requirements
    ]

    prompt = f"""
You are an expert software requirements clarification specialist.

Review these project requirements:

{json.dumps(requirements_data, indent=2)}

Generate 2 to 4 useful clarification questions.

Rules:
- Prioritize unclear and missing requirements.
- Also identify important implementation details that are not specified.
- Questions must be relevant to this particular project.
- Avoid asking about information already clearly specified.
- Do not invent answers.
- Ask simple, specific questions that a client can answer.
- Give each question a unique ID such as c1, c2, c3.
- Set every answer to an empty string.
- Return between 2 and 4 questions.
- Never return blank questions.

Return only valid JSON:
{{
    "clarifications": [
        {{
            "id": "c1",
            "question": "What notification methods should customers receive for appointment confirmations?",
            "answer": ""
        }}
    ]
}}
"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=[
            {"role": "user", "content": prompt}
        ],
        response_format={"type": "json_object"},
        temperature=0.3
    )

    result = json.loads(response.choices[0].message.content)

    questions = result.get("clarifications", [])

    valid_questions = [
        Clarification(**item)
        for item in questions
        if isinstance(item.get("question"), str)
        and item["question"].strip()
    ]

    if not valid_questions:
        raise ValueError(
            "AI did not generate any valid clarification questions. Please try again."
        )

    return valid_questions


def reanalyze_requirements(
    requirements: list[Requirement],
    clarifications: list[Clarification]
) -> list[Requirement]:
    """Update requirements using the client's clarification answers."""

    client = get_groq_client()

    requirements_data = [
        item.model_dump() for item in requirements
    ]

    clarifications_data = [
        item.model_dump() for item in clarifications
    ]

    prompt = f"""
You are an expert software requirements analyst.

Review the existing requirements and the client's clarification answers.

Existing requirements:
{json.dumps(requirements_data, indent=2)}

Clarification questions and answers:
{json.dumps(clarifications_data, indent=2)}

Update the requirements based on the answers.

Rules:
- Keep useful existing requirements.
- Use clarification answers to improve unclear requirements.
- Change missing requirements to confirmed when sufficient information is provided.
- Do not invent information.
- Preserve requirement IDs where possible.
- Use status: confirmed, unclear, or missing.
- Set confidence between 0 and 100.

Return only valid JSON:
{{
    "requirements": [
        {{
            "id": "r1",
            "status": "confirmed",
            "title": "User Login",
            "original": "Users can log in",
            "extracted": "The system must support secure user login.",
            "confidence": 95
        }}
    ]
}}
"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=[
            {"role": "user", "content": prompt}
        ],
        response_format={"type": "json_object"},
        temperature=0.2
    )

    result = json.loads(response.choices[0].message.content)

    return [
        Requirement(**item)
        for item in result.get("requirements", [])
    ]
