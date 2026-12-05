# सेवासाथी (SewaSathi) prototype

Browser -> FastAPI (Cloud Run) -> Gemini API -> tool `get_procedures()` reads procedures.json

## Run locally
    pip install -r requirements.txt
    export GEMINI_API_KEY=your_key          # Windows PowerShell: $env:GEMINI_API_KEY="your_key"
    export GEMINI_MODEL=<current Flash model from AI Studio>   # only if the default errors
    uvicorn main:app --reload --port 8080
Open http://localhost:8080 (mic works on localhost and https only; use Chrome).

## Deploy to Cloud Run
    gcloud run deploy sewasathi --source . --region us-central1 --allow-unauthenticated \
      --max-instances 3 --set-env-vars GEMINI_API_KEY=your_key,GEMINI_MODEL=<model>
If the first deploy fails on permissions, grant roles/artifactregistry.admin and the Cloud Build roles
(the deck's "IAM traps" slide). For anything beyond the demo, move the key to Secret Manager.

## Before the demo
- Fill `source_url` in procedures.json with official page URLs (left empty, nothing invented).
- Verify fees/times against official sources, especially records 5-8.
- Test: citizenship routes, birth registration after 35 days, death abroad, and a passport question (should refuse).
