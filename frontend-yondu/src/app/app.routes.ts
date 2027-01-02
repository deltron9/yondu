import { Routes } from '@angular/router';
import { Verificacion} from './pages/verificacion/verificacion';
import { Home } from './pages/home/home';
import { verificacionGuard } from './guards/verificacion-guard';
import { NoEncontrada } from './pages/no-encontrada/no-encontrada';

export const routes: Routes = [
  { path: 'verificacion', 
    component: Verificacion 
  },
  { path: '', 
    component: Home, 
    canActivate: [verificacionGuard] 
  },
  { path: '**',
    redirectTo: 'no-encontrada' 
  },
  {
    path: 'no-encontrada',
    component: NoEncontrada
  }
];
