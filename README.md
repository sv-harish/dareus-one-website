# Dareus One Website

Premium, product-led three-page website for Dareus One.

Pages:

- Home
- Products
- Company

## Local Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

The production server uses Next.js App Router.

## Docker

Build the image:

```bash
docker build -t dareus-one-website .
```

Run it locally:

```bash
docker run --rm -p 8080:8080 dareus-one-website
```

Open `http://localhost:8080`.

## Google Cloud Run Deployment

Set your project and region:

```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set run/region YOUR_REGION
```

Build and submit the container:

```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/dareus-one-website
```

Deploy to Cloud Run:

```bash
gcloud run deploy dareus-one-website \
  --image gcr.io/YOUR_PROJECT_ID/dareus-one-website \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

Replace `YOUR_PROJECT_ID` and `YOUR_REGION` with the actual Google Cloud project and deployment region.

## Asset Placement

Logo assets live in:

```text
public/logos/
```

Expected files:

- `dareus-one-logo.svg`
- `suku-panda-logo.svg`
- `pagarkai-logo.svg`

The site uses the supplied logos and does not redesign brand marks.

## Environment Variables

No environment variables are required for this static marketing site.
