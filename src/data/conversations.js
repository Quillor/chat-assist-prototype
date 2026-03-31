export const conversations = [
  {
    id: 1,
    name: "Welcome",
    triggerType: "SMS Text",
    description: "Initial welcome message for new patients",
    method: "SMS",
    lastUpdate: "1-1-2021, 11:00PM PST",
    category: "Welcome",
    status: "Active",
    group: "Practice"
  },
  {
    id: 2,
    name: "New Patient Onboarding",
    triggerType: "Onboarding",
    description: "Intake form and first-visit instructions",
    method: "SMS",
    lastUpdate: "1-1-2021, 11:00PM PST",
    category: "New Patient Onboarding",
    status: "Draft",
    group: "WELL"
  },
  {
    id: 3,
    name: "Appointment",
    triggerType: "Appointment",
    description: "Appointment reminder 24 hours before visit",
    method: "SMS",
    lastUpdate: "1-1-2021, 11:00PM PST",
    category: "Appointment",
    status: "Active",
    group: "WELL DESIGN"
  },
  {
    id: 4,
    name: "COVID Protocol",
    triggerType: "SMS Text",
    description: "Safety protocol messaging for in-office visits",
    method: "SMS",
    lastUpdate: "1-1-2021, 11:00PM PST",
    category: "COVID Protocol",
    status: "In Progress",
    group: "Enterprise"
  },
  {
    id: 5,
    name: "Intake Form",
    triggerType: "Onboarding",
    description: "Pre-visit intake form collection",
    method: "Form",
    lastUpdate: "1-1-2021, 11:00PM PST",
    category: "Intake",
    status: "Paused",
    group: "Practice"
  }
];
