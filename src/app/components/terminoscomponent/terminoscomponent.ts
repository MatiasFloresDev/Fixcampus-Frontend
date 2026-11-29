import { Idiomaservice } from '../../services/idiomaservice';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-terminoscomponent',
  standalone: true,
  imports: [RouterLink, MatButtonModule],
  templateUrl: './terminoscomponent.html',
  styleUrl: './terminoscomponent.css',
})
export class Terminoscomponent {
  constructor(public idioma: Idiomaservice) {}
}
