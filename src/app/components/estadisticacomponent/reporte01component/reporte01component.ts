import { Idiomaservice } from '../../../services/idiomaservice';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { Reporteservice } from '../../../services/reporteservice';
import { IncidenciasPorCategoriaDTO } from '../../../models/IncidenciasPorCategoriaDTO';

@Component({
  selector: 'app-reporte01component',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './reporte01component.html',
  styleUrl: './reporte01component.css',
})
export class Reporte01component implements OnInit {
  lista: IncidenciasPorCategoriaDTO[] = [];
  mensaje = '';

  private readonly paleta = ['#0D6A62', '#408F86', '#5C8FAA', '#9A5B00', '#1E7E4A', '#2B5B84'];

  public chartType: 'bar' = 'bar';

  public chartData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      {
        label: 'Cantidad de incidencias',
        data: [],
        backgroundColor: this.paleta,
        borderWidth: 1,
      },
    ],
  };

  public chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        onClick: () => {},
        labels: {
          padding: 16,
          generateLabels: (chart) => {
            const labels = chart.data.labels ?? [];
            const dataset = chart.data.datasets[0];
            if (!dataset) return [];
            const colors = Array.isArray(dataset.backgroundColor)
              ? (dataset.backgroundColor as string[])
              : [dataset.backgroundColor as string];

            return labels.map((label, index) => {
              const color = colors[index % colors.length] || '#0D6A62';
              return {
                text: `${label}: ${dataset.data[index]}`,
                fillStyle: color,
                strokeStyle: color,
                lineWidth: 1,
                hidden: false,
                index,
              };
            });
          },
        },
      },
      title: { display: true, text: 'Incidencias por categoría' },
    },
    scales: {
      x: {
        title: { display: true, text: 'Categoría' },
      },
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1, precision: 0 },
        title: { display: true, text: 'Cantidad de incidencias' },
      },
    },
  };

  constructor(
    public idioma: Idiomaservice,
    private rS: Reporteservice,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    if (this.chartOptions.plugins && this.chartOptions.plugins.title)
      this.chartOptions.plugins.title.text = this.idioma.traducir('Incidencias por categoría');
    if (this.chartOptions.scales) {
      const ejeX = this.chartOptions.scales['x'];
      const ejeY = this.chartOptions.scales['y'];
      if (ejeX && ejeX.title) ejeX.title.text = this.idioma.traducir('Categoría');
      if (ejeY && ejeY.title) ejeY.title.text = this.idioma.traducir('Cantidad de incidencias');
    }
    this.obtenerDatos();
  }

  obtenerDatos(): void {
    this.rS.incidenciasPorCategoria().subscribe({
      next: (data: IncidenciasPorCategoriaDTO[]) => {
        this.lista = data;
        this.mensaje =
          data.length === 0 ? this.idioma.traducir('No hay datos registrados para mostrar.') : '';
        this.chartData = {
          labels: data.map((item) => item.categoria),
          datasets: [
            {
              label: this.idioma.traducir('Cantidad de incidencias'),
              data: data.map((item) => item.cantidad),
              backgroundColor: data.map((_, i) => this.paleta[i % this.paleta.length]),
              borderWidth: 1,
            },
          ],
        };
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(this.idioma.traducir('Error al cargar reporte 01:'), error);
        this.mensaje = this.idioma.traducir(
          'No se pudo cargar el reporte de incidencias por categoría.',
        );
        this.cdr.detectChanges();
      },
    });
  }
}
