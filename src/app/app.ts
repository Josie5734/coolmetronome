import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Metro } from './components/metro/metro';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Metro],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('metronome');
}
