import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CaptchaResponse {
  captchaId: string;
  image: string;
}

export interface ValidarResponse {
  ok: boolean;
  mensaje: string;
}

@Injectable({ providedIn: 'root' })
export class CaptchaService {
  private http = inject(HttpClient);
  private API_URL = `${environment.API_URL}/captcha`;

  obtenerCaptcha(): Observable<CaptchaResponse> {
    return this.http.get<CaptchaResponse>(this.API_URL);
  }

  validarCaptcha(captchaId: string, respuesta: string, honeypot: string): Observable<ValidarResponse> {
    return this.http.post<ValidarResponse>(`${this.API_URL}/validar`, {
      captchaId,
      respuesta,
      honeypot,
    });
  }
}
