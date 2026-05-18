import type {MDXComponents} from 'mdx/types';

// Global MDX component overrides. Used by product spec pages.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
