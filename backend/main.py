from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
import os
import json
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables from the .env next to this file
load_dotenv(Path(__file__).parent / ".env")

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
    client_name: str
    org_name: str
    service: str
    project_goal: str
    timeline: str
    client_type: str
    industry: str = "General Tech"
    audience: str = "Stakeholders"
    notes: str = "N/A"

@app.post("/api/generate")
async def generate_proposal(req: ProposalRequest):
    if not client:
        # Fallback to a template if no API key is set
        return {
            "proposalTitle": f"Digital Transformation for {req.org_name}",
            "executiveSummary": f"Strategic partnership for {req.org_name}.",
            "problemStatement": f"Addressing critical gaps in {req.project_goal}.",
            "proposedSolution": f"Innovative {req.service} tailored for {req.org_name}.",
            "keyDeliverables": ["Strategic Consulting", "Implementation Plan"],
            "whyWeXR": ["Expertise", "Proven Results"],
            "implementationPhases": [{"phase": "Phase 1", "title": "Setup", "description": "Initial workshop"}],
            "pricingItems": [{"item": "Professional Services", "description": "Consulting and development"}],
            "nextSteps": ["Formal review."],
            "closingStatement": "Forward together."
        }

    try:
        prompt = f"""You are a senior business proposal writer for WeXR Immersive Pvt. Ltd., 
        an AR/VR/AI immersive tech startup from India recognized by Startup India and MEITY Startup Hub.

        STRICT RULES — follow every single one:
        1. Mention {req.org_name} by name in EVERY section
        2. Reference specific {req.industry} pain points — not generic ones
        3. Every deliverable must be specific to {req.audience} and {req.service}
        4. Implementation phases must match {req.timeline}
        5. DO NOT write content that could apply to any other client — it must feel written ONLY for {req.org_name}
        6. DO NOT use the user's raw input as proposal content — rewrite it professionally
        7. Closing must address {req.client_name} directly
        
        IMPORTANT: The project_goal field ({req.project_goal}) is the client's raw internal note — DO NOT copy it into the proposal. 
        Rewrite it professionally in your own words based on the context.

        CLIENT:
        - Name: {req.client_name}
        - Organization: {req.org_name}
        - Type: {req.client_type}
        - Industry: {req.industry}
        - Service: {req.service}
        - Their Goal: {req.project_goal}
        - Audience: {req.audience}
        - Timeline: {req.timeline}
        - Notes: {req.notes}

        Return ONLY raw JSON, no markdown, no backticks:
        {{
          "proposalTitle": "specific title with {req.org_name}",
          "executiveSummary": "3 paragraphs — para1: {req.org_name}'s specific challenge, para2: WeXR's tailored solution, para3: expected outcomes for {req.audience}",
          "problemStatement": "2 paragraphs specific to {req.industry} and {req.org_name}'s real challenge",
          "proposedSolution": "3 paragraphs — exactly how WeXR will solve {req.org_name}'s problem using {req.service}",
          "keyDeliverables": [
            "specific item 1 for {req.org_name} and {req.audience}",
            "item 2",
            "item 3",
            "item 4",
            "item 5"
          ],
          "whyWeXR": [
            "reason 1 specific to {req.industry}",
            "reason 2 specific to {req.service}",
            "reason 3",
            "reason 4"
          ],
          "implementationPhases": [
            {{"phase": "Phase 1", "title": "Discovery", "description": "specific to {req.org_name}"}},
            {{"phase": "Phase 2", "title": "Development", "description": "specific to {req.org_name}"}},
            {{"phase": "Phase 3", "title": "Deployment", "description": "specific to {req.org_name}"}}
          ],
          "pricingItems": [
            {{"item": "Component 1", "description": "specific to {req.service}"}},
            {{"item": "Component 2", "description": "specific to {req.service}"}},
            {{"item": "Component 3", "description": "specific to {req.service}"}},
            {{"item": "Component 4", "description": "specific to {req.service}"}}
          ],
          "nextSteps": [
            "Action item 1 mentioning {req.org_name} and {req.client_name}",
            "Action item 2",
            "Action item 3"
          ],
          "closingStatement": "Warm closing addressing {req.client_name} and {req.org_name} directly"
        }}"""

        # Call Gemini with increased token limit to prevent truncation
        try:
            response = client.models.generate_content(
                model="gemini-2.0-flash",
                contents=prompt,
                config={
                    "max_output_tokens": 4096,
                    "temperature": 0.7,
                }
            )
        except Exception as api_err:
            print(f"Gemini API Error: {str(api_err)}")
            raise HTTPException(
                status_code=500, 
                detail=f"Gemini API call failed: {str(api_err)}"
            )
        
        raw_text = response.text
        print(f"AI Raw Response: {raw_text}")
        
        # Strip markdown fences
        clean_json = raw_text.replace("```json", "").replace("```", "").strip()
        
        # Check for empty response
        if not clean_json:
            raise HTTPException(
                status_code=500, 
                detail="Gemini returned an empty response. Please try again."
            )
        
        # Extract JSON object
        if "{" in clean_json and "}" in clean_json:
            start_idx = clean_json.find("{")
            end_idx = clean_json.rfind("}") + 1
            clean_json = clean_json[start_idx:end_idx]
        
        # Check if JSON is complete (ends with closing brace)
        if not clean_json.rstrip().endswith("}"):
            raise HTTPException(
                status_code=500, 
                detail="Gemini returned incomplete response. Please try again."
            )

        # Safe JSON parse
        try:
            return json.loads(clean_json)
        except json.JSONDecodeError as parse_err:
            print(f"JSON Parse Error: {str(parse_err)}")
            raise HTTPException(
                status_code=500, 
                detail=f"Failed to parse AI response: {str(parse_err)}"
            )

    except HTTPException:
        raise
    except Exception as e:
        print(f"AI Generation Error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
