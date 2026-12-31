import {
  ActionSet,
  AdaptiveCard,
  ChoiceSetInput,
  ExecuteAction,
  Fact,
  FactSet,
  SubmitData,
  TextBlock,
} from '@microsoft/teams.cards';

import { budgetBurn, Project } from './projects';

// A summary of every project that needs attention.
export function riskSummaryCard(projects: Project[]): AdaptiveCard {
  return new AdaptiveCard(
    new TextBlock('Caldova project office: projects at risk', { weight: 'Bolder', size: 'Large', wrap: true }),
    new TextBlock(`${projects.length} projects need attention`, { wrap: true }),
    new FactSet(
      ...projects.map(
        (p) =>
          new Fact(
            `${p.projectId} (${p.status})`,
            `${p.client}: ${p.nextMilestone} due ${p.milestoneDue}, budget burn ${budgetBurn(p)}%`
          )
      )
    ),
    new TextBlock('Type a project ID, for example PRJ-2041, to see details and update its status.', {
      wrap: true,
      isSubtle: true,
    })
  );
}

// Details for one project, with a form to update its status.
export function projectCard(p: Project): AdaptiveCard {
  return new AdaptiveCard(
    new TextBlock(`${p.projectId}: ${p.projectName}`, { weight: 'Bolder', size: 'Large', wrap: true }),
    new FactSet(
      new Fact('Client', p.client),
      new Fact('Status', p.status),
      new Fact('Next milestone', `${p.nextMilestone} (due ${p.milestoneDue})`),
      new Fact('Progress', `${p.percentComplete}%`),
      new Fact('Budget burn', `${budgetBurn(p)}%`),
      new Fact('Last update', p.lastUpdate),
      new Fact('Risk note', p.riskNote)
    ),
    new ChoiceSetInput(
      { title: 'Green', value: 'Green' },
      { title: 'Amber', value: 'Amber' },
      { title: 'Red', value: 'Red' }
    )
      .withId('newStatus')
      .withLabel('Update status')
      .withValue(p.status),
    new ActionSet(
      new ExecuteAction({ title: 'Update status' })
        .withData(new SubmitData('update_status', { projectId: p.projectId }))
        .withAssociatedInputs('auto')
    )
  );
}
