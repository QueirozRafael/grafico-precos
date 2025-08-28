import { Component, OnInit } from '@angular/core';
import { PrecoService } from './services/preco.service';
import { Preco } from './models/Preco';
import { CommonModule } from '@angular/common';
import {
  Chart,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  LineController,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [CommonModule],
  styleUrl: './app.component.css'
})

export class AppComponent implements OnInit {
  title = 'grafico-precos';

  constructor(private precoService: PrecoService) {
    // REGISTRANDO os componentes usados no gráfico
    Chart.register(
      LineElement,
      PointElement,
      CategoryScale,
      LinearScale,
      LineController,
      Tooltip,
      Legend,
      Title,
    );
  }

  ngOnInit(): void {
    this.precoService.getPrecos().subscribe(data => {
      this.gerarGrafico(data);
    });
  }

  gerarGrafico(dados: Preco[]): void {
    const anos = Array.from(new Set(dados.map(p => p.ano))).sort();
    const feijao = anos.map(ano => {
      const item = dados.find(p => p.produto === 'feijão' && p.ano === ano);
      return item ? item.valor.toFixed(2) : 0;
    });
    const arroz = anos.map(ano => {
      const item = dados.find(p => p.produto === 'arroz' && p.ano === ano);
      return item ? item.valor.toFixed(2) : 0;
    });

    new Chart('graficoCanvas', {
      type: 'line',
      data: {
        labels: anos.map(String),
        datasets: [
          {
            label: 'Feijão',
            data: feijao,
            borderColor: 'rgba(75, 192, 192, 0.7)',
            backgroundColor: 'rgba(75, 192, 192, 0.7)',
            fill: false,
            // tension: 0.1
          },
          {
            label: 'Arroz',
            data: arroz,
            borderColor: 'rgba(255, 159, 64, 0.7)',
            backgroundColor: 'rgba(255, 159, 64, 0.7)',
            fill: false,
            // tension: 0.1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true
          }
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.dataset.label || '';
                const value = context.parsed.y;
                return `${label}: R$ ${value.toFixed(2)}`;
              }
            }
          },
          legend: {
            position: 'top'
          }
        }
      }
    });
  }
}