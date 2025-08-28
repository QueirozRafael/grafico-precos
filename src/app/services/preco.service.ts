import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Preco } from '../models/Preco';

@Injectable({
  providedIn: 'root'
})

export class PrecoService {
  // back-end que retorna os valores
  private apiUrl = 'https://localhost:7115/api/preco';

  constructor(private http: HttpClient) {}

  getPrecos(): Observable<Preco[]> {
    return this.http.get<Preco[]>(this.apiUrl);
  }
}
