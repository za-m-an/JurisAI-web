import { describe, expect, it } from "vitest";
import { trimContractByPriority } from "@/lib/clause-trim";

describe("trimContractByPriority", () => {
  it("returns short documents unchanged", () => {
    const shortDoc = "MASTER AGREEMENT\n\nClause 1. Payment\nFees are payable in 30 days.";
    expect(trimContractByPriority(shortDoc, 40_000)).toBe(shortDoc);
  });

  it("drops boilerplate first and preserves late liability and arbitration clauses", () => {
    const header =
      "MASTER SERVICES AGREEMENT\nBetween Alpha Ltd and Beta Co.\nEffective Date: 1 January 2026.\n" +
      "Recitals: The parties wish to establish a commercial supply framework. ".repeat(40);

    const boilerplateChunks: string[] = [];
    for (let i = 1; i <= 25; i++) {
      boilerplateChunks.push(
        `Clause ${i}. Notices and Counterparts\n` +
          `All notices under this agreement shall be delivered by registered courier or email. This agreement may be signed in counterparts with separate headings. `.repeat(
            26
          )
      );
    }

    const liabilityClause =
      "Clause 26. Limitation of Liability and Indemnity\n" +
      "UNIQUE_LIABILITY_MARKER: The provider indemnifies the client without cap for indirect damages and third-party losses.";

    const arbitrationClause =
      "Clause 27. Governing Law and Arbitration\n" +
      "UNIQUE_ARBITRATION_MARKER: Any dispute shall be resolved by arbitration in Dhaka under Bangladesh law.";

    const fullDoc = [header, ...boilerplateChunks, liabilityClause, arbitrationClause].join("\n\n");
    expect(fullDoc.length).toBeGreaterThan(100_000);

    const trimmed = trimContractByPriority(fullDoc, 40_000);
    expect(trimmed.length).toBeLessThanOrEqual(40_000);
    expect(trimmed).toContain("UNIQUE_LIABILITY_MARKER");
    expect(trimmed).toContain("UNIQUE_ARBITRATION_MARKER");
    expect(trimmed).toContain("boilerplate clauses omitted for length");
    expect(trimmed.indexOf("UNIQUE_LIABILITY_MARKER")).toBeLessThan(
      trimmed.indexOf("UNIQUE_ARBITRATION_MARKER")
    );
  });

  it("preserves original clause ordering when dropping medium clauses", () => {
    const header = "AGREEMENT HEADER\n".repeat(200);
    const firstHigh = "Clause 1. Payment Terms\nFIRST_HIGH_MARKER payment fee due monthly.";
    const filler = Array.from(
      { length: 20 },
      (_, i) => `Clause ${i + 2}. Operational Item\n${"Routine operational procedure detail. ".repeat(60)}`
    );
    const lastHigh = "Clause 22. Termination\nLAST_HIGH_MARKER either party may terminate on breach.";

    const fullDoc = [header, firstHigh, ...filler, lastHigh].join("\n\n");
    const trimmed = trimContractByPriority(fullDoc, 10_000);

    expect(trimmed.length).toBeLessThanOrEqual(10_000);
    expect(trimmed).toContain("FIRST_HIGH_MARKER");
    expect(trimmed).toContain("LAST_HIGH_MARKER");
    expect(trimmed.indexOf("FIRST_HIGH_MARKER")).toBeLessThan(
      trimmed.indexOf("LAST_HIGH_MARKER")
    );
  });
});
