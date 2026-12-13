import type { Agent } from "./agent-stage";

type Story = {
  sourceTitle: string;
  evidence: readonly (readonly [string, string])[];
  prompt: string;
  subject: string;
  message: string;
  routine: string;
  check: [string, string];
  handoff: [string, string];
};

export const stories = {
  Finance: {
    sourceTitle: "Payment history",
    evidence: [
      ["Supplier", "Cedar Office Supply"],
      ["Invoice", "INV-0087"],
      ["Paid on", "March 21"],
      ["Amount paid", "$7,600"],
    ],
    prompt: "Draft a note for Accounts Payable",
    subject: "Hold the second payment on INV-0087",
    message:
      "The March ledger shows a $7,600 payment to Cedar Office Supply on March 21. The supplier, amount and invoice number match the bill in the queue.\n\nPlease confirm the match before releasing another payment.",
    routine: "Check new invoices against the payments ledger.",
    check: [
      "The agent checks the ledger.",
      "It compares supplier names, amounts and invoice numbers with previous payments.",
    ],
    handoff: [
      "One bill needs a second look.",
      "Your team gets the $7,600 invoice, the March payment and a note ready for review.",
    ],
  },
  Support: {
    sourceTitle: "Duplicate charges",
    evidence: [
      ["Policy", "Billing · Refunds"],
      ["Required check", "Two matching charges"],
      ["Next step", "Review before refunding"],
      ["Request window", "14 days"],
    ],
    prompt: "Draft a reply to the customer",
    subject: "Your duplicate charge",
    message:
      "Thanks for flagging this. You’re within the 14-day refund window.\n\nWe’ll check the two charges against your order and confirm the next step. Please keep your order number handy.",
    routine: "Review overnight billing questions against the refund policy.",
    check: [
      "The agent reads the policy.",
      "It checks the refund window and flags the two charges for a person to verify.",
    ],
    handoff: [
      "A customer reply is ready.",
      "Support gets a draft, the 14-day policy and the billing check that still needs a decision.",
    ],
  },
  Operations: {
    sourceTitle: "Carrier availability",
    evidence: [
      ["Shipment", "Pickup 4821"],
      ["Current booking", "16:30"],
      ["Time saved", "4 hours"],
      ["Available slot", "12:30"],
    ],
    prompt: "Prepare a dispatch update",
    subject: "Earlier pickup available for 4821",
    message:
      "The carrier has an opening at 12:30, four hours before our 16:30 booking.\n\nCan the warehouse have the order ready by noon? The existing slot stays in place until you confirm.",
    routine: "Check the carrier’s schedule for earlier pickups.",
    check: [
      "An earlier slot opens up.",
      "Dispatch compares the 16:30 booking with the carrier’s latest timetable.",
    ],
    handoff: [
      "Four hours back in the schedule.",
      "Your team sees an available 12:30 pickup and a draft for the warehouse. The booking stays put.",
    ],
  },
  People: {
    sourceTitle: "Rail expenses",
    evidence: [
      ["Handbook", "Travel · Page 4"],
      ["Trips under 4 hours", "Standard class"],
      ["Expense claim", "Keep the receipt"],
      ["Approval needed", "Over £150"],
    ],
    prompt: "Write a travel checklist",
    subject: "Before you book your train",
    message:
      "1. Check the fare. If it’s over £150, get approval before booking.\n2. Choose standard class for trips under four hours.\n3. Keep your receipt for the expense claim.",
    routine: "Prepare answers to travel questions from the team handbook.",
    check: [
      "The agent checks the handbook.",
      "It finds the fare limit, travel class and receipt requirements on page four.",
    ],
    handoff: [
      "A checklist for the next trip.",
      "People gets the booking steps and the source for the £150 approval threshold.",
    ],
  },
  Sales: {
    sourceTitle: "Oak chair · Unit pricing",
    evidence: [
      ["Stock available", "52 chairs"],
      ["Requested quantity", "40 chairs"],
      ["Unit price", "£85"],
      ["Order total", "£3,400"],
    ],
    prompt: "Show me the quote",
    subject: "Quote for 40 oak chairs",
    message:
      "We can deliver 40 oak chairs next Tuesday. At £85 per chair, the order total is £3,400.\n\nPlease confirm the delivery address and the best contact for the driver.",
    routine: "Check new quote requests against inventory and the price list.",
    check: [
      "Stock and prices checked.",
      "Sales Assistant finds 52 chairs available and confirms the price of £85 each.",
    ],
    handoff: [
      "A £3,400 quote awaits approval.",
      "Sales gets a draft for 40 chairs with Tuesday delivery. The customer is still waiting for your go-ahead.",
    ],
  },
} as const satisfies Record<Agent["team"], Story>;
