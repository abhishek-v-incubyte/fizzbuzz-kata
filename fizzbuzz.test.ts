import { fizzbuzz } from './fizzbuzz';

describe('fizzbuzz', () => {
    it('should return "fizz" for multiples of 3', () => {
        expect(fizzbuzz(3)).toBe('fizz');
        expect(fizzbuzz(6)).toBe('fizz');
    });
    it('should return number string for non-multiples of 3', () => {
        expect(fizzbuzz(1)).toBe('1');
        expect(fizzbuzz(2)).toBe('2');
    });
    it('should return "buzz" for 5', () => {
        expect(fizzbuzz(5)).toBe('buzz');
    });
    it('should return "fizzbuzz" for 15', () => {
        expect(fizzbuzz(15)).toBe('fizzbuzz');
    });
})