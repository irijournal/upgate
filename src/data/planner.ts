/** Project planner inputs. Edit them in Pages CMS (Planner). No prices anywhere: the planner builds a brief, then we meet on a demo call. */
import data from './planner.json';

/** What a "size" contains depends on what is being made. */
export type Group = 'website' | 'store' | 'brand' | 'app' | 'assistant' | 'care';
export const GROUP_OF: Record<string, Group> = {
  'website-design-development': 'website', '3d-animated-websites': 'website', 'ecommerce-online-stores': 'store', 'branding-identity': 'brand',
  'ui-ux-app-design': 'app', 'web-apps-saas': 'app', 'ai-assistants-automation': 'assistant', 'care-seo-growth': 'care',
};
export const GOALS: string[] = data.goals;
export const SCOPES: { id: string; label: string; note: string; includes: { for: string; items: string[] }[] }[] = data.scopes;
export const FEATURES: { id: string; label: string; for: string[] }[] = data.features;
export const TIMINGS: string[] = data.timings;
/** The plain brief template people can copy from the planner page. */
export const TEMPLATE: string[] = data.template;
