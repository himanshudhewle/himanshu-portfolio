
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { projectsData } from "./projects";

describe("Project Preview Images", () => {
  it("should reference existing image files inside the public directory", () => {
    const projectsWithImages = projectsData.filter(
      (project) => project.image
    );

    expect(projectsWithImages.length).toBeGreaterThan(0);

    for (const project of projectsWithImages) {
      expect(project.image).toMatch(/^\/projects\/.+/);

      const imagePath = resolve(
        process.cwd(),
        "public",
        project.image.slice(1)
      );

      expect(
        existsSync(imagePath),
        `${project.id} references a missing image: ${project.image}`
      ).toBe(true);
    }
  });
});
