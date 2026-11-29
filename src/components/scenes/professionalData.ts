/**
 * The documents in the professional-services scene and what happens to each.
 * Plain data shared by the scene and its fallback. All values illustrative.
 */
export type DocType = "contract" | "invoice" | "letter";
export type Outcome = "approved" | "review" | "filed";

export type Doc = {
  type: DocType;
  sortedAs: string;
  fields: [string, string][];
  check: string;
  checkOk: boolean;
  outcome: Outcome;
  /** Only when outcome is "review": what the person decided, and where it went. */
  reviewer?: { note: string; then: Exclude<Outcome, "review"> };
  result: string;
};

export const TYPE_LABEL: Record<DocType, string> = {
  contract: "Contract",
  invoice: "Invoice",
  letter: "Letter",
};

export const OUTCOME_LABEL: Record<Outcome, string> = {
  approved: "Approved",
  review: "Needs a person",
  filed: "Filed",
};

export const STATIONS = ["Received", "Sorted", "Details read", "Checked"] as const;

export const DOCS: Record<DocType, Doc[]> = {
  contract: [
    {
      type: "contract",
      sortedAs: "Services contract",
      fields: [
        ["Parties", "Your firm and a new client"],
        ["Term", "24 months from 1 March"],
        ["Notice period", "90 days"],
        ["Liability cap", "Not stated"],
      ],
      check: "Liability cap missing. Your standard is 12 months of fees.",
      checkOk: false,
      outcome: "review",
      reviewer: { note: "Partner added the cap and approved it.", then: "approved" },
      result: "Approved after review",
    },
    {
      type: "contract",
      sortedAs: "Confidentiality agreement",
      fields: [
        ["Parties", "Your firm and a supplier"],
        ["Term", "3 years"],
        ["Governing law", "New York"],
        ["Clauses", "Match your template"],
      ],
      check: "Every clause matches your standard template.",
      checkOk: true,
      outcome: "approved",
      result: "Approved to sign",
    },
  ],
  invoice: [
    {
      type: "invoice",
      sortedAs: "Supplier invoice",
      fields: [
        ["Supplier", "Office supplies vendor"],
        ["Invoice no.", "20931"],
        ["Amount", "$4,820.00"],
        ["Due", "In 30 days"],
      ],
      check: "Matches purchase order 1182 and the goods received.",
      checkOk: true,
      outcome: "approved",
      result: "Approved for payment",
    },
    {
      type: "invoice",
      sortedAs: "Supplier invoice",
      fields: [
        ["Supplier", "IT services vendor"],
        ["Invoice no.", "7718"],
        ["Amount", "$5,130.00"],
        ["Purchase order", "$4,820.00"],
      ],
      check: "Amount is $310 over the purchase order.",
      checkOk: false,
      outcome: "review",
      reviewer: { note: "Finance confirmed an agreed extra visit.", then: "approved" },
      result: "Approved after review",
    },
  ],
  letter: [
    {
      type: "letter",
      sortedAs: "Change of address",
      fields: [
        ["Client account", "20417"],
        ["New address", "Read in full"],
        ["Takes effect", "1 April"],
        ["Signed", "Yes"],
      ],
      check: "Client found in your records. Signature present.",
      checkOk: true,
      outcome: "filed",
      result: "Record updated and filed",
    },
    {
      type: "letter",
      sortedAs: "Client complaint",
      fields: [
        ["Client account", "11960"],
        ["About", "A report sent late"],
        ["Reply needed by", "Friday"],
        ["Tone", "Unhappy, not urgent"],
      ],
      check: "Complaints always go to a person.",
      checkOk: false,
      outcome: "review",
      reviewer: { note: "Account manager took it and replied the same day.", then: "filed" },
      result: "Answered and filed",
    },
  ],
};

export const ORDER: DocType[] = ["invoice", "contract", "letter"];
