import { Component, computed, inject, input } from '@angular/core';
import { Result } from './result.model';
import { CurrencyPipe } from '@angular/common';
import { CalculatorService } from '../calculator.service';

@Component({
  selector: 'app-investment-results',
  imports: [CurrencyPipe],
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css'
})
export class InvestmentResults {

  private calculatorService = inject(CalculatorService);
  results = computed(() => this.calculatorService.resultData());
}
