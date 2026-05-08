import examplePodManifestYaml from './example-pod-manifest.yaml?raw'

/** YAML shown on the pod details YAML tab (static demo fragment). */
export function buildExamplePodManifestYaml(): string {
  return examplePodManifestYaml.trimEnd() + '\n'
}
