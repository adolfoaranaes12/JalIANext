export const SCRIPTS = [
  {
    name: "Missed-call text (0–60s)",
    body: "You just called [Hotel]. I can secure [tonight/tomorrow] at [rate]. Want me to lock [6:00 or 6:15] check-in? Reply 1 or 2."
  },
  {
    name: "WhatsApp first reply",
    body: "Hi [Name], I can confirm availability and rate now. Prefer [today/tomorrow]? I will send a secure link to hold it."
  },
  {
    name: "Web chat to booked",
    body: "I can reserve in 60 seconds. Two options: [Room A $X] or [Room B $Y]. Which should I hold? I will text confirmation."
  },
  {
    name: "After-hours voicemail to booking",
    body: "Saw your late check-in request. I can hold [tonight/tomorrow]. Need 1 or 2 beds? I will text a secure link now."
  },
  {
    name: "Pull-forward",
    body: "Good news, an earlier slot opened. Want to move to [today 5:30] so check-in is faster?"
  },
  {
    name: "Human handoff",
    body: "Looping [Mgr]. Context: [intent, dates, rate]. We will resolve in minutes and I will stay on this thread."
  },
  {
    name: "OTA deflection to direct",
    body: "Direct booking includes [early check-in or upgrade priority] at the same rate. Want me to switch it now?"
  }
];
