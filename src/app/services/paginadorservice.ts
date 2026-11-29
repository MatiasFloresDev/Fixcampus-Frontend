import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { Idiomaservice } from './idiomaservice';

@Injectable()
export class Paginadorservice extends MatPaginatorIntl {
  constructor(idioma: Idiomaservice) {
    super();
    this.itemsPerPageLabel = idioma.traducir('Elementos por página:');
    this.nextPageLabel = idioma.traducir('Página siguiente');
    this.previousPageLabel = idioma.traducir('Página anterior');
    this.firstPageLabel = idioma.traducir('Primera página');
    this.lastPageLabel = idioma.traducir('Última página');
    this.getRangeLabel = (pagina, cantidad, total) => {
      if (total === 0 || cantidad === 0) return '0 ' + idioma.traducir('de') + ' ' + total;
      const inicio = pagina * cantidad;
      const fin = Math.min(inicio + cantidad, total);
      return inicio + 1 + '–' + fin + ' ' + idioma.traducir('de') + ' ' + total;
    };
  }
}
