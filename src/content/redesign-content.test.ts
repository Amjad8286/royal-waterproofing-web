import { describe, expect, it } from "vitest";
import { climateFacts, climateForService } from "@/content/climate";
import { clients, proofStripClients } from "@/content/clients";
import { cutawayHotspots } from "@/content/cutaway";
import { problems } from "@/content/problems";
import { featuredProjectRecord, projectRecord } from "@/content/project-record";
import { quotationAnatomy } from "@/content/quotation";
import { services } from "@/content/services";
import { isTestDiagram, systemDiagrams } from "@/content/systems";

const serviceSlugs = new Set(services.map((service) => service.slug));

describe("redesign content", () => {
  it("fills the proof strip with real clients that have logos", () => {
    expect(proofStripClients.length).toBeGreaterThanOrEqual(8);
    expect(new Set(proofStripClients).size).toBe(proofStripClients.length);
    for (const slug of proofStripClients) {
      const client = clients.find((candidate) => candidate.slug === slug);
      expect(client, slug).toBeDefined();
      expect(client?.logo, slug).toBeTruthy();
    }
  });

  it("covers every problem on the cutaway, with markers on the drawing and links to real services", () => {
    const ids = cutawayHotspots.map((hotspot) => hotspot.id);
    expect(new Set(ids).size).toBe(ids.length);
    const covered = new Set(cutawayHotspots.flatMap((hotspot) => hotspot.problems));
    for (const problem of problems) expect(covered.has(problem.slug), problem.slug).toBe(true);
    for (const hotspot of cutawayHotspots) {
      for (const slug of hotspot.problems) expect(problems.some((problem) => problem.slug === slug), slug).toBe(true);
      if (hotspot.service) expect(serviceSlugs.has(hotspot.service), hotspot.service).toBe(true);
      expect(hotspot.marker.x).toBeGreaterThan(2);
      expect(hotspot.marker.x).toBeLessThan(98);
      expect(hotspot.marker.y).toBeGreaterThan(2);
      expect(hotspot.marker.y).toBeLessThan(98);
    }
  });

  it("keeps the cutaway's markers far enough apart to tap on a phone", () => {
    // The drawing is about 360px wide on a phone and markers are 32px across.
    const phoneWidth = 360;
    const phoneHeight = phoneWidth * (600 / 800);
    for (const [i, a] of cutawayHotspots.entries()) {
      for (const b of cutawayHotspots.slice(i + 1)) {
        const dx = ((a.marker.x - b.marker.x) / 100) * phoneWidth;
        const dy = ((a.marker.y - b.marker.y) / 100) * phoneHeight;
        expect(Math.hypot(dx, dy), `${a.id} / ${b.id}`).toBeGreaterThanOrEqual(32);
      }
    }
  });

  it("draws a system section for every service, and nothing else", () => {
    expect(new Set(Object.keys(systemDiagrams))).toEqual(serviceSlugs);
    for (const [slug, diagram] of Object.entries(systemDiagrams)) {
      if (isTestDiagram(diagram)) {
        expect(diagram.tests.length, slug).toBe(4);
      } else {
        expect(diagram.layers.length, slug).toBeGreaterThanOrEqual(3);
        expect(new Set(diagram.layers.map((layer) => layer.label)).size, slug).toBe(diagram.layers.length);
      }
    }
  });

  it("gives climate notes only to real services and real facts", () => {
    const factIds = new Set(climateFacts.map((fact) => fact.id));
    for (const [slug, fact] of Object.entries(climateForService)) {
      expect(serviceSlugs.has(slug), slug).toBe(true);
      expect(factIds.has(fact), fact).toBe(true);
    }
  });

  it("keeps the project record to names, places and scope, with unique slugs", () => {
    const slugs = projectRecord.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(featuredProjectRecord.length).toBeGreaterThan(0);
    for (const project of projectRecord) {
      expect(project.source, project.slug).toBeTruthy();
      // Contract values stay out of the site.
      expect(JSON.stringify(project), project.slug).not.toMatch(/₹|\bRs\.?\s|\bINR\b|\blakh|\bcrore/i);
    }
  });

  it("describes the quotation without sample figures", () => {
    expect(quotationAnatomy.items).toHaveLength(6);
    for (const item of quotationAnatomy.items) expect(`${item.label} ${item.text}`).not.toMatch(/\d/);
  });
});
