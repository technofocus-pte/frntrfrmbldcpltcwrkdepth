import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Project {
  projectId: string;
  client: string;
  projectName: string;
  projectManager: string;
  status: string;
  nextMilestone: string;
  milestoneDue: string;
  percentComplete: number;
  budgetUsd: number;
  spentUsd: number;
  lastUpdate: string;
  riskNote: string;
}

const DATA_FILE = join(process.cwd(), 'data', 'projects.csv');
const HEADER =
  'ProjectID,Client,ProjectName,ProjectManager,Status,NextMilestone,MilestoneDue,' +
  'PercentComplete,BudgetUSD,SpentUSD,LastUpdate,RiskNote';

// Reads the project list. The sample data has no commas inside values.
export function loadProjects(): Project[] {
  const lines = readFileSync(DATA_FILE, 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);

  return lines.slice(1).map((line) => {
    const c = line.split(',');
    return {
      projectId: c[0],
      client: c[1],
      projectName: c[2],
      projectManager: c[3],
      status: c[4],
      nextMilestone: c[5],
      milestoneDue: c[6],
      percentComplete: Number(c[7]),
      budgetUsd: Number(c[8]),
      spentUsd: Number(c[9]),
      lastUpdate: c[10],
      riskNote: c[11],
    };
  });
}

export function saveProjects(projects: Project[]): void {
  const rows = projects.map((p) =>
    [
      p.projectId, p.client, p.projectName, p.projectManager, p.status,
      p.nextMilestone, p.milestoneDue, p.percentComplete, p.budgetUsd,
      p.spentUsd, p.lastUpdate, p.riskNote,
    ].join(',')
  );
  writeFileSync(DATA_FILE, [HEADER, ...rows].join('\n') + '\n');
}

export function budgetBurn(p: Project): number {
  return Math.round((p.spentUsd / p.budgetUsd) * 100);
}

// Red and Amber projects, plus any project with more than 90% of its budget spent.
export function atRiskProjects(projects: Project[]): Project[] {
  const rank: Record<string, number> = { Red: 0, Amber: 1, Green: 2 };
  return projects
    .filter((p) => p.status !== 'Green' || budgetBurn(p) > 90)
    .sort((a, b) => (rank[a.status] ?? 3) - (rank[b.status] ?? 3));
}

export function findProject(projects: Project[], projectId: string): Project | undefined {
  return projects.find((p) => p.projectId.toUpperCase() === projectId.toUpperCase());
}
