from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
import os
import json
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure new Gemini SDK
GENAI_API_KEY = os.getenv("GEMINI_API_KEY")
client = None
if GENAI_API_KEY:
    client = genai.Client(api_key=GENAI_API_KEY)

app = FastAPI(title="WeXR AI Proposal Engine")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ProposalRequest(BaseModel):
    clientName: str
    organization: str
    service: str
    goals: str
    timeline: str
    clientType: str

@app.post("/api/generate")
async def generate_proposal(req: ProposalRequest):
    if not client:
        # Fallback to a template if no API key is set
        return {
            "executiveSummary": f"Strategic partnership for {req.organization}.",
            "problemStatement": f"Addressing critical gaps in {req.goals}.",
            "proposedSolution": f"Deploying custom {req.service} within {req.timeline}.",
            "keyDeliverables": ["Deliverable 1", "Deliverable 2"],
            "whyWeXR": "Market leaders in immersive technology.",
            "implementationPlan": [{"phase": "P1", "details": "Discovery"}],
            "nextSteps": "Formal review.",
            "closingStatement": "Forward together."
        }

    try:
        prompt = f"""
        You are a highly professional Business Strategy Consultant at WeXR Immersive Technology Pvt. Ltd.
        Generate a detailed project proposal for:
        - Client Name: {req.clientName}
        - Organization: {req.organization}
        - Service: {req.service}
        - Goals: {req.goals}
        - Timeline: {req.timeline}
        - Industry/Client Type: {req.clientType}

        Return the response as a valid JSON object with the following fields:
        "executiveSummary": (professional summary)
        "problemStatement": (the challenge the organization is facing)
        "proposedSolution": (how WeXR's immersive tech solves it)
        "keyDeliverables": (array of 4-5 specific tech deliverables)
        "whyWeXR": (unique selling points including AI & Immersive capabilities)
        "implementationPlan": (array of objects with "phase" and "details")
        "nextSteps": (call to action)
        "closingStatement": (inspirational closing)

        Strictly return ONLY JSON.
        """

        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt
        )
        
        raw_text = response.text
        print(f"AI Raw Response: {raw_text}")
        
        clean_json = raw_text.replace("```json", "").replace("```", "").strip()
        if "{" in clean_json and "}" in clean_json:
            start_idx = clean_json.find("{")
            end_idx = clean_json.rfind("}") + 1
            clean_json = clean_json[start_idx:end_idx]

        return json.loads(clean_json)

    except Exception as e:
        print(f"AI Generation Error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
