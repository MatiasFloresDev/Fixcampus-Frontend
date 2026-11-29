import { afterEach, describe, expect, it } from 'vitest';
import { Idiomaservice } from './idiomaservice';
import { Paginadorservice } from './paginadorservice';

describe('Idioma de la aplicación', () => {
  afterEach(() => localStorage.removeItem('idioma'));

  it('utiliza español cuando no hay una preferencia guardada', () => {
    localStorage.removeItem('idioma');
    const servicio = new Idiomaservice();
    expect(servicio.cabecera()).toBe('es-419');
    expect(servicio.traducir('Registrar reporte')).toBe('Registrar reporte');
  });

  it('recupera el inglés al volver a abrir una pantalla', () => {
    localStorage.setItem('idioma', 'en_US');
    const servicio = new Idiomaservice();
    expect(servicio.cabecera()).toBe('en-US');
    expect(document.documentElement.lang).toBe('en-US');
    expect(servicio.traducir('Registrar reporte')).toBe('Create report');
  });

  it('traduce las etiquetas sin modificar el valor del estado', () => {
    localStorage.setItem('idioma', 'en_US');
    const servicio = new Idiomaservice();
    const estado = 'PENDIENTE';
    expect(servicio.traducir(estado)).toBe('PENDING');
    expect(estado).toBe('PENDIENTE');
  });

  it('conserva el contenido escrito por una persona', () => {
    localStorage.setItem('idioma', 'en_US');
    const servicio = new Idiomaservice();
    expect(servicio.traducir('Luminaria del aula 305')).toBe('Luminaria del aula 305');
  });

  it('traduce la paginación y mantiene un rango correcto', () => {
    localStorage.setItem('idioma', 'en_US');
    const paginador = new Paginadorservice(new Idiomaservice());
    expect(paginador.itemsPerPageLabel).toBe('Items per page:');
    expect(paginador.getRangeLabel(1, 5, 8)).toBe('6–8 of 8');
    expect(paginador.getRangeLabel(0, 5, 0)).toBe('0 of 0');
  });
});
