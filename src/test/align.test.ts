import { strict as assert } from 'assert';
import { alignLines } from '../align';

describe('alignLines', () => {
    it('aligns on ampersand with preserved indentation and max column width', () => {
        const input = [
            '  & foo           & bar',
            '  & longertext  & baz',
            '  & x & qux'
        ];
        const expected = [
            '  & foo         & bar',
            '  & longertext  & baz',
            '  & x           & qux'
        ];
        const result = alignLines(input, '&', false);
        assert.deepEqual(result, expected);
    });

    it('first row in case of ties', () => {
        const input = [
            '&',
            '  &',
        ];
        const expected = [
            '&',
            '&',
        ];
        const result = alignLines(input, '&', false);
        assert.deepEqual(result, expected);
    });

    it('first column ignored for equiWidth', () => {
        const input = [
            '     &a &a &a',
            '      &a &aa &a',
        ];
        const expected = [
            '     &a  &a  &a',
            '     &a  &aa &a',
        ];
        const result = alignLines(input, '&', true);
        assert.deepEqual(result, expected);
    });

    it('unequal items', () => {
        const input = [
            '&a &a',
            '    &a',
        ];
        const expected = [
            '&a &a',
            '&a',
        ];
        const result = alignLines(input, '&', true);
        assert.deepEqual(result, expected);
    });
});
