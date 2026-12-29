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
    story: "How it works",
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
    title: "Every goal, with the work behind it.",
    lede: "Catalyst is one system for strategy, projects, releases, incidents and results. Set a goal, see who is delivering it, and see whether it worked.",
    primary: "Request access",
    secondary: "Follow one goal",
  },
  /** The product screen on the first view. Menu names are the product's own; the goal and its figures are an example. */
  screen: {
    label: "The Catalyst goal page: a goal with its measure, its trend against the plan, and the six pieces of work that deliver it.",
    search: "Search catalyst",
    create: "Create",
    hub: "STRATA",
    areas: ["Strategy Management","Strategy Execution","Value Management","Balanced Scorecard","Measurement","Governance","Integration","Reporting","Administration"],
    menu: ["Command Centre","Themes","OKRs"],
    current: "OKRs",
    status: "On track",
    owner: "Owner",
    ownerName: "Sara Al-Harbi",
    due: "Due",
    dueDate: "31 August",
    measure: "Average days to approve a permit",
    now: "Now",
    start: "Start",
    target: "Target",
    actual: "Actual",
    plan: "Plan",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    work: "Online permit service",
    done: "4 of 6 done",
    states: { done: "Done", doing: "In progress", todo: "To do" },
  },
  /** One goal and its six pieces of work: the first screen and the story below it show the same ones. */
  goal: {
    title: "Approve permits in 10 days",
    unit: "days today",
    work: ["Application form", "Document check", "Fee payment", "Status messages", "Site visit booking", "Reviewer screen"],
  },
  journey: {
    label: "One goal followed through every module: STRATA, ideas, project, test, release, incident, tasks and Folio.",
    modules: ["STRATA", "Ideation and Product", "Project", "Test", "Release", "Incident", "Tasks", "Folio"],
    result: "The result",
    /** What each step says. When each one appears is set by `STEPS` in src/story/story.ts. */
    steps: [
      { title: "Strategy, spread over nine files.", body: "Goals, projects, savings, scores, decisions. Which ones are slipping?" },
      { title: "Now it is one page.", body: "STRATA gives each its place, from the first goal to the board pack. It is an idea of our own: the strategy and the work behind it, together." },
      { title: "Eight ideas to fix the worst one.", body: "Usually, the loudest wins." },
      { title: "Here, the useful ones win.", body: "Ideas are scored side by side. Six go forward, two wait, and anyone can see why." },
      { title: "Six ideas become six pieces of work.", body: "Each has an owner, and stays tied to the goal it serves." },
      { title: "You can watch it move.", body: "Teams move their own cards. Open the goal to see what is finished, without asking for a report." },
      { title: "Finished is not the same as working.", body: "So every piece is turned over and checked." },
      { title: "One of the six was not ready.", body: "Fee payment failed three checks. The team fixed it and ran it again, before the public ever saw it." },
      { title: "Thursday, 21:00. Can it go live?", body: "Not yet. Three people still have to say yes." },
      { title: "Three yeses, then live.", body: "Quality, security and the business sign off in turn. You always know who is holding it." },
      { title: "Nine minutes in production. A warning.", body: "Payments are slowing down." },
      { title: "Fixed before most people noticed.", body: "One incident, one owner, one clock. Back to normal with 22 minutes to spare." },
      { title: "The fix leaves twenty small jobs.", body: "Nine of them landed on one person." },
      { title: "By lunch, everyone has five.", body: "The team shares one list, so work goes to whoever has room." },
      { title: "A year later, someone asks why.", body: "The people who fixed it have moved on." },
      { title: "The answer is still here.", body: "Folio keeps the page beside the work it explains. One search finds it." },
      { title: "30 days became 10.", body: "The same goal, now on track. You can walk back through everything that moved it." },
    ],
  },
  /** Words and figures inside the 3D scene. All of them are an example. */
  scene: {
    status: { off: "Off track", risk: "At risk", late: "Overdue", good: "On track", critical: "Critical", fixed: "Resolved", pass: "Passed", fail: "Failed", wait: "Waiting", yes: "Approved", live: "Live", next: "Go", later: "Later" },
    /** One from each STRATA area, in the order of `screen.areas`. */
    measures: [
      { name: "Permit approval", value: "30 days" },
      { name: "Digital services", value: "64%" },
      { name: "Savings to date", value: "42%" },
      { name: "Overall score", value: "71" },
      { name: "Values not entered", value: "6" },
      { name: "Decisions still open", value: "4" },
      { name: "Jira items matched", value: "98%" },
      { name: "Board pack sections", value: "5 of 8" },
      { name: "Set-up changes", value: "2" },
    ],
    waiting: ["Mobile app", "Chat assistant"],
    checks: "checks passed",
    gates: ["Quality", "Security", "Business"],
    release: "Release 1.0",
    response: "Payment time, seconds",
    clock: "minutes left to fix",
    people: ["Sara", "Omar", "Lina", "Fahad"],
    overdue: "overdue",
    query: "why did payments slow down",
    found: "What happened, and how we fixed it",
  },
  coverage: {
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
  },
  security: {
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
    title: "A plan for where you are now.",
    body: "Start with the work hubs, add STRATA when strategy comes in, or pay as you go across the whole organisation.",
    sample: "Sample prices",
    sampleHint: "These prices are examples and have not been agreed.",
    recommended: "Most complete",
    includes: "Includes",
  },
  faq: {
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
};

export type Content = typeof en;
