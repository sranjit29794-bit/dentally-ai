export const BLOG_CATEGORIES = ["All", "AI in practice", "Patient communication", "Practice automation", "Scheduling", "Healthcare technology"];

export const POSTS = [
  {
    slug: "the-call-you-cannot-answer",
    title: "The call you cannot answer is the one that pays for the chair",
    category: "Patient communication",
    date: "2026-12-18",
    readTime: "6 min",
    excerpt:
      "A front desk is not slow. It is busy with a patient in front of it. Here is what that costs, and how to measure it honestly.",
    body: [
      "Every practice knows the feeling: the phone rings while a patient is in the chair, the hygienist is asking a question, and the receptionist is printing an insurance form. The call goes to voicemail. Nobody calls back that day.",
      "The cost of that call is not the call. It is the new patient who booked somewhere else, the rescheduled visit that never happened, and the recall that slipped another quarter.",
      "The useful exercise is to measure it rather than estimate it. For two weeks, log every call that is not answered live, what it was about, and whether it was recovered. Most practices find that a third of unanswered calls are new patient inquiries.",
      "Once you have that number, the conversation changes from 'we should answer the phone' to 'we are losing this much per month on the phone', which is a budget conversation, not a staffing one.",
      "Automation does not fix a broken schedule or a burnt-out team. It fixes the gap between the phone ringing and a person being free — which, in most practices, is most of the day.",
    ],
  },
  {
    slug: "what-ai-should-never-decide",
    title: "What an AI front desk should never decide on its own",
    category: "AI in practice",
    date: "2026-12-10",
    readTime: "5 min",
    body: [
      "The interesting question is not whether an AI can book an appointment. It is which decisions it must hand back to a human, and how quickly.",
      "Three categories belong to people: clinical judgement, money that has not been agreed, and anything a patient is frightened about. An AI can collect the information for those, but the decision should land with a named team member.",
      "Escalation works when it is specific. 'Transfer to the front desk' is not a rule. 'If the caller describes pain with swelling, transfer to the clinical line within one minute and read the summary aloud' is a rule.",
      "The second half of escalation is the handover. The person receiving the call should see the transcript, the patient record and what was already attempted — without asking the patient to repeat themselves.",
      "Design the handover before you design the conversation. It is the part patients remember.",
    ],
    excerpt: "Clinical judgement, unagreed money and frightened patients belong to people. The design work is in the handover.",
  },
  {
    slug: "recall-is-a-systems-problem",
    title: "Recall is a systems problem, not a reminder problem",
    category: "Practice automation",
    date: "2026-11-28",
    readTime: "7 min",
    excerpt:
      "Most practices send reminders. Fewer work the list. The difference between the two is the entire return on a recall campaign.",
    body: [
      "A reminder assumes the appointment exists. Recall is about the patients who never booked in the first place — which is usually a much larger group.",
      "Start with a definition. Overdue means past the interval your clinicians actually recommend, not a generic six months. Orthodontic retention and periodontal maintenance run on different clocks.",
      "Then decide what happens on the second attempt. A single SMS is not a campaign. A campaign has a sequence, a quiet-hours rule, an opt-out and a person who owns the exceptions.",
      "Measure bookings attributed to the campaign, not messages sent. A campaign that contacts 400 patients and books 12 is a failure; one that contacts 120 and books 30 is a system worth keeping.",
      "Finally, close the loop: when a recalled patient books, their record should reflect it immediately, or the next campaign will contact them again.",
    ],
  },
  {
    slug: "the-schedule-is-a-promise",
    title: "The schedule is a promise, not a spreadsheet",
    category: "Scheduling",
    date: "2026-11-14",
    readTime: "5 min",
    excerpt:
      "Double-booking a provider to fit in one more patient is a decision about everyone else in the day. Automation should make that visible.",
    body: [
      "An appointment is a promise about time: the patient's, the clinician's and the practice's. When software books without knowing the appointment type's real duration, it quietly breaks that promise.",
      "The fix is unglamorous. Appointment types need durations. Providers need working hours and blocked time. The booking tool needs to respect both.",
      "Once those exist, moving an appointment becomes safe: the old slot is released, the new one is checked, and the lab or referral that depends on the date is notified.",
      "Most scheduling failures we see are not AI failures. They are configuration failures that a human front desk was quietly compensating for.",
    ],
  },
  {
    slug: "insurance-questions-at-the-front-desk",
    title: "Insurance questions are a workflow, not a script",
    category: "Patient communication",
    date: "2026-10-30",
    readTime: "6 min",
    excerpt:
      "A patient asking what their plan covers deserves an honest answer and a follow-up, not a guess delivered confidently.",
    body: [
      "Coverage depends on the plan, the payer, the remaining annual maximum and the treatment code. Nobody at the front desk should be improvising that answer.",
      "The honest workflow is: capture the plan details, tell the patient what happens next, and put the question in a queue with an owner and a deadline.",
      "Automation helps at the edges — collecting the details, chasing the follow-up, telling the patient when the answer is ready. It should not be the thing that guesses.",
      "Practices that get this right see fewer surprises at checkout and fewer awkward conversations after treatment.",
    ],
  },
  {
    slug: "measuring-a-front-desk",
    title: "Six numbers that tell you whether your front desk works",
    category: "Healthcare technology",
    date: "2026-10-12",
    readTime: "8 min",
    excerpt:
      "Answer rate, conversion, resolution, recall recovery, no-show rate and time-to-callback. Everything else is commentary.",
    body: [
      "Answer rate is the foundation: of all inbound calls, how many were answered by a person or a system that could actually help?",
      "Conversion asks what happened next: of the conversations that wanted an appointment, how many ended with one?",
      "Resolution separates self-service from escalation. A high escalation rate is not a failure — it may be exactly the right clinical behaviour — but it needs to be intentional.",
      "Recall recovery and no-show rate describe the schedule's health over time. Time-to-callback describes how the practice behaves when it misses.",
      "Report them monthly, by location, on one page. If a number cannot be explained by the person who owns it, it is the wrong number.",
    ],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);