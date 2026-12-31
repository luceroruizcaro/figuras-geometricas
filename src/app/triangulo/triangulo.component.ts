import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonImg,
  IonInput,
  IonItem,
  IonText,
} from '@ionic/angular';

import { TrianguloEscaleno } from '../modelo/figuras';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonImg,
    IonInput,
    IonItem,
    IonText,
  ],
})
export class TrianguloComponent {
  ladoAStr: string = '';
  ladoBStr: string = '';
  ladoCStr: string = '';
  resultado: string = '';
  mostrarResultado: boolean = false;

  calcularPerimetro(): void {
    const a = parseFloat(this.ladoAStr);
    const b = parseFloat(this.ladoBStr);
    const c = parseFloat(this.ladoCStr);

    if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a > 0 && b > 0 && c > 0) {
      const triangulo = new TrianguloEscaleno(a, b, c);
      const perimetro = triangulo.calcularPerimetro();
      this.resultado = `El perímetro es ${perimetro} cm`;
      this.mostrarResultado = true;
    }
  }
}
