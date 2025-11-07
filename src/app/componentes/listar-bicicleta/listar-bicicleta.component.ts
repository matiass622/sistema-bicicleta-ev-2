import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BicicletaService } from '../../servicios/bicicleta.service';

@Component({
  selector: 'app-listar-bicicleta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-bicicleta.component.html',
  styleUrls: ['./listar-bicicleta.component.css']
})
export class ListarBicicletaComponent implements OnInit {

  bicicletas: any[] = [];
  error = '';

  constructor(private biciService: BicicletaService) {}

  ngOnInit(): void {
    this.cargarBicicletas();
  }

  cargarBicicletas(): void {
    this.biciService.listarBicicletas().subscribe({
      next: (data: any) => {
        // el backend del profe puede devolver array directo
        this.bicicletas = Array.isArray(data) ? data : [];
      },
      error: (err) => {
        console.error('Error al listar bicicletas:', err);
        this.error = 'No se pudieron cargar las bicicletas.';
      }
    });
  }
}
