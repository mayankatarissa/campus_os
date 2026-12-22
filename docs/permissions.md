# Role Permissions

Scope note: "own" means limited to the records tied to that user's login (their school, their classes, their children, etc.) — not the whole system.

## Super Admin
Platform-wide access across every organization and school.
- **View**: all organizations, schools, staff, students, billing, audit logs, support tickets.
- **Add**: new organizations, global settings/feature flags.
- **Edit**: billing/subscriptions, platform-wide defaults and branding rules.
- **Approve**: none (sits above approval workflows; can override if needed).

## Organization
Access across all campuses within their own organization only.
- **View**: all campuses, admins/principals, consolidated finance and reports for their organization.
- **Add**: new campuses under their organization, admin/principal accounts.
- **Edit**: shared branding, academic policy and templates for their campuses.
- **Approve**: admin/principal account access requests.

## Admin
Single-school operational access, for their own school only.
- **View**: admissions, staff directory, fee configuration, transport, timetable, notices.
- **Add**: new staff records, notices/events, transport routes.
- **Edit**: fee structure/instalments/concessions rules, timetable setup, staff records.
- **Approve**: admission applications, seat allocation.

## Principal
Academic oversight for their own school only.
- **View**: full student and teacher directory, attendance (all classes), exam schedules/results, fee collections, discipline cases.
- **Add**: discipline case logs.
- **Edit**: exam/result publishing status, fee concession/refund status.
- **Approve**: teacher leave requests, marks/result publishing, fee concessions/refunds, discipline case resolution.

## Teacher
Access limited to their own assigned classes and students only.
- **View**: their class rosters, their timetable, their students' attendance/homework/marks.
- **Add**: homework/assignments, class notes, exam marks (pending approval), leave applications.
- **Edit**: attendance for their own classes (same-day), their own assignments/notes before submission deadline.
- **Approve**: none (their marks/results go to Principal for approval).

## Parent
Access limited to their own child/children only.
- **View**: their child's attendance, fees, homework/assignments, results, transport tracking, messages.
- **Add**: messages to teachers/school office, online fee payments.
- **Edit**: none (view-only on academic records).
- **Approve**: none.

## Student
Access limited to their own records only.
- **View**: their own timetable, attendance, homework, results, fee dues, library loans.
- **Add**: homework submissions.
- **Edit**: none.
- **Approve**: none.