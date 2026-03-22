import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Painel } from './componentes/painel/painel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Painel],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('painelTemp');
}
