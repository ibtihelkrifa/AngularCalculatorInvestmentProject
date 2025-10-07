import { Injectable, signal } from '@angular/core';
import { Result } from './investment-results/result.model';
import { Investment } from './investment.model';

@Injectable({ providedIn: 'root' })
export class CalculatorService {

  resultData = signal<Result[] | undefined>(undefined);
  calculate(investment : Investment) {
    const annualData : Result[]= [];
    let investmentValue = investment.initialInvestment;

    for (let i = 0; i < investment.duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (investment.expectedReturn / 100);
      investmentValue += interestEarnedInYear + investment.annualInvestment;
      const totalInterest = investmentValue - investment.annualInvestment * year - investment.initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: investment.annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: investment.initialInvestment + investment.annualInvestment * year,
      });
    }

    this.resultData.set(annualData);
  }
}
