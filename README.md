# Healia

### Understand your hospital instructions. Know what comes next.

Healia helps patients make sense of discharge summaries, prescriptions and medical reports. It brings original documents, plain-language explanations and a personal care plan into one workspace, so patients can move from reading their papers to organising the instructions they contain.

Explanations are available in **English, Hindi and Bengali**, with the original wording and source page available for comparison.

## The patient experience

1. **Upload a document.** Add a PDF, JPG or PNG. Healia stores the original privately and starts extracting its instructions.
2. **Understand the instructions.** Read the source wording or request an explanation in your preferred language. Unclear or conflicting information is separated for clarification with your clinic.
3. **Build your care plan.** Compare an instruction with the original and choose whether to save it. Reading an explanation does not require adding it to the plan.
4. **Keep track of next steps.** View documented follow-up and test dates, mark tasks complete, and return to the original document whenever needed.

## Product features

- **A guided overview:** A recommended next action, recent documents, saved tasks and interactive instruction-status charts.
- **A private document library:** Authenticated uploads, source-page excerpts, original-file access and document activity history.
- **Multilingual explanations:** On-demand explanations in English, Hindi or Bengali, with checks for changed numbers, units and medicine names.
- **An optional care plan:** Saved instructions organised into appointments and tests, other instructions, and completed tasks.
- **Source checks:** Extracted wording is compared with the document. Detected conflicts and unverifiable instructions are blocked from the active plan.
- **Personal preferences:** Display name, explanation language and clinic contact details.
- **Responsive access:** Mobile and desktop layouts with email/password authentication and optional Google sign-in.

## How it works

PDF.js reads text from digital PDFs. Scanned pages and images pass through local English OCR using Tesseract. Gemini extracts structured instructions from the resulting text; the application then checks source quotations, page references, readability and potential conflicts.

Verified, non-conflicting instructions can be explained before they are saved. Adding an instruction to the care plan requires a separate confirmation against the source. Follow-ups and tests become dated tasks only when an explicit date is documented.

## Technology

- **Application:** Next.js App Router, React and TypeScript
- **Interface:** Tailwind CSS and Recharts
- **Authentication:** Better Auth
- **Database:** Neon PostgreSQL with Drizzle ORM
- **Document storage:** Cloudinary authenticated assets
- **AI:** Google Gemini
- **Document processing:** PDF.js, Tesseract.js and native canvas rendering

## Run locally

### Prerequisites

Use Node.js 22.18 or later and npm. The complete document workflow requires a Neon database, a Cloudinary environment and a Gemini API key with access to the configured model. Google OAuth credentials are optional.

### 1. Install dependencies

```sh
npm ci
```

### 2. Configure the environment

Create `.env.local` in the project root with the following variable names. Supply your own values for the empty fields; no credentials are included here.

```dotenv
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=
DATABASE_URL=
DATABASE_URL_DIRECT=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GEMINI_API_KEY=
GEMINI_MODEL=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
MAX_UPLOAD_SIZE_MB=10
MAX_PDF_PAGES=10
```

Use the Neon pooled connection for `DATABASE_URL`, retaining its SSL parameters. `DATABASE_URL_DIRECT` is optional; migrations use it when configured and otherwise use `DATABASE_URL`.

Generate an authentication secret locally:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Set `GEMINI_MODEL` to a model available to your API key that supports the application's JSON output requirements. Configure Cloudinary for authenticated raw uploads and private PDF delivery.

All `.env` variants, including `.env.example`, are ignored by Git. Keep actual credentials in local environment files or your deployment platform's secret configuration. Restart the application after changing them.

### 3. Apply migrations and start

```sh
npm run db:migrate
npm run dev
```

Open `http://localhost:3000`, create an account and choose your explanation language. Use synthetic documents when evaluating the application.

### Optional: Google sign-in

Configure a Google Web OAuth client and set both Google environment variables. For local development, use:

- Authorised origin: `http://localhost:3000`
- Redirect URI: `http://localhost:3000/api/auth/callback/google`

For an OAuth application in testing mode, add the intended users to its test-user list. Automatic linking between an existing email/password account and Google is disabled; existing users should use their original sign-in method.

## Project structure

```text
app/             Pages, layouts and API routes
components/      Landing page, authentication and workspace interfaces
lib/             Authentication, database access and document services
lib/workspace/   Storage, extraction, source checks and care-plan logic
drizzle/         Database migrations
docs/            Workspace configuration and deployment notes
public/          Public application assets
```

The patient workspace has four sections: **Overview**, **Documents**, **Care plan** and **Preferences**. Explanations live alongside the document they describe.

## Development and deployment

Run the application checks before deployment:

```sh
npm run lint
npm run typecheck
npm run build
```

Start the production build with:

```sh
npm start
```

After changing the database schema, run `npm run db:generate`, inspect the generated SQL, and apply it with `npm run db:migrate` against the intended database.

Production requires an HTTPS application origin in `BETTER_AUTH_URL` and a matching Google OAuth callback when Google sign-in is enabled. Install native dependencies for the deployment operating system. The host must support Node.js, PDF rendering, OCR, the configured upload size, and a request duration sufficient for processing and Gemini's 120-second timeout.

See [workspace configuration and deployment notes](docs/patient-workspace.md) for operational details. Test the complete authenticated upload, explanation and care-plan flow on the deployment host before release.

## Privacy and current scope

Document operations are authenticated and checked against the owning account. Original files use authenticated Cloudinary storage and short-lived signed download links. Document text is sent to Gemini for extraction and explanations; profiles and extracted instructions are stored in Neon. Provider credentials remain server-side.

Healia supports understanding and organising existing instructions. It does not diagnose conditions, prescribe treatment or replace a clinician's guidance. Source matching and conflict checks are automated safeguards, not clinical validation, and AI explanations can still contain errors.

The current implementation has these boundaries:

- OCR is configured for English; multilingual explanations do not imply multilingual scan recognition.
- Medication instructions do not become scheduled reminders. Dated tasks are limited to documented follow-ups and tests.
- Password reset and email verification are not enabled.
- Caregiver sharing, notification delivery and clinical-system integrations are not included.
- Evaluation should use synthetic data until privacy, clinical and deployment requirements for real-patient use have been assessed.
