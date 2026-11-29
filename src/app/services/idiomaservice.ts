import { Injectable } from '@angular/core';
import { traducciones } from '../models/traducciones';

@Injectable({ providedIn: 'root' })
export class Idiomaservice {
  idioma = 'es_419';

  constructor() {
    if (typeof window !== 'undefined') {
      if (localStorage.getItem('idioma') === 'en_US') {
        this.idioma = 'en_US';
      }
      document.documentElement.lang = this.cabecera();
    }
  }

  cambiarIdioma(idioma: string): void {
    if (idioma !== 'es_419' && idioma !== 'en_US') return;
    if (idioma === this.idioma) return;
    localStorage.setItem('idioma', idioma);
    window.location.reload();
  }

  cabecera(): string {
    if (this.idioma === 'en_US') return 'en-US';
    return 'es-419';
  }

  traducir(texto: string | number | null | undefined): string {
    if (texto === null || texto === undefined) return '';
    const original = String(texto);
    if (this.idioma !== 'en_US') return original;
    const clave = original.trim().replace(/\s+/g, ' ');
    for (const traduccion of traducciones) {
      if (traduccion.es.trim() === clave) {
        let resultado = traduccion.en;
        if (original.endsWith(' ') && !resultado.endsWith(' ')) resultado += ' ';
        return resultado;
      }
    }
    return original;
  }
}
