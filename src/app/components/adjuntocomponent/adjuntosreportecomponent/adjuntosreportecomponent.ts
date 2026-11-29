import { Idiomaservice } from '../../../services/idiomaservice';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Adjuntoservice } from '../../../services/adjuntoservice';
import { AdjuntoDTOList } from '../../../models/AdjuntoDTOList';

@Component({
  selector: 'app-adjuntos-reporte',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './adjuntosreportecomponent.html',
  styleUrl: './adjuntosreportecomponent.css',
})
export class Adjuntosreportecomponent implements OnInit {
  @Input() reporteId: number = 0;

  adjuntos: AdjuntoDTOList[] = [];
  cargandoAdjuntos = false;
  mensajeAdjuntos = '';

  constructor(
    public idioma: Idiomaservice,
    private adjuntoService: Adjuntoservice,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.listarAdjuntos();
  }

  listarAdjuntos(): void {
    if (!Number.isInteger(this.reporteId) || this.reporteId <= 0) {
      this.mensajeAdjuntos = this.idioma.traducir('El ID del reporte no es válido.');
      return;
    }
    this.cargandoAdjuntos = true;
    this.mensajeAdjuntos = '';
    this.adjuntoService.listarPorReporte(this.reporteId).subscribe({
      next: (data) => {
        this.adjuntos = data;
        this.cargandoAdjuntos = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.cargandoAdjuntos = false;
        this.mensajeAdjuntos = this.idioma.traducir('No se pudieron cargar los adjuntos.');
        this.cdr.markForCheck();
      },
    });
  }
}
