/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GITHUB_ORG_URL?: string;
  readonly VITE_GITHUB_URL?: string;
  readonly VITE_GITHUB_ISSUES_URL?: string;
  readonly VITE_CONTACT_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
