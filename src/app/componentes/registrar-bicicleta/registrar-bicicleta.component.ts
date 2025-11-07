import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BicicletaService } from '../../servicios/bicicleta.service';

@Component({
  selector: 'app-registrar-bicicleta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrar-bicicleta.component.html',
  styleUrls: ['./registrar-bicicleta.component.css']
})
export class RegistrarBicicletaComponent {

  mensaje = '';
  error = '';

  form = {
    rut: '',
    marca: '',
    modelo: '',
    color: '',
    estacionamiento: ''
  };

  constructor(private biciService: BicicletaService) {}

  onSubmit() {
    this.error = '';
    this.mensaje = '';

    const rut = this.form.rut || '11111111-1';

    const biciData = {
      rut,
      marca: this.form.marca || 'Oxford',
      modelo: this.form.modelo || 'Urban',
      color: this.form.color || 'Negra',
      estacionamiento: this.form.estacionamiento || 'A2'
    };

    console.log('📦 Intentando registrar bici con:', biciData);

    this.biciService.registrarBicicleta(biciData).subscribe({
      next: (res) => {
        console.log('✅ Bicicleta registrada directo:', res);
        this.mensaje = 'Bicicleta registrada correctamente.';
        this.form = { rut: '', marca: '', modelo: '', color: '', estacionamiento: '' };
      },
      error: (err) => {
        console.error('❌ Error al registrar bicicleta:', err);
        const detalle = err.error && err.error.message ? err.error.message : '';

        if (detalle === 'Estudiante no encontrado. Registra primero al estudiante.') {
          // Crear estudiante automáticamente si no existe
          const estudianteData = {
            rut,
            nombre: 'SinNombre',
            apellido: 'SinApellido',
            correo: 'sinmail@example.com'
          };

          console.log('➡️ Creando estudiante porque no existía...', estudianteData);

          this.biciService.crearEstudiante(estudianteData).subscribe({
            next: () => {
              console.log('✅ Estudiante creado, reintentando bici...');
              this.biciService.registrarBicicleta(biciData).subscribe({
                next: () => {
                  this.mensaje = 'Bicicleta registrada correctamente.';
                  this.form = { rut: '', marca: '', modelo: '', color: '', estacionamiento: '' };
                },
                error: (e2) => {
                  console.error('❌ Aún así falló al registrar la bici:', e2);
                  this.error = 'No se pudo registrar la bicicleta después de crear el estudiante.';
                }
              });
            },
            error: (eEst) => {
              console.error('❌ No se pudo crear el estudiante:', eEst);
              this.error = 'No se pudo registrar la bicicleta porque no se pudo crear el estudiante.';
            }
          });
        } else {
          this.error = 'No se pudo registrar la bicicleta. Revisa la consola.';
        }
      }
    });
  }
}
