import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./header/header.component";
import { UserInputComponent } from './user-input/user-input.component';
import { InvestmentResults } from "./investment-results/investment-results.component";
import { Result } from './investment-results/result.model';
import { CalculatorService } from './calculator.service';
import { Investment } from './investment.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, UserInputComponent, InvestmentResults],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  protected readonly title = signal('calculator-investment');

}
