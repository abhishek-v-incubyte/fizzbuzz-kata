interface FizzBuzzRule {
    matches: (n: number) => boolean;
    getResult: () => string;
}   

class FizzBuzzRuleImpl implements FizzBuzzRule {
    constructor(private divisor: number, private result: string) {}
    matches(n: number): boolean {
        return n % this.divisor === 0;
    }
    getResult(): string {
        return this.result;
    }
}

class FizzBuzzCompositeRule implements FizzBuzzRule {
    constructor(private rules: FizzBuzzRule[], private result: string) {}
    matches(n: number): boolean {
        return this.rules.every(rule => rule.matches(n));
    }
    getResult(): string {
        return this.result;
    }
}


const rules: FizzBuzzRule[] = [
    new FizzBuzzCompositeRule(
        [new FizzBuzzRuleImpl(3, 'fizz'), new FizzBuzzRuleImpl(5, 'buzz')],
        'fizzbuzz'
    ),
    new FizzBuzzRuleImpl(3, 'fizz'),
    new FizzBuzzRuleImpl(5, 'buzz'),
];


const fizzbuzz = (n: number): string => {
    for (const rule of rules) {
        if (rule.matches(n)) return rule.getResult();
    }
    return n.toString();
}

export { fizzbuzz };