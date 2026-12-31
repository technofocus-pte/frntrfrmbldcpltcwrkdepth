import { AdaptiveCardActionMessageResponse, MessageActivityInput } from '@microsoft/teams.api';
import { App } from '@microsoft/teams.apps';

import { projectCard, riskSummaryCard } from './cards';
import { atRiskProjects, findProject, loadProjects, saveProjects } from './projects';

const app = new App();

// The conversation that asked for the daily risk summary.
let subscribedConversationId: string | undefined;

const HELP_TEXT =
  'Hi, I am the Caldova Project Agent. Try:\n\n' +
  '- **risks**: show the projects that need attention\n' +
  '- **PRJ-2041**: show a project and update its status\n' +
  '- **subscribe**: post the risk summary in this conversation every morning';

app.on('message', async ({ send, activity }) => {
  await send({ type: 'typing' });

  // Remove the @mention text that Teams adds in channels and group chats.
  const text = (activity.text ?? '').replace(/<at>.*?<\/at>/g, '').trim();
  const projects = loadProjects();
  const projectId = text.match(/PRJ-\d{4}/i)?.[0];

  if (projectId) {
    const project = findProject(projects, projectId);
    await send(project ? projectCard(project) : `I can't find ${projectId}.`);
  } else if (/risk/i.test(text)) {
    await send(riskSummaryCard(atRiskProjects(projects)));
  } else if (/subscribe/i.test(text)) {
    subscribedConversationId = activity.conversation.id;
    await send('Done. I will post the risk summary here every morning. For this lab, the first one arrives in 15 seconds.');
    setTimeout(() => void postRiskSummary(), 15000);
  } else {
    await send(HELP_TEXT);
  }
});

const OK_RESPONSE: AdaptiveCardActionMessageResponse = {
  statusCode: 200,
  type: 'application/vnd.microsoft.activity.message',
  value: 'Status updated',
};

// Runs when someone selects Update status on a project card.
app.on('card.action.update_status', async ({ activity, send }) => {
  const data = activity.value.action.data as { projectId: string; newStatus: string };
  const projects = loadProjects();
  const project = findProject(projects, data.projectId);

  if (project) {
    const oldStatus = project.status;
    project.status = data.newStatus;
    project.lastUpdate = new Date().toISOString().slice(0, 10);
    saveProjects(projects);
    await send(`${project.projectId} (${project.client}) changed from ${oldStatus} to ${project.status}. Updated by ${activity.from.name}.`);
  }
  return OK_RESPONSE;
});

// Sends the risk summary without waiting for a user message (a proactive message).
async function postRiskSummary(): Promise<void> {
  if (!subscribedConversationId) {
    return;
  }
  const message = new MessageActivityInput('Good morning! Here is today\'s risk summary.')
    .addCard('adaptive', riskSummaryCard(atRiskProjects(loadProjects())));
  await app.send(subscribedConversationId, message);
}

app.start(process.env.PORT || 3978).catch(console.error);
