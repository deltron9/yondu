import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CaptchaService } from '../../services/captchaService';

@Component({
  selector: 'app-verificacion',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './verificacion.html',
  styleUrl: './verificacion.css',
})
export class Verificacion implements OnInit {
  private captchaService = inject(CaptchaService);
  private router = inject(Router);

  captchaImage = signal<string>('');
  captchaId = signal<string>('');
  errorMsg = signal<string>('');
  cargando = signal<boolean>(false);

  userInput = '';
  honeypot = '';
  acceptedTerms = false;

  ngOnInit(): void {
    this.generarCaptcha();
  }

  generarCaptcha(): void {
    this.errorMsg.set('');
    this.userInput = '';
    this.captchaImage.set('');

    this.captchaService.obtenerCaptcha().subscribe({
      next: (res) => {
        this.captchaId.set(res.captchaId);
        this.captchaImage.set(res.image);
      },
      error: () => {
        this.errorMsg.set('No se pudo cargar el código.');
      },
    });
  }

  verificarYEntrar(): void {
    if (!this.acceptedTerms) {
      this.errorMsg.set('Tenés que aceptar los Términos y Condiciones.');
      return;
    }

    if (this.userInput.trim().length !== 5) {
      this.errorMsg.set('Ingresá los 5 caracteres del captcha.');
      return;
    }

    this.cargando.set(true);
    this.errorMsg.set('');

    this.captchaService
      .validarCaptcha(this.captchaId(), this.userInput, this.honeypot)
      .subscribe({
        next: (res) => {
          this.cargando.set(false);
          if (res.ok) {
            sessionStorage.setItem('yondu_verificado', 'true');
            this.router.navigate(['/']);
          }
        },
        error: (err) => {
          this.cargando.set(false);
          this.errorMsg.set(err.error?.mensaje || 'Código incorrecto.');
          this.generarCaptcha();
        },
      });
  }
}
