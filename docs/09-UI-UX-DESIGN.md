# SmartApply AI — UI/UX Design Plan

## 1. Design goals and product boundaries

Design a calm, professional workspace that helps an individual job seeker move from a resume to role-specific preparation and application tracking. Prioritize legibility, predictable navigation, accessible forms, clear AI limitations, and useful recovery from upload or provider errors.

The interface follows the React, Vite, TypeScript, and Tailwind CSS frontend. A chart library may be selected during implementation for the dashboard status summary, with an accessible text equivalent. This plan does not add product scope: no reminders, OCR, scraping, auto-apply, multiple resumes, advanced interview coaching, answer scoring, calendar, team, or advanced analytics.

### Phase 2A design checklist

| Page | Main job | Design section |
|---|---|---|
| Login and Register | Safe account entry with accurate beta/privacy expectations | 3.1–3.2 |
| Dashboard | Explain progress and one useful next action | 3.3 |
| Resume | Upload, replace, review analysis, or delete one PDF | 3.4–3.5 |
| Jobs and Applications | Save roles separately from roles the user has applied to | 3.6 and 3.9 |
| Job Match | Compare current resume and role; show advisory strengths/gaps/suggestions | 3.7 |
| Interview Preparation | Generate and replace role-specific practice questions | 3.8 |
| Profile and Settings | Explain privacy, logout, and account deletion | 3.10 |

Design sign-off rules: every page has a primary action, mobile layout, keyboard path, and loading/empty/error/success states. AI pages also have stale-state handling and an advisory notice. No page suggests that the app submits applications or sends reminders.

## 2. Information architecture and navigation

### Primary navigation

- **Dashboard** — activity summary and entry points.
- **Resume** — single active resume, upload/replace/delete and analysis.
- **Jobs** — saved roles, match results and tracked application links.
- **Applications** — tracked applications and status filtering.
- **Profile & settings** — account details, privacy information, resume/account deletion, and logout.

Interview preparation is reached from a job’s detail/match view and is also linked from the application detail when a job is tracked. It is not a separate top-level destination because practice is tied to a specific saved job.

```mermaid
flowchart LR
  App[Authenticated app shell] --> Dash[Dashboard]
  App --> Resume[Resume management]
  Resume --> Analysis[Resume analysis]
  App --> Jobs[Job management]
  Jobs --> Match[Job description and resume matching]
  Jobs --> Interview[Interview preparation]
  Jobs --> AppDetail[Application details]
  App --> Applications[Applications list]
  Applications --> AppDetail
  App --> Settings[Profile and settings]
  Public[Public auth layout] --> Login[Login]
  Public --> Register[Register]
```

### Sidebar and header

**Desktop sidebar:** fixed-width (about 240 px) left rail with wordmark, primary navigation, compact active indicator, and user/profile entry at the bottom. Keep labels visible; icons are supplementary. Sidebar may collapse only when the viewport is too narrow for the full layout, and the collapsed state must retain accessible names.

**Header:** page title/breadcrumb at left; on the right show a small account menu with profile/settings and logout. Avoid notification bells, global search, or reminder controls because those are outside MVP. On detail pages, breadcrumbs lead back to the relevant list.

**Tablet:** sidebar becomes a compact rail or an explicit collapsible drawer; keep current location and account entry discoverable. Header remains one row where space allows.

**Mobile:** use a top bar with wordmark and menu button, and a navigation drawer containing the same destinations. Close the drawer after navigation. Keep page actions in the content header or a clearly labeled bottom action area; avoid a dense desktop table.

## 3. Screen plans

### 3.1 Login

**Purpose:** let an existing user enter their private workspace.

**Layout and components:** centered, narrow authentication card on a quiet neutral background; product wordmark and short purpose statement; labeled email and password inputs; password visibility toggle; primary “Log in” button; link to Register; small note that password reset and email verification are unavailable in the limited beta.

**Actions:** submit credentials, reveal/hide password, navigate to Register. No “Forgot password?” link or verification-resend action.

**States:** loading disables submit and announces progress; empty state is the initial form; success routes to Dashboard; error appears in an accessible alert with generic invalid-credentials wording, retaining email but clearing password. Network errors have a retry path.

**Responsive:** single-column card with comfortable margins on desktop/tablet; full-width card with 16–20 px side gutters on mobile; input and button controls at least 44 px high.

### 3.2 Register

**Purpose:** create an account while setting accurate expectations about beta account recovery.

**Layout and components:** same auth layout as Login; display name (optional), email, password and confirmation; password requirements beside/under the field; concise privacy/AI processing link or disclosure; explicit notice that email verification and password reset are not included in the limited beta.

**Actions:** create account, reveal/hide password, go to Login. Do not show email verification steps or promise account recovery.

**States:** inline required/format/password validation; submit loading; success routes to Dashboard; duplicate email and service errors use safe, actionable messages without exposing internal details.

**Responsive:** same auth card behavior as Login; stack all inputs and keep disclosure readable without horizontal scrolling.

### 3.3 Dashboard

**Purpose:** show the user’s search status and guide the next useful action without suggesting an action is automated.

**Layout and sections:** page heading and brief welcome; compact metric cards for saved jobs, tracked applications, interviewing, and offers; a simple Recharts status breakdown for tracked applications; a recent saved jobs/applications list; clear primary links to add a job or manage the resume. Label tracked application counts separately from saved job counts.

**Components:** metric cards, status chart with adjacent text summary/table for accessibility, recent-item rows, status badges, empty-state panel, buttons.

**Actions:** open Resume, add a saved job, open a job/application, navigate by status summary. A next-action date may be shown as a date on its application; never label it as a scheduled reminder.

**States:** loading skeletons; first-use empty state with “Upload resume” and “Add a job” routes; success shows counts and recent records; errors show a retry action and preserve navigation. If there are saved jobs but no tracked applications, explain the distinction.

**Responsive:** desktop uses a card grid and two-column lower section; tablet uses two metric columns; mobile stacks metrics and content, replaces dense lists with readable cards, and keeps chart labels visible.

### 3.4 Resume Management

**Purpose:** manage the one active PDF resume and its processing state.

**Layout and sections:** heading and short privacy/file note; upload/replacement panel; current resume card with sanitized filename, upload date and size; actions for view analysis, replace and delete. State the PDF-only, 5 MB maximum, and no-OCR limits before file selection.

**Components:** file picker/drop target (drop is optional), file metadata row, upload progress, confirmation dialog for replacement/deletion, status banner.

**Actions:** select/upload a PDF; replace current resume; open Resume Analysis; delete resume. Replacing a resume clearly explains that existing analysis/match/question outputs based on the old resume become stale.

**States:** initial empty state explains accepted PDF constraints; loading/progress during upload/extraction; success shows saved file and analysis availability; errors distinguish too large, unsupported type, malformed PDF, empty PDF, and text extraction failure. State plainly that scanned PDFs requiring OCR are not supported. Keep the selected file on retryable network/provider failures where browser behavior allows.

**Responsive:** desktop shows upload panel beside or above resume card; tablet stacks panels; mobile uses full-width file button and a compact file card, with destructive actions separated from primary actions.

### 3.5 Resume Analysis

**Purpose:** help the user inspect a concise, fallible AI summary of their current resume.

**Layout and sections:** breadcrumb to Resume; heading with resume filename and analysis timestamp; visible “AI-generated; review for accuracy” notice; summary section; strengths and gaps in separate labeled lists; reanalyze action. Do not show raw extracted text by default.

**Components:** summary panel, strengths/gaps lists, freshness badge, timestamp, analyze/retry button, accessible status/error message.

**Actions:** request or rerun analysis; navigate back to resume management; replace resume. Rerunning follows the shared AI request limits and progress behavior.

**States:** no resume prompts upload; not-yet-analyzed prompts analysis; loading shows progress without fabricating output; success shows validated result; provider/invalid-output errors explain that no result was saved and allow a user-initiated retry. If the resume source version differs, prominently mark the prior analysis “Stale — based on an earlier resume” and do not style it as current; provide analyze-current-resume action.

**Responsive:** desktop may place summary above two columns for strengths/gaps; tablet retains two columns only if readable; mobile stacks sections in reading order.

### 3.6 Job Management

**Purpose:** add and organize manually saved job descriptions, distinguishing them from applied/tracked roles.

**Layout and sections:** title and “Add job” action; list with company, role, updated date, match availability/freshness, and whether an application is being tracked; optional simple filters for tracked status. Job cards/table rows lead to job details. Add/edit form includes company, role, description and optional source URL.

**Components:** job form, text area, URL field, job list/card, tracked-status badge, stale-match indicator, empty state, delete confirmation.

**Actions:** create/edit/delete saved job; open match; start application tracking after the user has applied. Saving a role alone does not create an application. Deleting a job also deletes its linked tracked application, with this consequence disclosed in confirmation.

**States:** empty state offers manual job entry; loading list/form; success confirmation after save; validation errors next to fields; API errors safely surfaced. Empty or invalid description is blocked before match; stale AI output is labeled and not shown as current.

**Responsive:** desktop table/list with clear columns; tablet trims secondary metadata; mobile uses stacked job cards and a full-screen or dedicated form view with sticky save action.

### 3.7 Job Description and Resume Matching

**Purpose:** compare the current resume with one saved job and surface strengths, gaps and preparation suggestions.

**Layout and sections:** job header (company/role); resume source indicator; a compact job description section (collapsible on mobile); primary “Analyze match” action; results grouped into strengths, gaps and suggestions; AI/fallibility notice and result timestamp.

**Components:** job summary card, source-version freshness badge, grouped result panels, request progress, retry action, link to Interview Preparation, “Start tracking application” action with clear “only if you have applied” copy.

**Actions:** request match, retry after failure, edit job description, open current resume, start tracked application. User can inspect role details without generating AI.

**States:** no resume prompts resume upload; no match prompts generation; loading indicates analysis in progress; success shows validated feedback; error preserves job content and supports a new request within limits. If resume or job description changes, mark prior result stale and suppress current-result styling/content until recomputed. Never present match feedback as a hiring prediction.

**Responsive:** desktop can show job context beside match panels; tablet stacks context and results; mobile uses sequential sections, concise labels, and avoids side-by-side comparison columns.

### 3.8 Interview Preparation

**Purpose:** let the user practice role-specific interview questions generated from the current resume and saved job.

**Layout and sections:** breadcrumb/job identity; resume source and freshness; brief AI limitation notice; question list with clear numbering and generous line height; “Generate questions” or “Regenerate questions” action.

**Components:** question cards/list, freshness badge, loading indicator, provider error alert, regeneration button.

**Actions:** generate questions, regenerate (replaces the prior result), return to job/match or application. No answer editor, answer scoring, feedback workflow, timer or coaching mode in MVP.

**States:** missing resume or job offers navigation to resolve it; loading communicates generation; success displays current validated questions; failure keeps the user on the page with retry; stale results are labeled as stale and not displayed as current. Regeneration confirmation may briefly explain that it replaces the prior set, but do not add a history feature.

**Responsive:** desktop shows a readable single content column; tablet same; mobile uses full-width question cards and a prominent accessible regenerate control.

### 3.9 Application Details

**Purpose:** track the progress of an application that the user has actually submitted.

**Layout and sections:** company/role header with link to saved job; current status; applied date; editable notes and optional next-action date; status update control; links to match and interview preparation. Clearly state that next-action date is a record only and no reminder will be sent.

**Components:** status badge/select or transition menu, applied date display, date input, notes field, save feedback, job summary, confirmation for terminal status updates where useful.

**Actions:** update status according to allowed transitions; edit notes and `nextActionAt`; open job/match/interview practice. `appliedAt` is set when tracking begins (selected date or today) and remains unchanged on later status changes. Terminal states (`offer`, `rejected`, `withdrawn`) cannot transition further in MVP.

**States:** loading detail; missing/not-owned record uses a generic not-found screen; saving shows progress and success; invalid status transition is explained without discarding notes; network errors preserve local edits. No reminder scheduling or notification state is shown.

**Responsive:** desktop can use a main content column plus compact job summary; tablet stacks when needed; mobile stacks all fields and uses full-width controls.

### 3.10 User Profile and Settings

**Purpose:** show basic account details and provide privacy/account controls.

**Layout and sections:** profile heading with email and optional display name; privacy/AI processing information link or concise disclosure; account actions section with logout, resume deletion route, and account deletion. Password reset and email verification are explicitly absent in limited beta. Avoid implying that editing a profile includes email verification.

**Components:** read-only/editable display-name field if supported, account information panel, destructive-action section, confirmation modal, deletion status banner, logout button.

**Actions:** edit optional display name if supported by account model; logout; delete resume; request account deletion. Deletion confirmation describes removal of resume, jobs, applications and account data, and explains that encrypted backups age out under the published retention policy. Do not invent a retention duration before one is approved.

**States:** loading profile; normal state; save success/error; account deletion shows pending while private-file cleanup retries and complete only after cleanup succeeds. During pending deletion, normal workspace actions are blocked; logout and deletion-status retrieval remain available. If the session expires, Login is shown, with no password-reset promise.

**Responsive:** desktop uses separate account and privacy panels; tablet stacks panels; mobile uses grouped sections and a full-width destructive confirmation with clear cancel/confirm actions.

## 4. Reusable component inventory

- **App shell:** `AppSidebar`, `MobileNavDrawer`, `AppHeader`, `Breadcrumbs`, `PageTitle`, `UserMenu`.
- **Navigation and feedback:** `NavLink`, `StatusBadge`, `FreshnessBadge`, `Alert`, `Toast` (nonessential confirmations only), `InlineFieldError`, `LoadingSkeleton`, `EmptyState`, `NotFoundState`.
- **Forms:** `TextField`, `PasswordField`, `TextArea`, `DateField`, `SelectField`, `FileUploadField`, `FormActions`, `ConfirmDialog`.
- **Product panels:** `MetricCard`, `JobCard`, `ApplicationRow`, `ResumeCard`, `AnalysisSection`, `QuestionCard`, `AiDisclosure`, `DateOnlyNote`.
- **Data display:** `StatusSummaryChart` (Recharts), accessible textual chart summary, responsive list/table wrapper, pagination controls only where list pagination is implemented.

Components must expose labels and errors programmatically, support keyboard use, avoid relying on color alone, and provide visible focus. Keep shared primitives small; domain-specific panels may compose them.

## 5. Visual system

### Color palette

Use a neutral canvas with a restrained indigo/blue brand accent and semantic colors for state. Suggested initial tokens (verify contrast in implementation):

| Token | Suggested value | Use |
|---|---:|---|
| `canvas` | `#F8FAFC` | Main app background |
| `surface` | `#FFFFFF` | Cards, sidebar and forms |
| `ink` | `#172033` | Primary text |
| `muted` | `#5B6578` | Supporting text |
| `line` | `#DCE2EA` | Borders and dividers |
| `brand` | `#4338CA` | Primary action and active navigation |
| `brand-hover` | `#3730A3` | Primary hover/focus treatment |
| `success` | `#137A54` | Completed/offer success state |
| `warning` | `#9A5B00` | Stale result or attention state |
| `danger` | `#B42332` | Destructive actions and errors |
| `info` | `#1769AA` | Neutral information |

Pair semantic color with text, icon shape, and accessible status labels. Keep page surfaces mostly white/neutral; avoid gradients and multiple competing accent colors. Check text/background contrast against WCAG AA during implementation.

### Typography

Use a system sans-serif stack for a fast, readable interface. Use one family and a small type scale: page title 28–32 px desktop / 24–28 px mobile; section title 18–22 px; body 14–16 px; helper/meta 12–14 px. Body line-height around 1.5; question and resume-analysis content should favor comfortable line lengths. Use weight and spacing, not all-caps, to create hierarchy.

### Spacing, shape and layout

- Base spacing unit: 4 px; common gaps 8, 12, 16, 24, 32 px.
- Main content max width about 1200 px; readable long text column around 720–800 px.
- Card padding 20–24 px desktop and 16 px mobile; consistent 1 px borders and 8–12 px corner radius.
- Button and input height at least 44 px; clear focus ring; avoid icon-only controls unless they have an accessible name and tooltip.
- Use a 12-column desktop grid where useful; collapse to two columns on tablet and one on mobile. Maintain a consistent left edge for page title and content.
- Keep destructive controls visually separate and require confirmation for irreversible deletion.

### Design principles

1. **One clear primary action per screen.** Secondary actions remain visually quieter.
2. **Show source and freshness.** AI output is labeled and tied to current resume/job inputs; stale output is unmistakably stale and never presented as current.
3. **Explain the next step.** Empty and error states offer one useful route forward.
4. **Make saved jobs and applications distinct.** Saving a job is not the same as applying.
5. **Respect personal data.** Avoid showing full resume text by default; explain third-party AI processing and deletion behavior.
6. **Use plain, non-promissory language.** AI provides suggestions, not guarantees; next-action dates do not trigger reminders.
7. **Prefer stable layouts.** Use restrained transitions only for drawer/modal and state changes; respect reduced-motion preferences.

## 6. Accessibility and interaction standards

- Target WCAG 2.2 AA as the implementation goal; verify contrast, keyboard operation, focus order, visible focus, semantic headings, labels and error association.
- Announce asynchronous upload/AI/save states using appropriate live regions without repeatedly interrupting screen readers.
- Ensure status charts have a text equivalent and are not the only way to understand counts.
- Use native or well-labeled controls for dates, file upload and status changes. Do not communicate stale/error/success only by color.
- Keep focus inside confirmation dialogs while open, return focus to the invoking control on close, and require deliberate confirmation for account/resume deletion.
- Preserve typed form content through recoverable network/provider failures; identify the field and correction for validation errors.
- Support browser zoom and narrow viewport reflow without horizontal scrolling for primary workflows.

## 7. Shared state and content rules

- **Loading:** disable duplicate submission where appropriate, retain form values, and describe the operation (for example, “Analyzing resume…”).
- **Empty:** say what is missing and provide the relevant action (upload resume, add job, start tracking after applying).
- **Success:** confirm the saved action and show the resulting current state; avoid celebratory animation.
- **Error:** use the API’s safe message, offer retry only when useful, and never show provider payloads or technical stack details.
- **Stale:** label the source mismatch, hide/visually de-emphasize prior result so it cannot be mistaken as current, and offer recomputation.
- **Deletion pending:** explicitly state cleanup is still in progress and normal use is unavailable; report completion only when private-file cleanup has succeeded.

## 8. Implementation handoff notes

This is a design plan, not a component implementation. Build the shell and shared states first, then deliver the core vertical flow: auth → resume upload/analysis → saved job/match → tracked application → interview questions. Confirm exact content, file extraction messages, chart breakdown, breakpoints and contrast in design review/usability checks before broad release. Keep all visual decisions within the approved frontend stack and existing modular-monolith architecture.
