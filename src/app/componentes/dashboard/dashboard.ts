import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../servicios/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

export class Dashboard {
  elementos: any[] = [];
  nombre = '';

  constructor(
    private api: Api
  ) {}

  guardar() {
    this.elementos.push({
  nombre: this.nombre});

    this.api.agregarElemento({

      nombre: this.nombre

    });

    this.nombre = '';
  }

}