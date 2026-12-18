# Deploying `lpnu-next` to Google Cloud Run (`europe-central2`)

Production deployment runbook for the decoupled Lviv Polytechnic SSR portal on Google Cloud Run in **Warsaw (`europe-central2`)**.

## 1. Prerequisites

```powershell
gcloud auth login
gcloud config set project <YOUR_PROJECT_ID>
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
```

## 2. Local Container Verification

```powershell
docker build -t lpnu-next:local .
docker run --rm -p 8080:8080 -e CMS_PROVIDER=local lpnu-next:local
# Verify healthcheck in another shell:
curl.exe http://127.0.0.1:8080/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "lpnu-next",
  "cmsProvider": "local",
  "uptimeSeconds": 1.24,
  "timestamp": "2026-12-18T21:00:00.000Z"
}
```

## 3. Deploy to Cloud Run (`europe-central2`)

Deploy directly from source using the multi-stage `Dockerfile` (non-root `node` user, `PORT=8080`, `HOST=0.0.0.0`):

```powershell
gcloud run deploy lpnu-next `
  --source . `
  --region europe-central2 `
  --platform managed `
  --allow-unauthenticated `
  --port 8080 `
  --cpu 1 `
  --memory 512Mi `
  --min-instances 0 `
  --max-instances 10 `
  --set-env-vars "CMS_PROVIDER=local,SITE_URL=https://lpnu.ua"
```

> Replace `SITE_URL` with the actual Cloud Run service URL for staging demos so `canonical`, `hreflang`, `sitemap.xml`, and `llms.txt` match the deployed origin.

## 4. Post-Deploy Smoke Checks

```powershell
$URL = (gcloud run services describe lpnu-next --region europe-central2 --format="value(status.url)").Trim()
curl.exe -sS "$URL/api/health"
curl.exe -sSI "$URL/llms.txt"
curl.exe -sSI "$URL/api/v1/rag-feed.json"
curl.exe -sS "$URL/api/search.json?q=software&locale=en"
```

## 5. Optional Integrations

- **External Meilisearch:** Pass `MEILI_HOST`, `MEILI_API_KEY` (via Secret Manager `--set-secrets`), and `MEILI_INDEX=lpnu_portal`. If unset or unreachable, `/api/search.json` transparently falls back to the built-in typo-tolerant server index.
- **Headless CMS:** Set `CMS_PROVIDER=drupal11` or `CMS_PROVIDER=payload` alongside the matching `*_BASE_URL` and secret token.
- **Custom Domain:** Map via Cloud Run Domain Mappings or an external HTTPS Load Balancer / Cloudflare proxy (preserve `Strict-Transport-Security` and `CSP` headers).
