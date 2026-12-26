/** The folders of `apps/twenty/src` that hold Twenty entities, with what their files define. */
export const entityFolders: Readonly<Record<string, readonly string[]>> = {
  agents: ['defineAgent'],
  'command-menu-items': ['defineCommandMenuItem'],
  'connection-providers': ['defineConnectionProvider'],
  fields: ['defineField'],
  'front-components': ['defineFrontComponent', 'defineSettingsFrontComponent'],
  indexes: ['defineIndex'],
  'logic-functions': [
    'defineLogicFunction',
    'defineHealthCheck',
    'definePreInstallLogicFunction',
    'definePostInstallLogicFunction',
    'definePermissionsApprovalLogicFunction',
    'defineUninstallLogicFunction'
  ],
  'navigation-menu-items': ['defineNavigationMenuItem'],
  objects: ['defineObject'],
  'page-layout-tabs': ['definePageLayoutTab'],
  'page-layout-widgets': ['definePageLayoutWidget'],
  'page-layouts': ['definePageLayout'],
  'permission-flags': ['definePermissionFlag'],
  roles: ['defineRole'],
  skills: ['defineSkill'],
  'timeline-activity-types': ['defineTimelineActivityType'],
  'validation-rules': ['defineValidationRule'],
  'view-fields': ['defineViewField'],
  views: ['defineView'],
  workflows: ['defineWorkflow']
};

/** Entity files that Twenty expects at the root of `apps/twenty/src`. */
export const rootEntities: Readonly<Record<string, readonly string[]>> = {
  'application-config.ts': ['defineApplication'],
  'default-role.ts': ['defineApplicationRole']
};
