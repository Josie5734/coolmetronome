import { Component, input } from '@angular/core';

@Component({
  selector: 'app-light',
  imports: [],
  templateUrl: './light.html',
  styleUrl: './light.css',
})
export class Light {
  active = input(false);
}
