import { Idiomaservice } from './services/idiomaservice';
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { Menucomponent } from './components/menucomponent/menucomponent';

@Component({
  standalone: true,
  imports: [RouterOutlet, RouterLink, Menucomponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor(public idioma: Idiomaservice, public router: Router) {}
}
