/** Project planner inputs. Edit them in Pages CMS (Planner). No prices anywhere: the planner builds a brief, then we meet on a demo call. */
import data from './planner.json';

export const GOALS: string[] = data.goals;
export const SCOPES: { id: string; label: string; note: string }[] = data.scopes;
export const FEATURES: { id: string; label: string }[] = data.features;
export const TIMINGS: string[] = data.timings;
