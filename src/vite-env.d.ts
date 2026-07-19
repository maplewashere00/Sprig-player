/// <reference types="vite/client" />

declare module "*.webp?inline" {
  const dataUrl: string;
  export default dataUrl;
}
