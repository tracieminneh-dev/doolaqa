// December 2026 QA cycle: tickets closed 1 to 31 Dec 2026, scored in Claude
// through the HubSpot connector with the HubSpot notes check. Response time is
// not scored.
export default {
 "month": "2026-12",
 "label": "December 2026",
 "window": {
  "from": "2026-12-01",
  "to": "2026-12-31"
 },
 "publishedAt": "2026-12-31T08:00:30.746Z",
 "source": "manual",
 "tickets": [
  {
   "id": "52110433972",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-02",
   "ranked": true,
   "subject": "Whether tax filings for two LLCs were missed",
   "s": [
    2,
    3,
    3,
    4,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Gave the exact dashboard path to book the tax consultation and explained how to join the call, so the booking step was easy to act on."
   ],
   "fix": [
    "Rezanoor asked a direct question about both companies: has the tax filing been missed? Your note says you checked and found no 2025 filing completed, but the reply never told them. State the finding first, then offer the call.",
    "Name both companies in the reply so the customer knows each one was checked.",
    "The reply suggests the consultation three times in slightly different words. Say it once, followed by the steps."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Summary covers the request and outcome, but there is no Next Step with an owner for the tax call or the unfiled returns."
   }
  },
  {
   "id": "52143200401",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-03",
   "ranked": true,
   "subject": "Separate bank account for a personal book project",
   "s": [
    3,
    4,
    4,
    5,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Explained they were covering for Jesi, so the change of contact was clear.",
    "Was upfront that each bank makes its own approval decision and offered help with the documents."
   ],
   "fix": [
    "Jorge asked specifically about a personal account, separate from the LLC. The reply said yes to a second bank account but never said whether it would be personal or in the LLC's name.",
    "The second question was how to keep the book project apart from the LLC. A list of seven banks does not answer that. Say which of them suit a personal project and which are for the LLC."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the banking answer."
   }
  },
  {
   "id": "52308351808",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-05",
   "ranked": true,
   "subject": "Request to pay the plan invoice in early January",
   "s": [
    2,
    3,
    2,
    3,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Stated the exact amount due, $1,999, and offered to resend the payment link."
   ],
   "fix": [
    "Conor asked one question: could they pay in early January? The reply never said yes or no, it only asked for payment when they get a chance.",
    "Acknowledge the reason given. Conor said the delay would help with cash flow and the reply did not mention it.",
    "Say what happens to the services if payment waits until January, and do not let the ticket close while that question is still open."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the payment delay request."
   }
  },
  {
   "id": "52307117976",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-08",
   "ranked": true,
   "subject": "Cancel plan renewal after a business loss",
   "s": [
    4,
    5,
    3,
    4,
    4
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Offered two lower priced options, $297 and $99 per year, with what each includes, and kept the customer on a plan they could afford.",
    "The confirmation was complete: current plan ends December 19th, the new plan starts the same day, a $99 invoice follows, and nothing else is needed."
   ],
   "fix": [
    "Dale said the business ran a substantial loss. \"Thanks for the update on your business\" does not acknowledge that. Add one sincere line about the difficult year.",
    "Dale asked to cancel the renewal. Confirm in the first reply that the renewal can be stopped, then present the cheaper plans as options.",
    "When confirming the move to registered agent only, spell out what is no longer covered, such as tax filing and annual state filing."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No Next Step with an owner and date for the December 19 plan switch and $99 invoice."
   }
  },
  {
   "id": "52430887784",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-10",
   "ranked": true,
   "subject": "Amendment to increase authorized shares",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Laid out the money clearly: the $149 processing fee was already paid and the $220 state fee was still due before filing.",
    "Repeated the 15,000,000 shares and $0.00001 par value before filing, then gave the 15 to 20 business day timeline and said where the certificate will appear."
   ],
   "fix": [
    "Nadine had already asked what else was needed to process the order. Send the $220 payment link in the first reply instead of asking whether they want to move forward, which cost an extra round trip."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Closes with NFA while the amendment is still pending, with no Next Step owner or date."
   }
  },
  {
   "id": "52473580160",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-12",
   "ranked": true,
   "subject": "Urgent reinstatement of a dissolved Wyoming company",
   "s": [
    2,
    3,
    2,
    3,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Explained plainly in the first reply that the state dissolved the company because the filing due August 1st was not completed.",
    "When pressed, gave exact dates: due August 1st, delinquent October 11th, reminders sent July 25th and August 2nd."
   ],
   "fix": [
    "Marco sent five numbered requests. The Certificate of Good Standing, the check for other missed filings and the plan to prevent a repeat were never answered. Reply to numbered requests one by one.",
    "Vincenzo asked how long they have to keep the company name and whether they can reactivate until October 2028. That question was never answered, and neither was the request for 30 day reminders to a second address.",
    "The first email used the wrong name and listed a $199 fee that disappeared in the correction with no explanation. Check the name and fees before sending, and say why a figure changed."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No Next Step or owner for the reinstatement, and the unanswered customer requests are not recorded."
   }
  },
  {
   "id": "53017185692",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-17",
   "ranked": true,
   "subject": "Pending Business-in-a-Box payment and receipt",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Confirmed the payment was received and gave the exact date the plan is active until, January 4th, 2027.",
    "Told David up front that services become active again once the payment is complete."
   ],
   "fix": [
    "Include the payment link in the first reply instead of offering to send it on request.",
    "Say whether the next monthly payment is due on January 4th, so the customer can plan for it and avoid another missed payment."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for either update."
   }
  },
  {
   "id": "53197231016",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-19",
   "ranked": true,
   "subject": "Annual report notice received after dissolution",
   "s": [
    4,
    4,
    3,
    5,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Gave a clear answer to the main question: the company is dissolved, so no annual report is needed by February 1st, 2027.",
    "Explained that the notice was automatic and safe to ignore."
   ],
   "fix": [
    "Hiroki asked for the records to be updated so the reminders stop. The reply only said to ignore the email. Confirm whether the reminders will be turned off.",
    "Hiroki quoted an earlier doola answer saying a report would be required. Say directly that the earlier answer no longer applies and why.",
    "Close out the fee question too: one line saying no state or processing fee is due would have covered it."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No Next Step with an owner, and the request to stop the reminders is left open."
   }
  },
  {
   "id": "53212753075",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-22",
   "ranked": true,
   "subject": "W-9 or W-8BEN for a foreign owned LLC",
   "s": [
    3,
    3,
    3,
    4,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Gave a definite answer, W-8BEN and not W-9, tied it to the company being a foreign owned disregarded entity, and pointed to the official IRS instructions."
   ],
   "fix": [
    "The automated reply had just told Teemu to use W-8BEN-E. Your answer was different but never mentioned it. Say clearly that the earlier answer was wrong and why.",
    "Teemu asked for confirmation from an actual tax professional. Say whether a tax specialist confirmed this, or offer a tax consultation.",
    "The reply calls W-8BEN a form for \"individuals or entities\" right after quoting its title, which says individuals. Remove the conflict and say whose name goes on the form, the owner or the LLC."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Does not record which form was advised and has no Next Step with an owner."
   }
  },
  {
   "id": "53178064740",
   "agent": "Annie Kapoor",
   "pipeline": "Account Management",
   "date": "2026-12-28",
   "ranked": true,
   "subject": "Refund wrong card and recharge the business card",
   "s": [
    2,
    4,
    3,
    3,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Gave clear numbered steps for changing the payment method, with a screenshot.",
    "Told Gerardo the conversation would continue in one ticket so they were not following two threads."
   ],
   "fix": [
    "Gerardo asked to move the $1,499.25 charge to another card and for a new payment link. The reply only said no refund was possible and never addressed the card swap, so they had to explain it all again.",
    "The refusal was reversed the next day in the other ticket, where the swap was offered. Check the full request with the team before giving a firm no.",
    "Gerardo said updating the card had already failed. Do not send update steps for future renewals without addressing that."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The reply declining the refund has no note; the two notes are only links with no Summary, Resolution or Next Step."
   }
  },
  {
   "id": "51892727216",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-02",
   "ranked": true,
   "subject": "Dissolving an LLC while avoiding extra tax and report fees",
   "s": [
    4,
    4,
    5,
    5,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Opened by acknowledging the customer's loss of funding before moving to the options.",
    "Gave a direct yes on doing the state dissolution without the short year tax return, with the $149 doola fee and $60 state fee split out."
   ],
   "fix": [
    "The customer was already in the dissolution form and stuck on the $600 tax return line. Explain how to continue without selecting it instead of repeating how to open the form.",
    "Repeat the December 1 date in the final reply and say when the form must be submitted to beat it, since avoiding the annual report was the main goal.",
    "Add the two fees into one total, because the customer asked for the total cost."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket for either reply."
   }
  },
  {
   "id": "52020108112",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-04",
   "ranked": true,
   "subject": "Bank application blocked, wants to change ownership split",
   "s": [
    3,
    4,
    4,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Explained that a change in percentages only needs an updated Operating Agreement, with no IRS or state amendment.",
    "Uploaded the signed agreement, updated the ownership on the dashboard and confirmed both to the customer."
   ],
   "fix": [
    "The customer asked if lowering a partner's ownership would remove the need for that partner's passport and address at the bank. This was never answered, so they changed the company split without knowing if it would work.",
    "Address the rejected Indonesian address and Pakistani passport directly, and say which of the listed providers fit that situation, instead of sending a general list of six."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The one note covers the ownership update only; the banking options update has no note, and there is no Next Step."
   }
  },
  {
   "id": "52072772958",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Help completing the company onboarding form fields",
   "s": [
    3,
    4,
    4,
    5,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Spotted that accented letters were the likely cause of the address error and gave a simple fix.",
    "Gave a clear answer on selecting Individual once the customer said they own 100% of the company."
   ],
   "fix": [
    "The customer asked which option was recommended, Individual or Company. The first reply only defined both, so they had to ask again. Say \"if you personally own the company, choose Individual\" the first time.",
    "The customer described their handbag store and asked which NAICS code fits. They were pointed to another thread that only shared a lookup link. Suggest a likely category for them to confirm.",
    "The customer offered to send the address so it could be fixed for them. Answer that offer with a yes or no."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The December 7 reply about a personal bank account has no note, and the existing note has no Next Step."
   }
  },
  {
   "id": "52445203374",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-08",
   "ranked": true,
   "subject": "Company name change before the Wyoming filing",
   "s": [
    3,
    4,
    4,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Updated the company name before the state filing went in and told the customer it was done.",
    "Sent the revised SS-4 and Form 8821 in the same reply, so the EIN step would match the new name."
   ],
   "fix": [
    "The customer asked for confirmation that the new name is available in Wyoming. They were told the team would check, with no date, and the ticket closed without an answer.",
    "State clearly whether the name change itself has a fee. \"No additional cost\" was only tied to using an alternative name.",
    "Do not say the team will proceed with an alternative name without saying which one or asking the customer to approve it. After the forms were signed, share the next step and expected timing."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Note has a Summary and Resolution but no Next Step or owner for the name check and filing."
   }
  },
  {
   "id": "52449813023",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-11",
   "ranked": true,
   "subject": "Cancel subscription and turn off auto-renewal",
   "s": [
    3,
    5,
    4,
    5,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Checked whether the cancellation should be immediate or at renewal, which let the customer keep the Registered Agent address during the dissolution.",
    "Kept both replies short, with one clear question and one clear outcome."
   ],
   "fix": [
    "The customer asked twice for confirmation that the card will not be charged again. The final reply only said the cancellation is scheduled. Say plainly that auto-renewal is off and no charge will be taken.",
    "Include the end date of March 2027 and confirm that the Registered Agent renewal is covered too, since both were named in the request.",
    "When offering the two cancellation options, explain what each one means for the Registered Agent service so the customer can choose with full information."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Note has a Summary and Resolution but no Next Step or owner."
   }
  },
  {
   "id": "52444599920",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Notice that the state dissolved the company",
   "s": [
    3,
    4,
    3,
    3,
    3
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Confirmed that the reinstatement and annual report payment was received and that the team was working on the filing.",
    "Told the customer where the completed documents will appear."
   ],
   "fix": [
    "The customer said they were surprised and thought doola had everything under control. Acknowledge that concern before explaining the automated email.",
    "The customer asked what the dissolution notice means. Explain the company's current status and what reinstatement restores, not only that the email can be disregarded.",
    "Give an expected completion date or a date for the next update. \"Once completed\" leaves the customer to chase, and they had payments due that month."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Note has a Summary and Resolution but no Next Step or owner for the reinstatement still in process."
   }
  },
  {
   "id": "52891332979",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-16",
   "ranked": true,
   "subject": "Signing Form 8821 for a corrected EIN document",
   "s": [
    4,
    5,
    4,
    4,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Reached out first with the reason for Form 8821 and one clear action for the customer.",
    "Answered the question about signing with a direct yes and explained why the business address is on the form."
   ],
   "fix": [
    "When the customer said they were signing, the reply was only a thank you. Say when the form goes to the IRS, how long the updated EIN document may take and when they will hear back.",
    "Keep the purpose of the form consistent. The first message said it was to retrieve the updated EIN document, and the second said it was to process the address amendment."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Note has a Summary and Resolution but no Next Step or owner for the IRS submission."
   }
  },
  {
   "id": "53020282778",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-17",
   "ranked": true,
   "subject": "Refund for a plan renewal charged during dissolution",
   "s": [
    3,
    4,
    3,
    4,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Checked the account and offered a prorated refund in the first reply, then asked for a clear go-ahead before cancelling.",
    "Confirmed the cancellation and gave a 5 to 10 business day window for the refund."
   ],
   "fix": [
    "State the prorated refund amount before asking the customer to agree, and repeat it in the confirmation. The customer asked for the money back and never learned how much was coming.",
    "The first reply said the Registered Agent must stay active for the dissolution, then the second said all services were cancelled. Explain that the dissolution will still go ahead and what happens next.",
    "The customer was upset about paying for a year they will not use. Acknowledge that before listing the renewal and dissolution dates."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Note has a Summary and Resolution but no Next Step or owner for the refund."
   }
  },
  {
   "id": "53188042169",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-23",
   "ranked": true,
   "subject": "Duplicate invoice check and new payment card",
   "s": [
    4,
    3,
    5,
    5,
    4
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Voided the duplicate payment link and passed the receipt to the filing team, so the customer did not have to follow up.",
    "Kept a warm, personal tone throughout, including a holiday greeting that matched the customer's friendly message."
   ],
   "fix": [
    "The reason for the second invoice was confusing. Say plainly that the first payment was made under a different email, so it was not matched and a second link was sent.",
    "The customer asked for the new card to be used for monthly invoices. Confirm that directly, in addition to saying it is the only card on file."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The December 23 reply about the new payment card has no note, and the existing note has no Next Step."
   }
  },
  {
   "id": "53284446285",
   "agent": "Fatima Sindhu",
   "pipeline": "Account Management",
   "date": "2026-12-29",
   "ranked": true,
   "subject": "Business banking options for an owner living in Vietnam",
   "s": [
    3,
    4,
    3,
    5,
    2
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered the Payoneer question with a clear yes for founders based in Vietnam.",
    "Was upfront that doola does not provide banking itself and only shares partner links."
   ],
   "fix": [
    "The customer had already written that Airwallex would not share its rejection reason. Asking for that reason again shows the message was not fully read.",
    "Answer every request: an introduction to a banking partner, an eligibility check before applying, and support for EUR, USD, DKK and GBP were all left without a reply.",
    "Acknowledge the three rejections, and do not cite Airwallex as a success story to someone it has just declined. Close with a plan, such as what doola will do if Aspire or Payoneer also says no."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Note has a Summary and Resolution but no Next Step or owner for the pending applications."
   }
  },
  {
   "id": "51881678445",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-01",
   "ranked": true,
   "subject": "Separate dashboard login for an additional user",
   "s": [
    4,
    4,
    4,
    4,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Asked for Kyle to confirm the access request directly before adding a new user, and explained that it was for security."
   ],
   "fix": [
    "Spell out exactly what Kyle needs to send: a reply from their own email address naming the new user and approving the access.",
    "Say what happens once Kyle confirms, such as when the login will be set up and who will tell Felicity it is ready.",
    "The ticket closed with no confirmation from Kyle and no login set up in the thread. Send a reminder about the pending confirmation before closing."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket, so the pending confirmation from Kyle is not recorded."
   }
  },
  {
   "id": "51915834633",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-04",
   "ranked": true,
   "subject": "Mailed documents not received and feedback call request",
   "s": [
    3,
    5,
    4,
    4,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Gave a clear delivery picture: processed November 14, 2 to 4 weeks to India, and December 12 as the date to raise it again.",
    "Acknowledged the continued frustration and apologised sincerely."
   ],
   "fix": [
    "Never answered the request for a feedback call with Arjun and the advisors, which Abhishek called well overdue. Say whether the call can happen and how it will be arranged.",
    "Asked the customer to report back if nothing arrived by December 12. Offer to check in on that date yourself, since the complaint was about having to chase doola.",
    "Share a tracking reference, or say plainly that the shipment does not have one."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The only note from the agent asks a colleague for help; the reply about delivery dates has no Summary, Resolution or Next Step."
   }
  },
  {
   "id": "52025060620",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Past due annual report reminder after it was already filed",
   "s": [
    5,
    5,
    5,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Confirmed the annual report was already filed and pointed Gabriel to the filing document under My Documents.",
    "Explained that the email was an automated reminder, apologised for the confusion and stated clearly that no action was needed."
   ],
   "fix": [
    "Tell the customer whether more of these automated reminders may arrive, so the next one does not prompt the same question."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The reply confirming the annual report was filed has no note; the one note only says no action required on a later doola email."
   }
  },
  {
   "id": "52408186458",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-08",
   "ranked": true,
   "subject": "Cancel accounting service, then the full subscription",
   "s": [
    4,
    5,
    4,
    4,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Laid out two clear options, the $297 per year Starter plan or full cancellation, and what each one keeps or ends before acting.",
    "Confirmed the December 11, 2026 end date, no further charges, and that automated renewal reminders can be ignored."
   ],
   "fix": [
    "The cancellation confirmation did not say that the company needs a new registered agent if it stays open. A teammate had to add this afterwards, with the plan ending on December 11.",
    "Ask whether the business is staying open or closing, then give the matching next step: appoint a new registered agent or start a dissolution.",
    "Ask why the customer is leaving, so there is a chance to resolve the cause and record the reason."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket; the plan options offered and the cancellation are not logged."
   }
  },
  {
   "id": "52126768444",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-09",
   "ranked": true,
   "subject": "When the dissolution will be official",
   "s": [
    4,
    5,
    4,
    4,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Gave the submission date of November 18, 2026 and the 15 to 20 business day estimate, and confirmed nothing was needed from the customer."
   ],
   "fix": [
    "Turn 15 to 20 business days into calendar dates. Aziz asked when it would be official and was left to work it out.",
    "Aziz counted 22 days, but the filing went in on November 18. Explain that difference so the customer does not think the filing is overdue.",
    "The tax submission was acknowledged but not answered. Say what can be prepared now and what has to wait, and give a date for the next update instead of only promising to notify."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket; the dissolution status and the promise to notify the client are not logged."
   }
  },
  {
   "id": "52680811094",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-16",
   "ranked": true,
   "subject": "Scope of tax services under the plan before a CPA consult",
   "s": [
    4,
    4,
    5,
    5,
    5
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Followed the customer's own four questions and covered inclusions, exclusions, client responsibilities, the filing process and the March 15 and September 15, 2027 dates.",
    "Suggested specific topics to raise in the CPA consultation. Osa replied that it was exactly what they needed."
   ],
   "fix": [
    "Osa asked about state business returns. The reply covered the annual state report but never said directly whether a state tax return is included.",
    "The deadlines section covered only Form 1065 and the K-1s. Add the 1099 deadline too, since Osa asked about 1099s and was told to handle them outside the plan.",
    "Open with a short summary of what is included, what is not and what to do first, because the full reply is very long."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket; the plan coverage explained to the client is not logged."
   }
  },
  {
   "id": "52375536217",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-17",
   "ranked": true,
   "subject": "Refund request for $102.54 currency conversion overcharge",
   "s": [
    3,
    4,
    4,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Offered a $102.54 credit that matched the full difference, and Abdullah accepted it.",
    "Answered both credit questions directly (no expiry, usable on any service or renewal) and confirmed once the credit was applied."
   ],
   "fix": [
    "The first reply sent Abdullah to the card provider even though the doola receipt showed the charge was made in PKR. The customer had to correct this and explain it again.",
    "The refund request was never clearly declined. Say yes or no to the refund options and give the reason before offering a credit instead.",
    "The holding reply said only 'as soon as we have further clarification'. Give a specific date for the next update, and answer the request to turn off local currency charging."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The only note from the agent is an internal link; the credit offer, the approval and the applied credit have no notes."
   }
  },
  {
   "id": "52874714374",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-22",
   "ranked": true,
   "subject": "Keep personal email in the loop during ownership transfer",
   "s": [
    3,
    4,
    4,
    3,
    3
   ],
   "category": "Policy & Process",
   "keep": [
    "Confirmed which email address would receive updates and that this stays in place until the account email is officially changed."
   ],
   "fix": [
    "Zoey warned that they no longer have access to the company email and that anyone replying from it is not them. The reply did not address this security risk.",
    "Confirm that requests from the old address will not be acted on, and explain how Zoey's approval will be verified during the transfer.",
    "Zoey had to ask again to be looped in after being told updates would reach them. Summarise where the transfer stands and what comes next instead of only resending an earlier email."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket; the warning about the old company email is not recorded."
   }
  },
  {
   "id": "53007727919",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-23",
   "ranked": true,
   "subject": "Categorizing credit card payments and cashback in doola Books",
   "s": [
    5,
    5,
    4,
    4,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered both questions under clear headings: connect the card and match the payments, and put cashback under Other/Miscellaneous Income.",
    "Had the books checked and found the real cause, which was that the credit card was not connected."
   ],
   "fix": [
    "Include the steps to connect the card and how long transactions take to appear. Isa connected it and had to write back because nothing showed.",
    "The first reply promised an answer 'as soon as I receive clarification'. Give a specific date for the update."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The only note is an internal link; the categorization guidance sent to the client has no note."
   }
  },
  {
   "id": "53063644081",
   "agent": "Jesi Alderite",
   "pipeline": "Account Management",
   "date": "2026-12-29",
   "ranked": true,
   "subject": "Onboarding steps, registered agent switch and board resolution",
   "s": [
    2,
    4,
    3,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Gave a booking link and a short list of the documents needed, then held the call and uploaded the template promised on it."
   ],
   "fix": [
    "Jonathan asked for the timeline to switch the registered agent and never got one in writing from the agent. Answer each numbered question in order.",
    "Jonathan asked for a board resolution template to appoint officers but was sent Corporate Bylaws, which the company already had. Send the resolution or say that it is not available.",
    "Acknowledge that the promised account manager introduction had not happened and introduce yourself. After the call, recap what was agreed and confirm whether the documents received are complete before the ticket closes."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note from the agent on the call or either reply; a teammate's note says they had no record of what was discussed."
   }
  },
  {
   "id": "52404130338",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Failed auto-payment settled manually, receipt sent",
   "s": [
    4,
    5,
    5,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Reassured Daniel straight away that services stay active and that nothing else is needed from them.",
    "Kept the reply short and warm, which suited a customer who had apologised for the failed payment."
   ],
   "fix": [
    "Say plainly that the payment was received and is showing on the account. The reply only thanked Daniel for the receipt.",
    "Daniel said Indian cards always have an issue with auto payments. Offer a way to avoid the same failure at the next renewal, such as another payment method or paying by link."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "52395516704",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Customer needed to be added as a member on their LLC account",
   "s": [
    5,
    5,
    4,
    5,
    5
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Checked the account first and confirmed the exact result: both members now show, at 70% and 30%.",
    "Told Jesse to log out and back in if the dashboard had not updated, which headed off the likely next question."
   ],
   "fix": [
    "Acknowledge the bumpy start Jesse had flagged before moving to the fix. The reply went straight to the account status."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "The only note is a teammate's Summary, with no separate Resolution and no Next Step owner."
   }
  },
  {
   "id": "52784904813",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Cancel new LLC order and refund $297 before state filing",
   "s": [
    3,
    4,
    3,
    4,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Gave a clear answer on the main point: the LLC is already filed and the EIN applied for, so the order cannot be cancelled or refunded.",
    "Replied on this thread as well as the other one, so Azra was not left with an unanswered email."
   ],
   "fix": [
    "Azra asked for written confirmation that nothing had been filed. Give the actual filing date so they can see why the order could not be stopped.",
    "Azra also asked to cancel the whole package and all additional services. Explain what happens to the plan and how to turn off its renewal.",
    "Include the dissolution cost and steps instead of asking Azra to write back for them. They had already asked about a name change on the other ticket, so this reply should have reflected that too."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step does not name an owner."
   }
  },
  {
   "id": "52703845468",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Request in French to cancel subscription and account",
   "s": [
    3,
    5,
    3,
    4,
    4
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Checked the account and gave a direct answer: no subscription on this email, nothing to cancel and no charge coming.",
    "Offered to check a different email address, which covers the most likely reason for the mismatch."
   ],
   "fix": [
    "El Hadji wrote in French and got an English-only reply. Reply in French, or add a French version under the English one.",
    "They asked to cancel the subscription and the account. Say whether the doola account can be closed and how, because that half of the request was not answered before the ticket was closed."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step does not name an owner."
   }
  },
  {
   "id": "52694495073",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Dissolve a Delaware LLC, final tax filing and fees",
   "s": [
    4,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered both questions with an itemised quote: registered agent $99, dissolution $149 plus $320 state fee, short-year return $600, total $1,168.",
    "Explained why a registered agent is needed first and confirmed the 2025 return was already filed."
   ],
   "fix": [
    "Chris said the company had no trading activity. Explain in one line why the $600 short-year return is still needed, since that is the largest cost on the quote.",
    "Add how long the dissolution takes and what happens after they say yes, so they can decide without another round of emails."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step does not name an owner."
   }
  },
  {
   "id": "53287220127",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Asked for login details to finish a bank account application",
   "s": [
    4,
    5,
    4,
    5,
    5
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Cleared up the misunderstanding in the first lines: the bank login is created by the customer directly with the bank, so doola has none to share.",
    "Gave numbered steps plus if/then paths for an existing account, a forgotten password or a different bank, and asked for a screenshot with the password hidden."
   ],
   "fix": [
    "The chat in the ticket showed the Mercury application as Signed up. Lead with logging in or resetting the password, then offer creating an account as the fallback.",
    "Open with a short acknowledgement that the login page was confusing before saying there are no details to share."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step does not name an owner."
   }
  },
  {
   "id": "53093102219",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Wrong EIN showing on Florida state registration",
   "s": [
    3,
    5,
    4,
    3,
    3
   ],
   "category": "Policy & Process",
   "keep": [
    "Explained the cause clearly: the document doola submitted had the correct EIN, the error came from the state's data entry, and a correction request is already in.",
    "Set a realistic timeline of around 15 business days and told Oscar the IRS letter was not needed because it is already on file."
   ],
   "fix": [
    "The first reply said an update would come as soon as there was one. Give a date for the next update, even when the answer is still with another team.",
    "Oscar asked whether the wrong EIN was used on any other filings, tax accounts or documents, and for the fix at no extra cost. Answer both directly. The reply only mentioned the doola company profile.",
    "Oscar asked for written confirmation once the record is corrected. Commit to checking Sunbiz on a set date and writing back, instead of leaving them to check and chase."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "The note for the first update only says it was raised with the ops team, with no Summary, Resolution or Next Step."
   }
  },
  {
   "id": "53195160397",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-25",
   "ranked": true,
   "subject": "Cancel Starter renewal and refund $297",
   "s": [
    5,
    4,
    5,
    5,
    5
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Opened with the outcome: $297 refunded, plan canceled, no further charges, and 7-10 business days for the refund to show.",
    "Spotted that the Wyoming annual report was due December 1, 2026 and not showing as filed, and warned what happens without it or a registered agent."
   ],
   "fix": [
    "The overdue annual report was the most urgent item but sat third in the list with a note to do it first. Put it at number 1."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "53209842077",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-25",
   "ranked": true,
   "subject": "Moved to another provider, stop renewal and reminders",
   "s": [
    5,
    5,
    5,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Confirmed every part of the request: plan and registered agent cancelled, no renewal charge, and reminders stopped.",
    "Gave a specific handover list, including that cancelling with doola does not update the state record and which address needs replacing."
   ],
   "fix": [
    "Ahmed was asked to confirm with the new provider that this year's annual report was filed. Check doola's own records and tell them the answer, since the next due date was already being quoted from there."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "53187955061",
   "agent": "Anna H",
   "pipeline": "Customer Care",
   "date": "2026-12-31",
   "ranked": true,
   "subject": "Cancel Starter plan renewal while LLC is being dissolved",
   "s": [
    5,
    4,
    5,
    5,
    5
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Answered the request first: the plan ends July 27, 2027, will not renew, and stays usable until then.",
    "Connected the cancellation to George's open dissolution request and explained the timeline, registered agent cover and final taxes without being asked."
   ],
   "fix": [
    "The warning to reply quickly if the dissolution was not intended is the most time-sensitive line, but it came last, after the feedback question. Place it right after the dissolution update."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the cancellation reply."
   }
  },
  {
   "id": "52150827191",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-04",
   "ranked": true,
   "subject": "LLC name typo correction before the Michigan filing",
   "s": [
    4,
    5,
    5,
    4,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Confirmed the corrected name and that the backup names were passed along too, so Enzo did not have to repeat anything.",
    "Told Enzo plainly that nothing further was needed and where the formation document will appear."
   ],
   "fix": [
    "Tell the customer the correction is done when it is. The HubSpot note says the LLC name was already updated, but Enzo was only told the Operations Team had been contacted.",
    "Give an expected date for the Michigan formation document instead of only saying it will be uploaded once obtained.",
    "Say whether the correction is free, since the AI Co-Founder had just quoted a $149 amendment fee."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No clear Resolution on the Michigan filing, and it ends in NFA with no Next Step owner for the pending document."
   }
  },
  {
   "id": "52146191408",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-04",
   "ranked": true,
   "subject": "EIN letter has the owner's first name misspelled",
   "s": [
    3,
    5,
    5,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Repeated the exact error and the correct spelling from the signed SS-4, so Dmytro can see the request was understood.",
    "Warm, short reply that says where the corrected letter will land."
   ],
   "fix": [
    "Answer the cost point. Dmytro asked for the fix at no extra cost and the reply never said yes or no.",
    "Give a timeframe for the IRS correction or a date for the next update. The reply only says once the updated letter is obtained.",
    "Keep the ticket open until the corrected letter is delivered. It was closed with the correction only just requested from the EIN Team."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Marked NFA while the corrected EIN letter is still pending, with no Next Step owner or date."
   }
  },
  {
   "id": "52116269990",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-04",
   "ranked": true,
   "subject": "Cannot find the foreign filing document in the dashboard",
   "s": [
    4,
    5,
    5,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Checked the account and found the real cause: the documents sit under a different company profile.",
    "Gave a clear click path to switch companies and open My Documents."
   ],
   "fix": [
    "Name the company profile that holds the documents. Sead was told to select the right one and has to work out which that is."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "52680032641",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Wyoming dissolution status and whether it completes in 2026",
   "s": [
    3,
    5,
    5,
    5,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Mirrored Aditya's four numbered questions, which makes the reply very easy to check.",
    "Gave a concrete estimate of December 24th and was honest that state processing means the date cannot be guaranteed."
   ],
   "fix": [
    "Give the submission date. Aditya asked on what date the filing went to Wyoming and the reply only said it had already been submitted.",
    "Explain what happens if approval slips past January 1, 2027. Avoiding 2027 compliance obligations was the whole reason for writing in.",
    "Reconcile the estimate with the earlier promise. Counted from November 20, December 24th falls after the 15 to 20 business days Aditya quoted, yet the reply says it is within the expected timeline."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Does not record the status or the December 24 estimate, and gives no Next Step owner for the certificate or tax return."
   }
  },
  {
   "id": "52673379876",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Request for doola to call the IRS about a pending EIN",
   "s": [
    4,
    5,
    4,
    4,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Acknowledged the language barrier and gave a direct answer on why a call would not help yet.",
    "Explained that the 147C letter can only be issued once the EIN has been assigned."
   ],
   "fix": [
    "Turn the 6 to 8 weeks into dates. From November 24, 2026 that is about January 5 to January 19, 2027, which saves the customer working it out.",
    "Add an if/then step, such as what doola will do if the EIN has not arrived by the end of that window. Without it the customer has to write in again.",
    "The request was for a status check, not to speed things up. Answer that directly and drop the phrase nothing to be gained, which reads as dismissive."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Marked NFA while the EIN is still pending, with no timeline recorded and no Next Step owner."
   }
  },
  {
   "id": "53283560999",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Add a US business partner and split ownership shares",
   "s": [
    3,
    4,
    5,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Answered the process and cost questions clearly: update the Operating Agreement, no cost, and no IRS or state filing.",
    "Gave numbered steps, a ready template and the list of new member details to send back in the same reply."
   ],
   "fix": [
    "Answer the third question. Ricardo asked how long it would take and the reply gave no timeframe for the review and upload.",
    "Fit the template to the request. Ricardo wants Roxanne's share halved to 25% and the new partner at 25%, but the template has one blank for existing members and does not show how to reduce Roxanne's share.",
    "Set the template apart from the instructions so the long legal text does not run straight into the filings section."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No Next Step saying the customer owes the signed agreement and new member details, only NFA."
   }
  },
  {
   "id": "53198645343",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Confirm a renewal payment after a failed payment notice",
   "s": [
    5,
    5,
    5,
    5,
    5
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Checked the account and confirmed the Tax & Compliance renewal went through, rather than just thanking Bhaskar for the message.",
    "Closed every loose end in three lines: ignore the reminder, services are active, nothing else to do."
   ],
   "fix": [],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "53198644105",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Banking options for a Wyoming LLC run from Vietnam",
   "s": [
    4,
    4,
    5,
    5,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Gave a straight answer that Mercury does not accept applications from Vietnam, and was upfront that doola cannot influence approvals.",
    "Recommended a starting point, Airwallex, and explained which address to use for legal and physical address fields."
   ],
   "fix": [
    "Match the options to the stated needs. Lucas asked for Etsy payouts, Shopify payouts and transfers to Vietnam, and the reply does not say which providers cover all three.",
    "Narrow the list. Six providers were shared with Vietnam eligibility left for Lucas to check one by one, and Wise needs a U.S. physical address that a Vietnam-based owner may not have.",
    "Do not assume history. The reply warns about another decline on your record, but the ticket never mentions a decline."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Does not say which options were recommended, and has only NFA in place of a Next Step with an owner."
   }
  },
  {
   "id": "53255762564",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-29",
   "ranked": true,
   "subject": "Update business description and check compliance steps",
   "s": [
    5,
    5,
    5,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Explained the 50 character limit, offered a sample wording and let Giorgi choose the final text.",
    "Answered the compliance question by state, IRS and brand name, and confirmed nothing would be filed or charged without approval."
   ],
   "fix": [
    "Give the full DBA cost up front. The reply quoted $199 plus the state fee and asked Giorgi to request a quote, instead of stating the fee for the company's state."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Says awaiting response, but does not spell out the Next Step or who updates the profile once the customer replies."
   }
  },
  {
   "id": "53303321089",
   "agent": "Art Flores",
   "pipeline": "Customer Care",
   "date": "2026-12-29",
   "ranked": true,
   "subject": "Update the LLC owner's personal address in Morocco",
   "s": [
    4,
    5,
    5,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Made the change and listed the new address line by line so Rajae could check it at a glance.",
    "Picked up on the worry about missing mail and explained how company mail reaches the dashboard."
   ],
   "fix": [
    "Say whether the change needs to be reported anywhere outside the dashboard, such as the IRS or the state. Rajae wanted their records as owner to stay accurate and the reply only covers the doola dashboard."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "51918979406",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-01",
   "ranked": true,
   "subject": "Why the Wyoming annual report costs $261.25 and a fee waiver request",
   "s": [
    3,
    4,
    4,
    4,
    2
   ],
   "category": "Effort Reduction",
   "keep": [
    "Broke the $261.25 into $62.25 for the state and $199 for doola's filing service, and explained why the state fee applies even with no income.",
    "Declined the waiver kindly and used the customer's own story about building their business instead of a stock refusal."
   ],
   "fix": [
    "Krishnakant said they had only $70 and the state fee is $62.25. Tell them they can file directly on Wyoming's website and pay only the state fee.",
    "The waiver reply ended at no, with no option, due date or next step. Always follow a no with what the customer can do now.",
    "Give the annual report due date so they know how long they have to arrange payment."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The second reply declining the $199 fee waiver has no note."
   }
  },
  {
   "id": "52448520740",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Which address and documents to give Mercury for a compliance check",
   "s": [
    4,
    5,
    3,
    5,
    4
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Explained that doola cannot see the address given to Mercury, and said exactly where the customer can check it.",
    "Separated the personal residential address from the LLC's US business address, which was the root of the confusion."
   ],
   "fix": [
    "Soufiane said they no longer rent in Dubai and use short-term rentals, so a lease or utility bill may not be possible. Speak to that situation directly instead of saying if your current address has changed.",
    "A bank compliance request is stressful. Add one line acknowledging that before going into the details."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "52437877505",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Whether the Wyoming LLC is reinstated and the annual report filed",
   "s": [
    2,
    3,
    3,
    3,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Told the customer where the confirmation will appear once the work is complete."
   ],
   "fix": [
    "Lam asked two things: is the LLC reinstated, and has the annual report been filed. The reply said this is being processed without saying which one, so answer each separately.",
    "The AI Co-Founder had just said no reinstatement request was in progress through doola. Clear up that conflict so the customer knows which answer is right.",
    "Give an expected completion date or a day you will check back. The ticket was closed with the work still in progress and no timeline."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Marked NFAN while the filing was still being processed, with no Next Step owner or date."
   }
  },
  {
   "id": "52473470315",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-10",
   "ranked": true,
   "subject": "Stop the Starter renewal and explain steps to close the LLC",
   "s": [
    3,
    3,
    4,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Confirmed the renewal was cancelled before December 12, gave the exact registered agent end date and was upfront that there is no free grace period.",
    "Listed the specific documents to download and confirmed that nothing paid had been started, as the customer asked."
   ],
   "fix": [
    "Oliver asked for a case reference with the written confirmation, and it was not given or mentioned.",
    "The annual report answer was hard to follow because one sentence mixed the annual report, the 2025 IRS filing and the Certificate of Dissolution. Say plainly whether the annual report is due now, by what date, and what Wyoming needs before it accepts the dissolution."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "52689376682",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-13",
   "ranked": true,
   "subject": "Turn off Starter auto-renewal and confirm it in writing",
   "s": [
    5,
    4,
    3,
    5,
    5
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Confirmed in writing both things the customer asked for: no further charge, and the plan stays active until June 30, 2027.",
    "Warned that automated renewal reminders may still arrive and can be ignored, which prevents a worried follow-up."
   ],
   "fix": [
    "The email came from Nera, but the reply greeted Grace, the name on the account. Check the sender's name before using the one on file.",
    "The customer only wanted auto-renewal off, so we are sorry to see you go did not fit. Adjust the cancellation macro to match the request.",
    "The second paragraph says the services stay active until that date twice. Say it once."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "52682040131",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-13",
   "ranked": true,
   "subject": "Two invoices for the same item and where the refund went",
   "s": [
    3,
    3,
    3,
    5,
    2
   ],
   "category": "Effort Reduction",
   "keep": [
    "Checked the account first and confirmed in the first reply that the second invoice was already refunded, with the date and a bank reference."
   ],
   "fix": [
    "When Yuvraj said the refund was not showing and asked how to find it, the reply repeated the same tracking line word for word. Explain that it went to the card, so they should check the card statement around May 31 and not the bank account.",
    "Put the refund amount, the card it went to and the tracking reference in the first reply. The customer had to write back twice and worked out the answer alone.",
    "Acknowledge the confusion of being invoiced twice and briefly explain why it happened."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The only note covers the first reply; the later replies on the card used and tracing the refund have no note."
   }
  },
  {
   "id": "53171650730",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Paid with the wrong card, wants a refund and to pay again",
   "s": [
    4,
    3,
    4,
    5,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Offered a practical fix: pay again with the right card, then refund the first payment, so service was never paused.",
    "Followed through by cancelling the first subscription, refunding it to the original card and saying when to expect the money."
   ],
   "fix": [
    "Before paying again, Wilder asked you to confirm a full refund, no duplicate subscription charges and no extra fees. The reply only sent the link, so answer each point before asking for a second payment.",
    "State the refund amount in the final confirmation so the customer can match it on their statement.",
    "Tighten the wording. Phrases like the first set of monies as discussed and cancelled and resubscribed are hard to follow. Use short sentences for what was cancelled, what is active and what was refunded."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "53198640710",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Whether IRS letters use up free mail scans and the cost after",
   "s": [
    4,
    5,
    4,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Answered the scan questions directly: IRS and state mail is scanned free, the 5 free scans are for other mail, and each extra scan is $5.",
    "Offered mail forwarding for originals before the customer had to ask."
   ],
   "fix": [
    "Denis asked how they will be notified when a letter arrives. The reply said where the scan is uploaded, but not whether they get an email or need to check the dashboard themselves."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  },
  {
   "id": "53196431791",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-28",
   "ranked": true,
   "subject": "Update on a Wyoming dissolution still showing In Progress",
   "s": [
    4,
    5,
    4,
    5,
    5
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Gave a real status update: mailed to Wyoming on December 14, 15 to 20 business days, around mid-January, with a clear warning about the state outage.",
    "Explained why the dashboard still says In Progress and what will happen once the approval arrives."
   ],
   "fix": [
    "Saying nothing else is needed for the state filing leaves open whether something is needed elsewhere, such as final taxes. State clearly whether anything outside the state filing is still required."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Marked NFAN while state approval is pending, with no owner for uploading the dissolution document."
   }
  },
  {
   "id": "53246714916",
   "agent": "Christabelle Brown",
   "pipeline": "Customer Care",
   "date": "2026-12-31",
   "ranked": true,
   "subject": "File Wyoming annual report by December 31 during state outage",
   "s": [
    5,
    4,
    4,
    5,
    5
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Answered every question: no filing by December 31, no PAD route, the cost, international Visa accepted and renewal can be turned off.",
    "Eased the deadline worry by explaining the usual 60 day window, and was honest that the state has not confirmed extra time."
   ],
   "fix": [
    "The reply is long, and the annual report and Registered Agent plan run together. Use short headings or a numbered list so the two actions, reply approved and pay by January 5, stand out.",
    "Aminul had already tried to file through the state site and was worried about the deadline. Acknowledge that effort before the no, and give the exact total instead of about $261."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "The pending $99 Registered Agent payment link has a date but no named owner."
   }
  },
  {
   "id": "52007345556",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-02",
   "ranked": true,
   "subject": "Delay Starter Plan renewal charge by 4 days",
   "s": [
    3,
    4,
    4,
    5,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Made the change the customer asked for and confirmed the exact new collection date, 7 December 2026."
   ],
   "fix": [
    "The customer also asked to keep services active until the payment. The reply never answered that.",
    "Saying the subscription is \"paused\" can sound like services stop. Explain that only the charge moves and say what stays active."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the billing date change."
   }
  },
  {
   "id": "52130484343",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-03",
   "ranked": true,
   "subject": "What is still pending on a past due annual report",
   "s": [
    3,
    4,
    3,
    5,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Checked the account and gave a clear answer that the IRS and state filings are submitted and nothing is pending."
   ],
   "fix": [
    "The customer asked for a precise explanation. Name each filing, the date it was filed and where to find the copy.",
    "They also asked about doola's yearly fees. The reply did not say whether any fee is due.",
    "The earlier automated reply told them to click File Now. Say plainly that they can ignore those steps, and acknowledge the confusion."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the filing status update."
   }
  },
  {
   "id": "52130662489",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-04",
   "ranked": true,
   "subject": "Correct the member name on an LLC to the owner's own name",
   "s": [
    3,
    4,
    3,
    4,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Fixed the member name, uploaded the updated operating agreement and explained why no additional filing was needed."
   ],
   "fix": [
    "Never answered question 3, whether the change affects the EIN application under IRS review. The ticket was closed with that open.",
    "Question 1 asked which documents already show their name. The reply covered the operating agreement but not the formation document or the SS-4.",
    "The customer said their 1 December message had no answer. Acknowledge that before going into the fix."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the ownership record and operating agreement change."
   }
  },
  {
   "id": "52445694880",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-09",
   "ranked": true,
   "subject": "EIN delayed, customer wants IRS follow up and a firm date",
   "s": [
    3,
    4,
    3,
    3,
    2
   ],
   "category": "Effort Reduction",
   "keep": [
    "Gave the submission date of October 31, 2026 and set out the timelines for each EIN route clearly.",
    "Was honest that an exact EIN date cannot be promised."
   ],
   "fix": [
    "Promised free expedited service if the EIN runs past the expected timeframe but gave no date. With an October 31 submission and 6 to 8 weeks quoted, state the exact date it applies.",
    "The customer said their US bank account was about to be frozen without the EIN. The reply never addressed it or offered anything to show the bank.",
    "Closed the ticket after a complaint and a threat to post publicly, with no date for the next update."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes for any of the four replies, including the complaint about the $300 fee."
   }
  },
  {
   "id": "52693104755",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Status of corrected EIN document after a name correction",
   "s": [
    4,
    5,
    4,
    4,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered both questions in two sentences: still with the IRS, and expected between late December and late January 2027."
   ],
   "fix": [
    "Say what happens next: that doola will send the corrected document when it arrives, and the date you will check in if it has not.",
    "Include the date the correction was submitted so the customer can follow the 60 to 90 day window."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "The only note is a Slack link, with no Summary, Resolution or Next Step."
   }
  },
  {
   "id": "52881988744",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-15",
   "ranked": true,
   "subject": "Correct owner's legal name with Florida and the IRS",
   "s": [
    3,
    4,
    4,
    5,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "The first reply set out two Florida options with cost and speed, including the cheaper annual report route, and explained Form 8822-B step by step."
   ],
   "fix": [
    "The customer asked for the total cost of the annual report filing. The reply only said to \"pay the fees\". Give the figure, or say when it will be confirmed.",
    "The second reply gave three unnumbered answers, and \"our service fee for this is $149\" does not say what it covers. Number the answers to match the questions and name Form 8822-B.",
    "Remind the customer to enter the full legal name when they complete the annual report, since that is the whole point of the filing."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes for either reply, including the customer's choice to use the annual report route."
   }
  },
  {
   "id": "53080770958",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-18",
   "ranked": true,
   "subject": "Confirm registered agent renewal, good standing and open filings",
   "s": [
    5,
    5,
    5,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered every question under its own heading: payment received, registered agent active, good standing in Wyoming and no outstanding filings.",
    "Looked ahead to the 2026 federal return and the 2027 Wyoming annual report and confirmed both are covered by the plan."
   ],
   "fix": [
    "The customer asked for the dashboard to be updated. Say whether the overdue notice will be cleared on our side instead of only telling them to dismiss it."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the renewal and compliance check."
   }
  },
  {
   "id": "53173978628",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-19",
   "ranked": true,
   "subject": "Turn off auto renew on the Starter plan",
   "s": [
    2,
    4,
    3,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Asked for the reason behind the request, then scheduled the cancellation and warned that automated reminders may still arrive."
   ],
   "fix": [
    "Confirmed the cancellation for July 9, 2026, a date already past. The ticket shows the renewal is July 9, 2027. Check the year before sending a billing confirmation.",
    "The first reply said automatic billing cannot be disabled, then the next one scheduled a cancellation. Offer cancellation at renewal in the first reply.",
    "The customer plans to let the LLC dissolve in July. Explain whether they need to file a dissolution and what to do before the plan ends."
   ],
   "notes": {
    "status": "Missing",
    "issue": "One short note covers the cancellation, but the first reply has no note and there is no Resolution or Next Step."
   }
  },
  {
   "id": "53201763690",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-23",
   "ranked": true,
   "subject": "Approve bizfile Online access before a year end cancellation",
   "s": [
    4,
    4,
    4,
    3,
    4
   ],
   "category": "Policy & Process",
   "keep": [
    "Noticed the office was closed until January 4 and asked for the client's email so updates could go to them directly.",
    "Told Laura their message came through blank and asked them to resend it instead of guessing."
   ],
   "fix": [
    "Giuliana asked for an estimated date if same day approval was not possible. The reply said it was being prioritized but gave no date.",
    "The closing message repeats the offer of help several times and never mentions that the access was approved. Confirm the outcome in one line and close."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The only note is a Slack link for the first reply; the later replies and the approval have no note."
   }
  },
  {
   "id": "53206269194",
   "agent": "Dennis Piffen",
   "pipeline": "Customer Care",
   "date": "2026-12-25",
   "ranked": true,
   "subject": "Confirm state fee was received and annual report was filed",
   "s": [
    5,
    5,
    5,
    5,
    5
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Confirmed the payment, the filing date of November 18, 2026 and exactly where to find the report in the dashboard.",
    "Owned the mistaken reminder, apologized and made clear nothing else is due."
   ],
   "fix": [],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the filing confirmation or the reminder sent in error."
   }
  },
  {
   "id": "52448669282",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Asked not to be charged after a tax upgrade offer",
   "s": [
    4,
    5,
    5,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered the worry in the second sentence: the card will not be charged for this offer.",
    "Explained that Natalia's email was an optional upgrade and that nothing is added unless the customer asks for it."
   ],
   "fix": [
    "Told Badar the card is only charged when the current plan renews, but gave no renewal date or amount. Add both so the customer knows exactly when the next charge comes and does not need to write back."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the reply sent on December 7."
   }
  },
  {
   "id": "52398715576",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Cancel the IRS tax filing service only",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered both questions with specifics: the service ends April 1, 2027 and there are no further charges for it.",
    "Confirmed that only the IRS Tax Filing service was canceled and the other services stay as they are, which matched the request."
   ],
   "fix": [
    "Say whether the 2026 tax return is still covered before the service ends on April 1, 2027, and what Vincent must handle alone after that. It is the natural next question after canceling a tax service.",
    "Open with a short line acknowledging the request before moving to the confirmation."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the cancellation confirmed on December 7."
   }
  },
  {
   "id": "52375074330",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Request to add Google Pay (UPI) as a payment option",
   "s": [
    4,
    5,
    5,
    5,
    5
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Was honest that UPI is not available and that no timeline can be promised, while confirming the request was shared with the team.",
    "Offered a new secure payment link to try with another card, which addresses the payment difficulty behind the request."
   ],
   "fix": [
    "Listed only credit and debit cards, while the AI Cofounder had told Abed that bank transfers are also accepted. Confirm or correct that earlier answer so the customer is not left with two versions."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the reply or for sharing the feature request with the team."
   }
  },
  {
   "id": "52702915446",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Missed Wyoming annual report, is the LLC in good standing",
   "s": [
    4,
    5,
    4,
    3,
    4
   ],
   "category": "Policy & Process",
   "keep": [
    "Gave Sam a straight answer: the LLC is delinquent and not in good standing for now, but it has not been dissolved.",
    "Put the risk in context with the December 1 due date, the 60 day window and what restores good standing."
   ],
   "fix": [
    "Promised to let Sam know when the filing is complete but gave no date, then closed the ticket the same day. Give a specific date for the next update and keep the ticket open until the filing is confirmed.",
    "Told Sam the team was already working on the filing while the agent's own note showed the compliance status as Not started. Say that the filing request is open and what the next step is.",
    "Give the expected time for the state to accept the report so Sam knows when good standing should return."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "The note records account facts and a link to the ops ticket, but has no Resolution and no Next Step with an owner."
   }
  },
  {
   "id": "52737143433",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Check whether a BE-13 was filed at formation",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Checked the records and stated clearly that no BE-13 or Claim for Exemption was filed, and that doola does not offer it as a one-off.",
    "Gave Tom a usable route forward with the BEA eFile site and the contact who can confirm which form applies."
   ],
   "fix": [
    "The company was formed in February 2026, so warn Tom to ask the BEA about the filing deadline and what to do if it has passed. The reply gives no sense of urgency.",
    "Add a short line acknowledging that this leaves Tom with something to sort out. The reply moves straight from no to an external link."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the records check and reply sent on December 14."
   }
  },
  {
   "id": "53211643716",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Introduction to Kintsugi for sales tax registration",
   "s": [
    4,
    5,
    5,
    5,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Warm and clear: returned the holiday greeting, recognized why sales tax answers matter and was upfront that an introduction is not possible.",
    "Gave two routes, the doola partner link and the Kintsugi Support Center."
   ],
   "fix": [
    "Ramla had already tried to reach Kintsugi and requested a demo on their website with no reply. Acknowledge that and explain why the partner link or Support Center should work better than what was already tried.",
    "Tell Ramla what to do if Kintsugi still does not respond, for example reply here by a set date, so the customer is not left chasing a partner alone."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the reply sent on December 21."
   }
  },
  {
   "id": "53190040603",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Five tax and compliance questions for a new Wyoming LLC",
   "s": [
    4,
    5,
    4,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Checked the plan first, then answered under a label for each topic, so all five questions were easy to follow.",
    "Gave concrete guidance on the records needed for Form 5472 and confirmed the 1099 task can be marked as not applicable."
   ],
   "fix": [
    "The customer asked whether Form 5472 needs an upgrade or additional fee. The reply named the Tax & Compliance plan but not its price, so the customer cannot plan the cost without looking it up.",
    "The sales tax question still had an unfilled choice between Amazon FBA, a 3PL, dropshipping or sales outside the U.S. Ask which one applies, because the answer depends on it.",
    "Confirm the $60 Wyoming state fee the customer quoted instead of only saying the fee is separate."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the reply sent on December 21."
   }
  },
  {
   "id": "53307907978",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-30",
   "ranked": true,
   "subject": "New York state notice faxed, wants doola to send it too",
   "s": [
    3,
    4,
    4,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Reviewed the form closely and spotted that the business code 253940 may be a switched version of 523940.",
    "Confirmed from the receipt that the fax was delivered on December 30, within the 15 days on the notice."
   ],
   "fix": [
    "Schneur said it was important that doola share the document too. The reply never said whether doola can send it to the state, and the choices offered were only keep for reference or something else. Name that option and answer it.",
    "Closed the ticket the same day with two questions still open to the customer. Keep it open until the request and the business code are settled.",
    "Explain what to do if the code is wrong, such as whether a corrected form must be faxed again and by when."
   ],
   "notes": {
    "status": "Missing",
    "issue": "Only an automatic attachment note exists. The agent's reply on December 30 has no note."
   }
  },
  {
   "id": "53259598203",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-30",
   "ranked": true,
   "subject": "Unexpected plan cancellation email explained",
   "s": [
    5,
    5,
    5,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Confirmed Chirag had changed nothing, took ownership of the unexplained email and gave the real reason: two overlapping plans.",
    "Corrected the October message that both plans would renew and set out exactly what ends on January 16 and what renews on March 12."
   ],
   "fix": [
    "The reply reveals that Starter stayed active after the March 2026 upgrade. Address whether the customer paid for both plans during that time and whether anything is owed back, since that is the likely next question."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the plan overlap explanation sent on December 30."
   }
  },
  {
   "id": "53297333583",
   "agent": "Doris R",
   "pipeline": "Customer Care",
   "date": "2026-12-30",
   "ranked": true,
   "subject": "Is the renewal price in USD or CAD",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered the currency question with the full picture: Business-in-a-Box renews December 31, 2026 for $2,999 USD per year.",
    "Connected David to the plan options Harman had already sent and stated what happens if there is no reply."
   ],
   "fix": [
    "The reply gave David only until the end of that day while the customer was on leave. Repeat that the renewal can also be stopped in the dashboard under Settings, then Subscription, so there is a quick way to act without finding another thread.",
    "Acknowledge the tight deadline and that David is away, instead of only restating the cutoff."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No note on the ticket for the reply sent on December 30."
   }
  },
  {
   "id": "52150342147",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-03",
   "ranked": true,
   "subject": "US address, banking and Shopify Payments for a non-US owner",
   "s": [
    4,
    4,
    5,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Owned that the last reply left the address question open, then worked through all six topics under clear labels.",
    "Was honest about limits: said Shopify publishes no timeline and declined to guess, and named the common reasons for refusal."
   ],
   "fix": [
    "The customer asked which banks you have actually seen approve clients like them, and named Wise Business. The reply recommended Mercury and Relay but never addressed Wise or said whether real approvals had been seen.",
    "The customer said they cannot use their home address. Say plainly what that means for the application if they still cannot provide it, instead of only repeating that it is required.",
    "Put the actions in a short ordered list at the end (address, bank, website, Shopify) so a long reply turns into a plan."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket."
   }
  },
  {
   "id": "52149911373",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-04",
   "ranked": true,
   "subject": "Registered agent expiry, renewal price and annual report",
   "s": [
    4,
    5,
    5,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Protected the account: did not share renewal dates or pricing with an assistant writing from an email not on file, and explained why politely.",
    "Still gave useful general information and a clear way forward, with the dashboard or a reply from the owner's email on file."
   ],
   "fix": [
    "The question about whether the annual report is part of the service was only partly answered. Say which doola plans include it as well as quoting the $199 standalone service.",
    "Offer a way for the owner to authorize the assistant, so the next request does not hit the same block."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket for either reply."
   }
  },
  {
   "id": "52401488245",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Which US tax form to give JVZoo and Form 5472 cost",
   "s": [
    5,
    4,
    5,
    5,
    5
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Answered all three questions with a clear pick (W-8BEN in the owner's own name) and explained why the W-8BEN-E and W-9 do not fit.",
    "Gave both buying options with prices, $1,500 for the filing alone or $1,999 a year for the plan, and flagged checking name matching with JVZoo and Payoneer before the first payout."
   ],
   "fix": [
    "The customer numbered three questions. Number the answers the same way so each one is easy to find.",
    "Trim the ending. Two closing paragraphs repeat the same offer of help after the real next step."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket."
   }
  },
  {
   "id": "52418949443",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-09",
   "ranked": true,
   "subject": "File California LLC cancellation and confirm the cost",
   "s": [
    4,
    5,
    4,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Opened with a direct yes, then gave exact dashboard steps and made clear that Brett, as account holder, has to start it.",
    "Set expectations on timing (15 to 20 business days, December requests usually finalized in January) and flagged closing state tax accounts separately."
   ],
   "fix": [
    "The customer asked what it would cost and got \"$149, plus any state fee\". State the California fee amount, or say it is zero, so they have a real total.",
    "Say which tax return is likely to apply to this company. Listing $1,500 and $600 with \"if needed\" leaves them guessing about the biggest cost."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket."
   }
  },
  {
   "id": "52377761931",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-11",
   "ranked": true,
   "subject": "Locate and forward a DHL check sent to the Delaware address",
   "s": [
    4,
    5,
    5,
    4,
    4
   ],
   "category": "Policy & Process",
   "keep": [
    "The second update was excellent: confirmed the original check still existed, gave the December 11 deadline and the cost, and told the customer exactly what to reply.",
    "Explained honestly why the check never reached the dashboard and owned it as our miss."
   ],
   "fix": [
    "The first holding reply promised \"everything you need in one update\" with no date. Give a specific day for the next update.",
    "A teammate had told the customer the original could no longer be mailed. Say clearly that this earlier message was wrong when giving the corrected answer.",
    "The last reply promises tracking details with no expected date. Give an estimated ship date or a day you will check in."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The December 9 update has no note, and the agent's other notes are only links with no Summary, Resolution or Next Step."
   }
  },
  {
   "id": "52995702061",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-16",
   "ranked": true,
   "subject": "Correct company records, amend Articles and quote the fees",
   "s": [
    4,
    4,
    5,
    4,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Fixed the free items first (full legal name, building number, page 1 of the EIN letter) and listed them before asking for anything.",
    "Gave the exact written quote requested, $209 plus $149 for a total of $358, and confirmed nothing would be filed or charged without approval."
   ],
   "fix": [
    "Item 7 was not answered. The customer asked which old documents still show the short name, a Libya address, the wrong building number or Sheridan as principal address, and how each would be fixed.",
    "The ticket was closed with the reply while the $358 approval and both filings were still pending. Keep it open until the work is done.",
    "Break up the banking paragraph. The customer asked five separate banking questions, so answer them as a short list."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket, including for the profile changes and the $358 quote."
   }
  },
  {
   "id": "53210078058",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Best long-term price and full scope for Tax and Compliance",
   "s": [
    3,
    4,
    4,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Listed clearly what the plan covers and what it does not: state fees, state returns and done-for-you bookkeeping.",
    "Was upfront that $1,499 covers the first year only and could not be fixed for two years."
   ],
   "fix": [
    "Three questions were left unanswered: whether BE-13 can be included, whether price changes with revenue, and who is responsible for filing errors. Help with government notices and penalties was not addressed either.",
    "The customer was told full answers would follow, but with no date. Commit to a day.",
    "The ticket was closed right after the reply with those answers still owed. Keep it open until the customer has them."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket, so the open BE-13, pricing and liability questions are not recorded."
   }
  },
  {
   "id": "53284585891",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-28",
   "ranked": true,
   "subject": "Add a 50/50 member from January 1 without extra fees",
   "s": [
    5,
    5,
    5,
    4,
    5
   ],
   "category": "Policy & Process",
   "keep": [
    "Gave the written confirmation requested and corrected our earlier wrong advice that Form 8832 was mandatory at $149, with a direct apology.",
    "Covered each filing one by one, gave the 2026 and 2027 return due dates with the legal basis, and asked for the agreement and identity checks in one reply before changing ownership."
   ],
   "fix": [
    "The ticket was closed with the reply while the signed agreement, the verification and the dashboard update were all outstanding. Keep it open until the 50/50 change is confirmed."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket, so the corrected advice and pending documents are not recorded."
   }
  },
  {
   "id": "53291295795",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-29",
   "ranked": true,
   "subject": "Using the registered agent address in email footers",
   "s": [
    5,
    4,
    5,
    4,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered all three address questions, listed the address types that are accepted, and gave a partner option with setup steps.",
    "Took the annual report download on personally, told the customer not to pay any reminders, and explained why the ticket was closing while the follow-up stayed open."
   ],
   "fix": [
    "Asked only for the receipt first, then came back for the completed annual report. Ask for both in the first message.",
    "Commit to a check-in date even when the state has no return date, for example a weekly update until the report is downloaded.",
    "The annual report section was longer than the answer to the question asked. Lead with one line asking if it is already filed, then give the steps only if needed."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket for any of the three replies, including the promised follow-up."
   }
  },
  {
   "id": "53257024806",
   "agent": "Harman Singh",
   "pipeline": "Customer Care",
   "date": "2026-12-30",
   "ranked": true,
   "subject": "When will the paid Certificate of Good Standing arrive",
   "s": [
    4,
    5,
    3,
    3,
    3
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Confirmed the payment was received, gave the real reason for the delay (the Wyoming site has been down since December 20) and said no second payment is needed.",
    "Recognized that the certificate is needed to open a bank account, which the customer had not repeated in this message."
   ],
   "fix": [
    "The customer wrote in Spanish and got an English-only reply. Reply in Spanish, or add a Spanish translation.",
    "The customer asked when it will arrive. If the state has no date, commit to a day for the next update so they do not have to ask again.",
    "The ticket was closed while the paid certificate was still not requested or delivered. Keep it open until it is sent."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket, so the pending certificate request is not recorded."
   }
  },
  {
   "id": "52375195220",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-05",
   "ranked": true,
   "subject": "EIN notice lists the wrong sole member, asks for SS-4 check",
   "s": [
    3,
    4,
    4,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Explained clearly why Alaa's name sits on line 7a and why \"SOLE MBR\" follows it on the notice, under short labelled headings.",
    "Told Alaa exactly where to find the Operating Agreement: Company tab, My Documents."
   ],
   "fix": [
    "Never confirmed whether the signed SS-4 is the exact version sent to the IRS, which was Alaa's first request. Answer it, or say who is checking and by what date.",
    "Skipped the membership certificate and member ledger, and never said outright whether a correction is needed or that no changes would be made without Alaa's approval.",
    "Stated as fact that Alaa controls another company although Alaa never said so. Confirm it before building the explanation on it, and do not close with these questions open."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No Next Step or owner, and the unanswered SS-4 check and member ledger request are not recorded."
   }
  },
  {
   "id": "52380755091",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-05",
   "ranked": true,
   "subject": "How to dissolve an unused LLC before the February renewal",
   "s": [
    3,
    3,
    4,
    4,
    3
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Tailored the Wyoming section to Oliver's company: first Annual Report due February 1, 2027, and no report fees if the dissolution is approved before then.",
    "Gave the dashboard path and itemised the fees, including $149 plus $60 for the Certificate of Dissolution."
   ],
   "fix": [
    "Never addressed the subscription renewing on February 23, 2027, although Oliver asked how to avoid recurring fees. Say whether dissolving stops the renewal or whether it must be cancelled separately.",
    "Oliver asked which tax filings are outstanding for an LLC with no revenue. Listing $1,500 and $600 options as \"if applicable\" does not say which one applies to them.",
    "The reply is a long run of single lines with two different timelines, 15 to 20 business days and 1 to 2 weeks. Lead with the recommended action, one timeline and one total cost."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No Next Step or owner, and the February 23, 2027 renewal concern is not recorded."
   }
  },
  {
   "id": "52445053785",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Final tax return and future charges after dissolution",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Answered all three questions in order with the specifics: Form 5472 with pro forma 1120, due March 15, 2027, $600 to file, and the plan ending June 22, 2027 with no renewal.",
    "Told Enzo up front which 2026 transaction records the tax team will need."
   ],
   "fix": [
    "Include the steps to order the $600 Short-Year Tax Return in the same reply, so Enzo can start without writing back to ask for them."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Concern and Resolution are thorough, but there is no Next Step or owner for the $600 filing offer."
   }
  },
  {
   "id": "52432873256",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-09",
   "ranked": true,
   "subject": "Cancel subscription and waive the outstanding balance",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Confirmed all three requests in writing in two sentences: plan canceled immediately, no future charges, and the unpaid invoice voided.",
    "Listed what Sofyane now has to handle alone: registered agent, state annual reports and IRS filings."
   ],
   "fix": [
    "Sofyane explained a difficult financial situation and it went unacknowledged. Add one line recognising it before confirming the cancellation.",
    "Mention the option to dissolve if the company is no longer in use, since the reminder lists ongoing obligations but no way to end them."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next step is \"na\" with no owner, and the voided invoice is not recorded."
   }
  },
  {
   "id": "52674462473",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Complaint about delayed formation and an unanswered ticket",
   "s": [
    3,
    4,
    2,
    3,
    3
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Checked the account and gave a real status: state formation completed that day, EIN in progress, documents available in the Documents section."
   ],
   "fix": [
    "Periklis was angry, called the delay unacceptable and asked if doola was a scam. \"I understand how important it is for you to verify the status\" ignores that. Apologise for the delay and address the concern directly.",
    "Never mentioned the earlier support ticket Periklis said had gone unanswered for three days.",
    "\"We'll notify you as soon as the EIN has been obtained\" gives no date. Give an expected EIN timeframe and a committed date for the next update."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No Next Step owner or date for the EIN update, and the complaint about the delay and unanswered ticket is left out."
   }
  },
  {
   "id": "53063489129",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-18",
   "ranked": true,
   "subject": "Whether a BE-13 exemption claim was filed for the LLC",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Gave a definite answer after checking the account: no BE-13 was filed, it is not in the Starter plan, and doola does not offer it on any plan.",
    "Offered two ways forward: file directly with the BEA, or have a tax or legal professional confirm whether it applies."
   ],
   "fix": [
    "The link goes to the BEA home page. Point to the BE-13 page itself so the customer does not have to search for the form.",
    "Replace the stock opener \"It's my pleasure to assist you for today\" with a line about the customer's compliance concern."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Concern and Resolution are clear, but there is no Next Step or owner."
   }
  },
  {
   "id": "53218186936",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Refund request after feeling unsupported",
   "s": [
    5,
    5,
    3,
    5,
    4
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Gave a clear refund decision with the reason: the Kentucky registration was done and the EIN was obtained on November 17, 2026.",
    "Confirmed without being asked that the dissolution was filed, where the Articles are, and that the Starter plan will not renew."
   ],
   "fix": [
    "Asen said they were left without much help after buying the LLC, and the reply never acknowledged it. Recognise that experience before giving the refund decision.",
    "Say whether anything is still owed after the dissolution, such as a final tax return, so Asen knows if they are fully finished."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "No Next Step or owner, and the complaint about lack of support is not recorded."
   }
  },
  {
   "id": "53334199435",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-31",
   "ranked": true,
   "subject": "File California Statement of Information before plan ends",
   "s": [
    2,
    3,
    2,
    2,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Linked the dashboard and named the tab and button that start a filing."
   ],
   "fix": [
    "Paul asked doola to file the California Statement of Information with details already confirmed. The reply was a general Annual Report macro that never mentioned California, the Statement of Information or the $25 fee.",
    "Paul said they could not find the filing button and asked for a direct payment link. Sending them back to the dashboard to find a button repeats the problem. Check that the filing shows on their account, then send the exact link.",
    "Ignored the November 16 follow-up and the January 13 plan end date, then closed the ticket with the filing not started. Confirm it will be filed before that date and commit to when the copy will be sent."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next step is \"na\" with no owner although the filing is still pending, and the January 13 and January 31 dates are missing."
   }
  },
  {
   "id": "53378424999",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-31",
   "ranked": true,
   "subject": "Resale certificate for a non-US owner without SSN or ITIN",
   "s": [
    5,
    5,
    4,
    5,
    5
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Said plainly that doola does not offer resale certificates, then closed off the cost, yearly plan and refund questions in one sentence.",
    "Referred Riazuddin to a specific provider and tied it to their situation as a non-US owner without an SSN or ITIN."
   ],
   "fix": [
    "Swap the stock opener \"It's my pleasure to assist you for today\" for a line that recognises Riazuddin needs this to buy from a supplier."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Concern and Resolution are clear, but there is no Next Step or owner."
   }
  },
  {
   "id": "53391934223",
   "agent": "Maricar Joyce Deocampo",
   "pipeline": "Customer Care",
   "date": "2026-12-31",
   "ranked": true,
   "subject": "Confirm Starter payment and what is needed for a no-revenue year",
   "s": [
    5,
    5,
    3,
    5,
    4
   ],
   "category": "Empathy & Tone",
   "keep": [
    "Confirmed the payment and the December 30, 2027 renewal date first, then explained that a no-revenue LLC still files Form 1065 with K-1s by March 15, 2027.",
    "Laid out both filing options with prices, the discount deadline and the January 6, 2027 date when the tax form opens."
   ],
   "fix": [
    "Greeted the customer as Thomas, a name that appears nowhere in their message and does not match their sender details. Check the name before sending.",
    "Point out that the discounted plan at $1,499.25 costs slightly less than the $1,500 one-time filing and also covers the Wyoming annual report, so the choice is easy to make before the December 31 deadline."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Concern and Resolution are detailed, but there is no Next Step or owner for the tax filing decision."
   }
  },
  {
   "id": "52007357768",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-02",
   "ranked": true,
   "subject": "Why a $70 annual report charge applied on a paid plan",
   "s": [
    4,
    5,
    4,
    4,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Explained plainly that the $70 is Washington's state fee and not a doola charge, and that the Tax and Compliance plan covers the filing work.",
    "Told the customer the annual report is required every year even with no business activity."
   ],
   "fix": [
    "The customer said there was no business in 2026 and asked if anything was needed. \"You don't need to do anything else\" only covered the state report, so say what happens with the federal return too.",
    "The customer asked for this kind of information by email so they do not miss it. The first reply only pointed to the dashboard, so they had to ask again.",
    "Agreed to email once the filing is done, then sent the closing message with no expected date and no word on who will follow up."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket for either of the two replies."
   }
  },
  {
   "id": "52126617409",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-04",
   "ranked": true,
   "subject": "How to pay a renewal now with the promised discount",
   "s": [
    3,
    4,
    4,
    3,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Got the 10% discount applied to the renewal and confirmed the exact amount ($1,799.10) and date (December 9), so the customer had nothing left to do.",
    "Owned the mistake and apologised for steps that did not match the customer's account."
   ],
   "fix": [
    "Said \"Yes, you can pay now\" and then gave steps that depended on \"if you see an option to renew\". The chat in the ticket already said there was no bill to pay, so check the account before sending steps.",
    "The holding reply only said \"I'll get back to you with an update\". Give a date for the next update.",
    "Never acknowledged the complaint about daily renewal emails for two weeks. Address it and say whether they will stop."
   ],
   "notes": {
    "status": "Missing",
    "issue": "Only a Slack link was logged; no Summary, Resolution or Next Step for any of the replies."
   }
  },
  {
   "id": "52133450028",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Update line 9a and LLC name on the SS-4 before signing",
   "s": [
    3,
    5,
    4,
    3,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Explained what the SS-4 is, why it matters and what the IRS expects in plain language, and told the customer not to sign until the review was done.",
    "Came back with a clear outcome: line 1 shows the approved LLC name, the form is ready to sign, and what happens after signing."
   ],
   "fix": [
    "The customer quoted the SS-4 instructions for the line 9a wording. The reply said it was not needed but never addressed that instruction, so explain why it does not apply or have it rechecked.",
    "Two holding replies said to wait for the team with no date. Commit to when the next update will come.",
    "Used the old LLC name right after the customer had written in with the approved name. Use the corrected name straight away."
   ],
   "notes": {
    "status": "Missing",
    "issue": "Only a Slack link was logged for the first update; the other two replies have no note."
   }
  },
  {
   "id": "52776139065",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Mercury account fees and SS-4 line 6 question",
   "s": [
    4,
    3,
    4,
    5,
    3
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Opened with a direct answer on fees: nothing from doola to start the application, and no application, setup or monthly fees from Mercury.",
    "Gave a clear answer on line 6 with the reason, and confirmed the signed SS-4 is on file and will be faxed after formation."
   ],
   "fix": [
    "The customer only asked about fees before the LLC was formed, but got the full Mercury application guide plus a phone number offer. Answer the question, then offer the guide for when the company is approved.",
    "When asked if all the details are good, the reply was \"Yes, please check the dashboard for the details to double-check\". Confirm what was checked, such as name, address and line 18, instead of handing it back."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket for any of the four replies."
   }
  },
  {
   "id": "52717827257",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Which ID document was used to create the LLC",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Checked the file and answered directly: neither the passport nor the DNI was used, and both filings carry only a name and address.",
    "Showed exactly where to view both filings in the dashboard so the customer can confirm it."
   ],
   "fix": [
    "\"Your IDs are typically used to open the bank account\" is general. Say which ID is on file, or which one to use for the bank, so the customer does not need to ask next."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket."
   }
  },
  {
   "id": "53289050452",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Wyoming filing, federal tax and renewal pricing questions",
   "s": [
    3,
    3,
    4,
    4,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Mirrored the customer's four numbered points and opened by confirming nothing would be charged, filed or upgraded without approval.",
    "Gave concrete dates and scope: annual report due January 1, 2027, federal filing due April 15, 2027, and what the $1,500 filing leaves out."
   ],
   "fix": [
    "Left direct questions unanswered: whether the renewal is $297, whether the $150 consultation comes with written conclusions, and when the $1,499.25 promotion expires.",
    "The customer asked for information only, but the tax questions were answered with steps to buy Annual Tax Filings. Offer the $150 consultation first, or get the reference ID and W-7 answers for them.",
    "The consultation details appear twice because a macro was pasted under a summary that already covered them. Trim the duplicate, and close the ticket only once every point is answered."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket."
   }
  },
  {
   "id": "53071261345",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Wyoming annual report asset questions before filing",
   "s": [
    5,
    5,
    4,
    5,
    4
   ],
   "category": "Effort Reduction",
   "keep": [
    "Led with what mattered most: the license tax is the $60 minimum either way, so the answer does not change the cost.",
    "Gave clear if/then guidance on which balance sheet date to use, and was honest that the asset declaration is the signer's decision."
   ],
   "fix": [
    "The customer said they would send the details and balance sheet in January, and the reply was a generic closing message. Confirm the plan and remind them to submit through the dashboard at least 5 business days before February 1."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket for any of the three replies."
   }
  },
  {
   "id": "53193191809",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-28",
   "ranked": true,
   "subject": "Delaware franchise tax report cost, steps and timing",
   "s": [
    4,
    5,
    4,
    5,
    5
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Confirmed the $225 breakdown ($175 plus $50) and that the $199 service fee does not apply on the Tax & Compliance plan.",
    "Set out numbered steps from January 1 with the exact details to prepare, and was honest that mid-February is a realistic target and not a promise."
   ],
   "fix": [
    "The customer asked whether a card processing fee applies. \"You'll see the itemised total before you pay\" does not answer it, so say yes or no, or say it needs checking.",
    "Said the $199 fee \"doesn't apply on that plan\". Confirm that this customer's own account is on the plan, since that was the question."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "The only note was written by a teammate and has a Summary but no Resolution or Next Step with an owner."
   }
  },
  {
   "id": "53203019921",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-29",
   "ranked": true,
   "subject": "Overdue Q4 estimated tax payment on the dashboard",
   "s": [
    4,
    4,
    5,
    5,
    4
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Eased the worry first by explaining that the Overdue label is a dashboard reminder and not an IRS demand, with a sincere apology.",
    "Covered the no-revenue case fully: normally no Q4 payment, how to mark the card not applicable, and that Form 1120 is still due April 15, 2027."
   ],
   "fix": [
    "The tax consultation is explained in one paragraph and then again in a pasted macro. Keep one version so the November documents request stays easy to spot.",
    "The customer also asked in their second ticket why they were not told about the deadline. That ticket was merged into this reply, but the question was never answered."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The only note is an automatic file attachment entry; the reply has no note."
   }
  },
  {
   "id": "53198686805",
   "agent": "Minakshi Banik",
   "pipeline": "Customer Care",
   "date": "2026-12-29",
   "ranked": true,
   "subject": "Form 1065 exemption for an LLC with no 2026 activity",
   "s": [
    2,
    3,
    4,
    3,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Was honest in the second reply about not being a tax expert and not wanting to guess.",
    "Gave a safe interim step: keep March 15, 2027 on the calendar and leave the reminder on until the tax team confirms."
   ],
   "fix": [
    "Told the customer to file Form 1065 without addressing the exemption they asked about, and then could not support that answer when they quoted the IRS instructions. Get the exemption confirmed before giving a firm answer.",
    "The customer asked twice for the tax team to confirm and was told to forward the thread themselves. Get the answer for them and commit to a date, and keep the ticket open until the exemption question is answered.",
    "Left an unfinished sentence (\"If you'd like a tax professional to review your situation first,\") running into a pasted macro. Proofread where macros join your own text."
   ],
   "notes": {
    "status": "Missing",
    "issue": "No notes on the ticket for either reply."
   }
  },
  {
   "id": "52388556553",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Could not find the documents to sign on the dashboard",
   "s": [
    4,
    5,
    4,
    5,
    4
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Checked the account and gave a definite answer: the signed SS-4 is received, it is in the documents section, and there is nothing to sign right now.",
    "Explained that the formation request is now with the filing team, so the customer knew what happens next."
   ],
   "fix": [
    "Explain why the customer still got an email saying the formation could not be processed, and tell them whether they can ignore it.",
    "Give an expected timeframe for the state filing. The reply only says the customer will be notified when the document arrives."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step is NA with no owner, although the state filing was still pending with the filing team."
   }
  },
  {
   "id": "52374954142",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Needed proof of address for Amazon verification by December 13",
   "s": [
    3,
    3,
    3,
    5,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Said clearly that the registered agent address will not work for Amazon and offered two alternatives: the customer's own physical address or a leased US address through a partner.",
    "Gave numbered sign-up steps for the partner option."
   ],
   "fix": [
    "Answer the three document requests directly. The customer asked for a service agreement, an invoice or receipt, and a letterhead letter, and the reply never says whether doola can provide any of them.",
    "Address the December 13 deadline. Say whether the partner lease could realistically be ready in time, or which option is fastest.",
    "Proofread and simplify the main explanation. It has a typo (\"ot inform\") and the sentence about who cannot verify the address is hard to follow."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step is NA with no owner, and the December 13 deadline is not recorded."
   }
  },
  {
   "id": "52123210645",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-07",
   "ranked": true,
   "subject": "Asked for the SS-4 fax date and an IRS check on the EIN",
   "s": [
    2,
    4,
    3,
    3,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Gave the exact application date, November 24, and a clear 6 to 8 week IRS timeline."
   ],
   "fix": [
    "Never answered whether doola could call the IRS as Third Party Designee to check for an assigned EIN. The customer asked for a check in both messages and wrote \"If this is not possible, please let me know\", so a plain yes or no was needed.",
    "The second reply repeated the same date and timeline as the first. Add something new, such as the date range the 6 to 8 weeks points to and what happens if the EIN is not in by then.",
    "Confirm that the SS-4 went by fax, which was the customer's first question. Close the ticket only once the open question is answered."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Both notes have Next Step NA with no owner, and neither records the request to check with the IRS."
   }
  },
  {
   "id": "52693413192",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Confirm main login email and restore account access",
   "s": [
    4,
    4,
    4,
    5,
    3
   ],
   "category": "Effort Reduction",
   "keep": [
    "Checked the account first and confirmed the email was already linked to the company, instead of sending the request around again.",
    "Told the customer what to send if the login fails: a screenshot of the error."
   ],
   "fix": [
    "Include the login steps and password reset steps in the same reply, so the customer can fix a failed login without writing back.",
    "Confirm that the formation documents and EIN information will be visible after login, since the customer asked for access to those by name."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step is NA with no owner, although the customer still had to test the login."
   }
  },
  {
   "id": "52671661103",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "No response received about an IRS notice",
   "s": [
    5,
    4,
    4,
    5,
    5
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Worked out from a one-line message that the customer meant the IRS Letter 3852C thread, found the tax team's answer and pasted it into the reply so they did not have to search for it.",
    "Made the action clear: review and sign the response in RightSignature, and check spam if the email is not there."
   ],
   "fix": [
    "Put the action first in one line (sign the RightSignature request), then add the pasted detail underneath.",
    "Remove the pasted closing line \"just reply to this email\". It conflicts with the instruction to reply on the tax team's thread."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step is NA with no owner, although the customer still had to sign and the tax team still had to fax the response."
   }
  },
  {
   "id": "52445880333",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-14",
   "ranked": true,
   "subject": "Immediate cancellation, card removal and refund request",
   "s": [
    2,
    3,
    3,
    2,
    2
   ],
   "category": "Policy & Process",
   "keep": [
    "Gave a reason for declining the refund: the company was already filed and the EIN obtained.",
    "Offered to cancel right away without a refund if the customer still wanted that."
   ],
   "fix": [
    "The customer asked twice for immediate cancellation and wrote \"not at the end of the term\", but the subscription was set to end on June 17, 2027. Confirm the no-refund trade-off before choosing a date, or carry out the request as written.",
    "Never answered the request to remove the saved payment card, which was in both customer messages.",
    "Lead with the refund decision and the cancellation date choice. They sit at the bottom of the reply, below a compliance reminder about risks the customer had already accepted."
   ],
   "notes": {
    "status": "Missing",
    "issue": "The first reply on December 11 has no note, and the only note has no owner on the Next Step."
   }
  },
  {
   "id": "53093262950",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-18",
   "ranked": true,
   "subject": "Incorporation date and certificate copy without dashboard access",
   "s": [
    3,
    4,
    3,
    5,
    2
   ],
   "category": "Effort Reduction",
   "keep": [
    "Gave clear password reset steps that got the customer back into the account.",
    "Attached the formation document in the last reply and offered to raise the pop-up error with the technical team."
   ],
   "fix": [
    "Send the document the first time it is requested. The customer said they could not access the dashboard and asked for it by email three times before it was attached.",
    "State the Delaware incorporation date in the reply. The customer asked for it twice and no message gives it or says it is on the certificate.",
    "Answer the question about which sign-in method the account was created with, instead of only sending general reset tips."
   ],
   "notes": {
    "status": "Missing",
    "issue": "Three replies were sent but there is only one note, and its Next Step is NA with no owner."
   }
  },
  {
   "id": "53179279023",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-21",
   "ranked": true,
   "subject": "Dissolution timing versus the February 1 annual report",
   "s": [
    2,
    3,
    3,
    3,
    2
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Confirmed the dissolution payment was received and the request is with the filing team, and gave the state's usual 15 to 20 business day processing time."
   ],
   "fix": [
    "Never answered whether the annual report is still needed if the dissolution is not accepted by February 1, 2027, or whether it is included in the plan or costs extra. Those were two of the three questions asked.",
    "Tie the 15 to 20 business days to the February 1 date. Say whether it is likely to be done in time and what the customer should do if it is not.",
    "Check links before sending. The documents link is misspelled as \"douments\", so it will not take the customer to the right page."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step is NA with no owner, and the annual report questions are not recorded."
   }
  },
  {
   "id": "53209518880",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-24",
   "ranked": true,
   "subject": "Dissolve a Wyoming LLC before December 31, with total cost",
   "s": [
    3,
    3,
    4,
    4,
    3
   ],
   "category": "Accuracy & Completeness",
   "keep": [
    "Was upfront that a December 31 dissolution is not possible, and explained both the Wyoming outage and the 15 to 20 business day processing time.",
    "Listed each fee separately, with the processing fee and the state fee shown for each filing."
   ],
   "fix": [
    "Correct the tax year in the template. It says a company active in 2026 and dissolved in 2027 needs a full 2025 return, which does not match the years in the same sentence.",
    "Answer the expedited option question directly, and say whether to submit the request now or wait until the Wyoming site is back. The reply says nothing can be filed and then explains how to submit.",
    "Give the total cost the customer asked for, based on their own plan, instead of a price list with \"if applicable\" items for them to add up."
   ],
   "notes": {
    "status": "Incomplete",
    "issue": "Next Step is NA with no owner, although filing depended on the Wyoming site coming back."
   }
  },
  {
   "id": "53302728757",
   "agent": "Shubham Bajaj",
   "pipeline": "Customer Care",
   "date": "2026-12-30",
   "ranked": true,
   "subject": "Mailing address and IRS mail scans on the Registered Agent plan",
   "s": [
    5,
    4,
    4,
    5,
    4
   ],
   "category": "Clarity & Structure",
   "keep": [
    "Gave a direct yes to both questions: the address stays as the principal and mailing address, and IRS letters will be uploaded to the dashboard.",
    "Repeated the full address in the answer, which cleared up the earlier automated reply that had left it open."
   ],
   "fix": [
    "Answer numbered questions with matching numbers. Both answers were joined into one long sentence.",
    "Add that nothing is needed from the customer when the plan changes on January 11, 2027, or list what is needed."
   ],
   "notes": {
    "status": "Complete",
    "issue": ""
   }
  }
 ]
};
