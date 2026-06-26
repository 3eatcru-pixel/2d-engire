import { describe, expect, it } from "vitest";
import { createProjectHealthReport } from "../engine/index.js";

describe("createProjectHealthReport", () => {
  it("summarizes metric status into a health score", () => {
    const report = createProjectHealthReport([
      { id: "tests", label: "Tests", status: "pass", value: 16 },
      { id: "fps", label: "FPS", status: "warning", value: 54, target: 60 },
      { id: "duplication", label: "Duplication", status: "fail", value: 18, target: 5, unit: "%" }
    ]);

    expect(report.score).toBe(57);
    expect(report.status).toBe("fail");
  });
});
