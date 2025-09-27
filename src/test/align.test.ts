import { strict as assert } from 'assert';
import { alignLines } from '../align';

describe('alignLines', () => {
    it('aligns on ampersand with preserved indentation and minimum column width', () => {
        const input = [
            '  & foo & bar',
            '  & longertext & baz',
            '  & x & qux'
        ];
        const expected = [
            ' & foo        & bar',
            ' & longertext & baz',
            ' & x          & qux'
        ];
        const result = alignLines(input, '&', false);
        assert.deepEqual(result, expected);
    });
});
