/**
 * What the written quotation covers — drawn as the quotation anatomy on the
 * home page's How we work band. Every line restates existing content: the
 * "Written quotation" process step, the "Written, itemised quotations" and
 * "Diagnosis before quoting" differentiators, and the payments FAQ. No figures.
 */
export const quotationAnatomy = {
  title: "What your written quotation covers",
  items: [
    { label: "The cause", text: "Where the water is actually getting in, as found at the inspection." },
    { label: "The recommended system", text: "Chosen for your surface, exposure and use." },
    { label: "Scope and quantities", text: "What will be treated, and how much of it." },
    { label: "An itemised price", text: "No vague lump sums and no surprise extras halfway through." },
    { label: "The schedule", text: "When the work will be done." },
    { label: "Payment terms", text: "Set out before work starts. Larger jobs are usually paid in stages." },
  ],
} as const;
