import { expect, test } from 'vite-plus/test';

type Workflow = {
  on: { workflow_run: unknown };
  permissions: unknown;
  concurrency: unknown;
  jobs: { deploy: { if: string; steps: { run?: string; with?: Record<string, unknown> }[] } };
};

async function readWorkflow(name: string): Promise<unknown> {
  const file = new URL(`../../../.github/workflows/${name}.yml`, import.meta.url);

  return Bun.YAML.parse(await Bun.file(file).text());
}

const workflow = (await readWorkflow('deploy')) as Workflow;

const { deploy } = workflow.jobs;

test('deploys when CI finishes on main', async () => {
  const { name } = (await readWorkflow('ci')) as { name: string };

  expect(workflow.on.workflow_run).toEqual({
    workflows: [name],
    types: ['completed'],
    branches: ['main']
  });
});

// A pull request from a fork whose branch is called main starts this workflow too.
test.for([
  "github.event.workflow_run.conclusion == 'success'",
  "github.event.workflow_run.event == 'push'",
  'github.event.workflow_run.head_sha == github.sha',
  "github.ref == 'refs/heads/main'",
  "vars.TWENTY_DEPLOY_URL != ''"
])('requires %s', (condition) => {
  expect(deploy.if).toContain(condition);
});

test('never cancels a deploy halfway and can only read the repository', () => {
  expect(workflow.concurrency).toEqual({ group: 'deploy', 'cancel-in-progress': false });
  expect(workflow.permissions).toEqual({ contents: 'read' });
});

test('applies the app with the command CI tests, then adds the missing zones', () => {
  expect(deploy.steps.slice(-2).map(({ run }) => run)).toEqual([
    'twenty app apply --create --yes',
    'bun scripts/add-italian-zones.ts'
  ]);
});
