# BoliQuote Pro

A React + Vite quotation application for Indian local businesses, with English, Marathi and Hindi interfaces, multilingual quotation documents, optional cloud storage and Razorpay **Test Mode** billing. No production release is authorized. Phase 4C operational readiness remains PARTIAL; see [product status](docs/PRODUCT_STATUS.md).

## Run locally

```sh
npm install
npm run dev
```

Open the address printed by Vite, normally `http://localhost:5173/`. Build locally with `npm run build`; inspect with `npm run preview`. These commands do not deploy. Configure the existing public frontend variables using [SETUP.md](docs/SETUP.md). Server keys and Razorpay secrets must never use `VITE_` variables or enter browser code.

## Connected user journey

Welcome → Sign Up or Login → **Local Editor** → optional Business Setup → eligible cloud/Pro features.

Ordinary successful sign-in and confirmation callbacks open `#/local`. A protected deep link retains a strictly allowlisted internal return, such as `#/business` or `#/admin`. Returning users can use the editor without repeating onboarding. Registration still uses Supabase email confirmation; password reset still requires a genuine recovery event.

| Route | Purpose |
|---|---|
| `#/` | Welcome, language selection, sign-up/login and guest-editor entry |
| `#/login`, `#/signup`, `#/forgot` | Stable authentication/recovery screens |
| `#/local` | Public preview-only device editor, automatic draft recovery, legacy device history and local profile |
| `#/business` | Optional authenticated creation or full existing profile/logo settings |
| `#/app`, `#/quotations` | Authenticated cloud overview/history |
| `#/cloud-editor`, `#/customers`, `#/import` | Cloud draft recovery/editor, customer tools and explicit local-record import |
| `#/pro` | Server-reported feature access and explicit trial decision |
| `#/pricing`, `#/billing` | Pricing explanation and authenticated Test Mode billing |
| `#/account`, `#/help` | Preferences/password settings and data/sharing guidance |
| `#/admin` | Separate operator dashboard protected by server role and MFA AAL2 |

Business setup is optional for the device editor. Creating a business starts on Free; it does not start a trial or payment. Trial acceptance remains explicit. Subscription, quota and trial authority stays in the existing server/database implementation. The UI never grants Pro from localStorage or a URL parameter.

## Device and cloud data

The device editor preserves `boliquote-draft`, `boliquote-saved` and `boliquote-profile`. These belong to this browser storage, not the signed-in identity. Anyone using the same browser profile may reopen them; the UI shows this shared-browser warning. Signing in/out does not silently upload, delete or attribute these records to a cloud account. Clearing browser data removes local records; keep exported PDFs/backups separately.

The Device Editor is **preview-only**: create/edit quotation details and use Preview quotation or the live preview. Save Quotation, Download PDF and WhatsApp Share are not available from this workspace, including alternate local toolbars. Automatic editing-draft persistence and existing saved local records remain available. The application also guards the removed device action handlers. This does not prevent browser printing/screenshots and is not a substitute for server authorization.

Cloud quotations use authenticated business membership and existing RLS controls. Cloud drafts are scoped by user/business. Direct cloud-editor refresh offers explicit recovery rather than overwriting a stored draft with an empty quotation. Local import retains preview, backup, confirmation, duplicate detection and per-record retry. Backend quotas apply to new cloud creations/imports.

## Quotations and documents

Both editors include business/customer details, line items, quantities/rates, discount, GST, automatic totals and preview. The authorized cloud workspace additionally retains quotation saving, PDF export and WhatsApp sharing; the Device Editor does not expose those actions. App language is independent of document language. Document modes are English, Marathi, Hindi, Marathi–English and Hindi–English; customer-authored content is never automatically translated. Classic, Modern and Minimal templates retain identical calculations.

PDF generation uses bundled Noto Sans Devanagari fonts and captures the document to preserve shaping. PDFs contain rasterized pages. Long documents split across A4 pages where possible; browser canvas limits still apply. WhatsApp opens an encoded text summary; attach the downloaded PDF yourself. The application does not automatically attach a PDF or send a message.

## Local verification

```sh
npm test
npm run test:browser
npm run test:browser:premium
npm run test:browser:billing
npm run test:browser:journey
npm run build
```

The journey suite runs actual Workspace with intercepted fixture Auth/database requests on its isolated Vite port. Premium/billing suites use local fixtures/mocks. These do not prove fresh hosted authentication, RLS, MFA or real checkout. Do not run configured hosted/integration suites or `verify:release` without reviewing their fixture/provider effects and obtaining required staging approval. Local suites send no email, real WhatsApp message, subscription or payment.

The existing JSX architecture is retained instead of adding an unrelated TypeScript migration. Translation keys are generated in `src/i18n/keys.d.ts` from curated catalogs. New UI/routing reuses verified services rather than replacing billing or quotation logic.

## Audit and evidence

- [UI route/component audit](docs/UI_AUDIT_AND_FLOW.md)
- [UI acceptance and screenshots](docs/UI_ACCEPTANCE_REPORT.md)
- [Setup/deployment configuration](docs/SETUP.md)
- [Product/operational limitations](docs/PRODUCT_STATUS.md)

Before/after screenshots are generated under ignored `test-results/ui-before/` and `test-results/ui-after/`. Actual executed results and blocked hosted checks belong in the acceptance report. No production deployment, paid upgrade or Razorpay Live Mode is included in this UI increment.
