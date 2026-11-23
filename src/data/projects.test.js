import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { projectsData } from './projects';

describe('project preview images', () => {
  it('only references image files that are shipped from public', () => {
    const projectsWithImages = projectsData.filter((project) => project.image);

    expect(projectsWithImages.length).toBeGreaterThan(0);

    for (const project of projectsWithImages) {
      expect(project.image).toMatch(/^\/projects\/.+/);
      expect(
        existsSync(resolve(process.cwd(), 'public', project.image.slice(1))),
        `${project.id} references missing image ${project.image}`,
      ).toBe(true);
    }
  });
});
