/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TENUP_API_KEY: string;
  readonly VITE_TENUP_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
