const organizationUrl = 'https://github.com/reflua';
const repositoryUrl = `${organizationUrl}/Reflua-Frontend-V1`;

export const env = {
  githubOrgUrl: import.meta.env.VITE_GITHUB_ORG_URL || organizationUrl,
  githubUrl: import.meta.env.VITE_GITHUB_URL || repositoryUrl,
  githubIssuesUrl: import.meta.env.VITE_GITHUB_ISSUES_URL || `${repositoryUrl}/issues`,
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || '',
} as const;
