/** Where the CLI downloads components from. Until the site has its own address, that is this repository. */
const repositoryUrl = "https://raw.githubusercontent.com/jgdesdeani/nuklo-ui/main/public";

/** Server only: the address can be changed with REGISTRY_BASE_URL. */
export function registryBaseUrl(): string {
  return new URL(process.env.REGISTRY_BASE_URL || repositoryUrl).href.replace(/\/+$/, "");
}
