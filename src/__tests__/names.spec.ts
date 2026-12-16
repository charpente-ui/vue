import { describe, expect, it } from 'vitest';
import * as library from '../index';

// Vue Devtools and warning traces show a component's `name`: it must be the
// name the app imports, not the file it lives in.
describe('component names', () => {
    it.each(Object.entries(library))('%s is named after its export', (exported, component) => {
        expect((component as { name?: string }).name).toBe(exported);
    });
});
