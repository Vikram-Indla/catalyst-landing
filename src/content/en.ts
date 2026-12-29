/**
 * English page copy. `ar.ts` holds the same keys in Arabic; the type below keeps them in step.
 * Plans and prices are NOT here: they live in `plans.ts`.
 */
export const en = {
  meta: {
    title: "Catalyst: work and strategy management",
    description:
      "Catalyst brings strategy, projects, delivery and governance into one workspace, in Arabic and English.",
  },
  nav: {
    label: "Main",
    modules: "Modules",
    strata: "STRATA",
    flow: "How it flows",
    more: "More in Catalyst",
    security: "Security",
    plans: "Plans",
    questions: "Questions",
    signIn: "Sign in",
    requestAccess: "Request access",
    skip: "Skip to content",
    menu: "Menu",
    close: "Close menu",
    language: "العربية",
    languageLabel: "Switch to Arabic",
    themeDark: "Use dark theme",
    themeLight: "Use light theme",
    home: "Catalyst home",
  },
  hero: {
    eyebrow: "Work and strategy management",
    titleA: "Strategic alignment.",
    titleB: "Delivery on record.",
    lede: "Catalyst brings strategy, projects, delivery and governance into one workspace, built for government bodies and large organisations that run many projects at once.",
    primary: "Request access",
    secondary: "See how it works",
    facts: [
      { value: "10", label: "connected hubs" },
      { value: "9", label: "STRATA modules" },
      { value: "2", label: "languages, Arabic and English" },
    ],
    scroll: "Scroll: each module tells its own story",
  },
  storyLabels: { subs: "Inside", impact: "What it changes" },
  stories: [
    {
      id: "strata",
      name: "STRATA",
      open: "Strategy in one deck, projects in another, results in somebody's spreadsheet. Nobody can say what is on track, what is slipping, or what depends on what.",
      title: "Then everything falls into place.",
      body: "STRATA joins every goal to the projects that serve it and the results that prove it. From one screen you see what is on track, what needs attention and what is critical, however large the organisation.",
      subs: [],
      impact: "Leaders stop chasing status and start deciding. Every project, every owner and every gap is in view.",
    },
    {
      id: "project",
      name: "Project",
      open: "It starts as one line in a plan: a single epic, far too big for anyone to pick up.",
      title: "One big goal becomes work each person can own.",
      body: "Break an epic into features, stories, subtasks and bugs. Deal them onto a board, plan them into sprints, and watch each one cross to done.",
      subs: ["Backlog", "Sprints", "Boards", "Hierarchy", "Timeline", "Dependencies", "Filters and dashboards"],
      impact: "Teams know what to do today. You know what will be finished this month.",
    },
    {
      id: "product",
      name: "Product",
      open: "Good ideas arrive all year, from every direction. Most are forgotten by the next meeting.",
      title: "Ideas grow into a roadmap you can stand behind.",
      body: "Collect ideas, weigh them, and shape the ones worth building into initiatives with milestones. The roadmap grows from what was decided, not from who spoke last.",
      subs: ["Ideas", "Initiatives", "Roadmap", "Milestones", "Product backlog", "Dependencies"],
      impact: "You invest in what matters, and everyone can see why it was chosen.",
    },
    {
      id: "release",
      name: "Release",
      open: "Go-live is Thursday night. Three people still have to sign, and one change has not been tested.",
      title: "Nothing ships until it has cleared every gate.",
      body: "Each release carries its changes, its calendar and its sign-offs. Freeze windows hold the line, and the sign-off queue shows exactly who has yet to approve.",
      subs: ["Releases", "Changes", "Release calendar", "Freeze windows", "Sign-off queue", "Production events"],
      impact: "Releases stop being a late-night gamble. You know what went live, when, and who approved it.",
    },
    {
      id: "test",
      name: "Test",
      open: "“It works on my machine” is not evidence.",
      title: "Every requirement turns over to show its result.",
      body: "Write test cases, run them in cycles and link each one to the story it proves. Coverage shows what was checked, and a failure stays visible until it is fixed.",
      subs: ["Test cases", "Test cycles", "Coverage", "Traceability", "Defects"],
      impact: "You go live knowing what was tested, not hoping.",
    },
    {
      id: "incident",
      name: "Incident",
      open: "02:14. The service is down and the phone will not stop.",
      title: "From alarm to calm, with the record intact.",
      body: "Every incident lands in one queue, worst first, with its severity and its service-level clock. Escalate to the committee when it is needed, and keep the timeline for the review afterwards.",
      subs: ["Incident queue", "Severity and service levels", "Board and timeline", "Committee queue", "Analytics"],
      impact: "Problems are fixed sooner, and the same problem does not come back unexplained.",
    },
    {
      id: "tasks",
      name: "Tasks",
      open: "Not everything is a project. Some of it is just Tuesday.",
      title: "The day's work, in one list that empties.",
      body: "Requests, follow-ups and small jobs sit in workstreams, each with an owner, a priority and a due date. Everyone sees their own list, and managers see the load across the team.",
      subs: ["Workstreams", "Boards", "Priorities", "Due dates", "Workload"],
      impact: "Small things stop falling through the gaps, and nobody is quietly overloaded.",
    },
    {
      id: "folio",
      name: "Folio",
      open: "A new colleague asks: “How did we decide this last year?”",
      title: "The answer is already written down.",
      body: "Folio keeps documents and pages by domain, linked to the work they explain. Search finds the page, and the page shows the project it came from.",
      subs: ["Documents", "Pages", "Knowledge domains", "Search", "Links to the work"],
      impact: "Knowledge stays when people move on, and new joiners find their feet in days.",
    },
  ],
  coverage: {
    eyebrow: "More in Catalyst",
    title: "And the rest of what the work needs.",
    body: "The modules share one set of work item types, one view of people and capacity, and one place to shape it all to your organisation.",
    typesLabel: "Work item types",
    typesBody: "Work breaks down the way delivery teams expect, and each type keeps its own workflow.",
    types: ["Epic", "Feature", "Story", "Task", "Subtask", "Bug", "Incident", "Change request", "Business request"],
    hubs: [
      {
        name: "Planning and people",
        text: "Match the work to the capacity.",
        items: ["Capacity planning", "Budget planning", "Resource 360 view of each team", "Dependencies across the portfolio"],
      },
      {
        name: "Administration",
        text: "Shape Catalyst to your organisation.",
        items: ["Roles and permissions", "Fields and layouts", "Workflows and statuses", "Connections, such as Jira"],
      },
    ],
    strata: {
      name: "STRATA",
      text: "And above all of it, the strategy the work serves: nine modules from the cycle to the board pack.",
      link: "See the STRATA modules",
    },
  },
  strata: {
    eyebrow: "STRATA",
    modulesLabel: "The nine STRATA modules",
    modules: [
      {
        name: "Strategy Management",
        text: "Command centre, cycles and periods, themes, OKRs and executive review.",
      },
      {
        name: "Strategy Execution",
        text: "Project cards with milestones, risks and dependencies.",
      },
      {
        name: "Value Management",
        text: "Portfolios, benefits, value position and reconciliation findings.",
      },
      {
        name: "Balanced Scorecard",
        text: "Scorecards, performance, snapshots, frameworks and perspectives.",
      },
      {
        name: "Measurement",
        text: "KPI library, targets, actuals, assignments and calculated results.",
      },
      {
        name: "Governance",
        text: "Review forums, decisions and actions, board packs and audit history.",
      },
      {
        name: "Integration",
        text: "Sources, file import, Jira, findings and evidence.",
      },
      { name: "Reporting", text: "Reports and dashboards, ready to share." },
      {
        name: "Administration",
        text: "Users and roles, business units, thresholds, formulas and workflows.",
      },
    ],
  },
  flow: {
    eyebrow: "How it flows",
    title: "From strategy to result, without losing the thread.",
    body: "One line runs from the goal to the evidence. Nothing is copied between tools on the way.",
    steps: [
      { name: "Set direction", text: "Open a cycle and agree its themes and OKRs." },
      { name: "Plan delivery", text: "Raise project cards with milestones, dependencies and risks." },
      { name: "Do the work", text: "Teams deliver on boards and releases, in Catalyst or in Jira." },
      { name: "Measure", text: "Record actuals against KPI targets and watch the scorecard move." },
      { name: "Review and decide", text: "Take it to a review forum; decisions and actions go on record." },
    ],
  },
  security: {
    eyebrow: "Security and governance",
    title: "Built so the record can be trusted.",
    body: "Governance is part of how Catalyst works, in every module.",
    points: [
      {
        name: "Roles and permissions",
        text: "Every page and action checks what the signed-in person may do.",
      },
      {
        name: "Each organisation kept apart",
        text: "One organisation's data is separated from another's in the database itself.",
      },
      {
        name: "Approval before effect",
        text: "Governed changes wait for approval, under rules that say who may decide.",
      },
      {
        name: "Audit history",
        text: "Who did what, and when, is written to a trail that is only ever added to.",
      },
      {
        name: "Records controls",
        text: "Retention rules and legal holds for the records that must be kept.",
      },
      {
        name: "Protected sign-in",
        text: "Passwords are stored hashed, and repeated failed attempts lock the account.",
      },
    ],
    note: "Hosting, data location and any certification depend on how Catalyst is deployed for you. Ask us in your request.",
  },
  plans: {
    eyebrow: "Plans",
    title: "A plan for where you are now.",
    body: "Start with the work hubs, add STRATA when strategy comes in, or pay as you go across the whole organisation.",
    sample: "Sample prices",
    sampleHint: "These prices are examples and have not been agreed.",
    recommended: "Most complete",
    includes: "Includes",
  },
  faq: {
    eyebrow: "Questions",
    title: "Good questions, short answers.",
    items: [
      {
        q: "Is Catalyst only for strategy?",
        a: "No. Catalyst is a work management product with hubs for projects, releases, tests, incidents and tasks. STRATA is its strategy module, and the two share the same projects and people.",
      },
      {
        q: "Do our teams have to leave Jira?",
        a: "No. Catalyst connects to Jira, so delivery teams can keep working there while leadership sees the whole portfolio in Catalyst.",
      },
      {
        q: "Does it work fully in Arabic?",
        a: "Yes. Every screen is available in Arabic and English, with a true right-to-left layout, and each person chooses their own language.",
      },
      {
        q: "Who can see our data?",
        a: "Only people in your organisation, and only what their role allows. Each organisation's data is kept apart from every other's.",
      },
      {
        q: "How do we get started?",
        a: "Send a request below. Once it is accepted, your organisation is set up and your people are invited by email to set their own passwords.",
      },
      {
        q: "How does pay as you go work?",
        a: "The Enterprise plan is priced on what your organisation uses, such as modules and people. The details are agreed with you before you start.",
      },
    ],
  },
  request: {
    eyebrow: "Request access",
    title: "Ask for access to Catalyst.",
    body: "Tell us who is asking and where to reply. That is all we need to start.",
    asideTitle: "What happens next",
    aside: [
      "We read your request and reply to the email you give.",
      "We agree the plan that fits and set up your organisation.",
      "Your people are invited by email and set their own passwords.",
    ],
    kindLabel: "I am asking for",
    kinds: {
      organisation: { name: "An organisation", hint: "A ministry, authority or company" },
      individual: { name: "Myself", hint: "One person, in my own name" },
    },
    fields: {
      organisationName: { label: "Organisation name", placeholder: "For example, Northwind Authority" },
      individualName: { label: "Full name", placeholder: "For example, Sara Al-Harbi" },
      organisationEmail: { label: "Work email", placeholder: "name@organisation.gov.sa" },
      individualEmail: { label: "Email", placeholder: "name@example.com" },
    },
    errors: {
      kind: "Choose who is asking.",
      nameMissingOrganisation: "Enter the organisation's name.",
      nameMissingIndividual: "Enter your full name.",
      nameShort: "That name is too short. Enter at least 2 characters.",
      nameLong: "That name is too long. Keep it under 120 characters.",
      emailMissing: "Enter an email address.",
      emailInvalid: "Enter a full email address, such as name@organisation.gov.sa.",
      summary: "Check the marked fields and try again.",
    },
    submit: "Send request",
    sending: "Sending…",
    required: "Required",
    consent: "We use these details only to answer your request.",
    success: {
      title: "Request sent",
      body: "Thank you, {name}. We will reply to {email}.",
      again: "Send another request",
    },
    failed: {
      title: "The request was not sent",
      body: "Something went wrong on our side. Your details are still here. Please try again in a moment.",
    },
    notConnected: {
      title: "Online requests are not open yet",
      body: "Your details look right, but this form is not connected yet, so nothing was sent. Please ask your Catalyst contact for access.",
    },
    haveAccount: "Already have an account?",
  },
  footer: {
    tagline: "Work and strategy management, in one workspace.",
    product: "Product",
    company: "Access",
    rights: "© {year} Catalyst. All rights reserved.",
    top: "Back to top",
  },
  stage: {
    label: "An animated 3D scene that follows the page: a dashboard, then one scene for each module.",
  },
};

export type Content = typeof en;
