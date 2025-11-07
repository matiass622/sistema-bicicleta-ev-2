import { Routes } from '@angular/router';

// los que ya tenías
import { Inicio } from './componentes/inicio/inicio';
import { EstudianteCrear } from './componentes/estudiante-crear/estudiante-crear';
import { EstudiantesListar } from './componentes/estudiantes-listar/estudiantes-listar';
import { BuscarPorRut } from './componentes/buscar-por-rut/buscar-por-rut';
import { BuscarBicicletasPorRut } from './componentes/buscar-bicicletas-por-rut/buscar-bicicletas-por-rut';

// los nuevos
import { RegistrarBicicletaComponent } from './componentes/registrar-bicicleta/registrar-bicicleta.component';
import { ListarBicicletaComponent } from './componentes/listar-bicicleta/listar-bicicleta.component';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },

  // rutas que ya venían
  { path: 'estudiante-crear', component: EstudianteCrear },
  { path: 'estudiante-listar', component: EstudiantesListar },
  { path: 'buscar-por-rut', component: BuscarPorRut },
  { path: 'buscar-bicicleta-por-rut', component: BuscarBicicletasPorRut },

  // rutas nuevas
  { path: 'bicicleta/registrar', component: RegistrarBicicletaComponent },
  { path: 'bicicleta/listar', component: ListarBicicletaComponent },
    { path: 'estudiante-crear', component: EstudianteCrear },

  
];
