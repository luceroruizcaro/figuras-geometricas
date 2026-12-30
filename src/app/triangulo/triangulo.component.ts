import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText 
} from '@ionic/angular';
import { TrianguloEscaleno } from '../modelo/figuras';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText
  ]
})
export class TrianguloComponent {
  ladoAStr: string = "";
  ladoBStr: string = "";
  ladoCStr: string = "";
  resultado: string = "";
  mostrarResultado: boolean = false;

  calcularPerimetro() {
    const a = parseFloat(this.ladoAStr);
    const b = parseFloat(this.ladoBStr);
    const c = parseFloat(this.ladoCStr);

    if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a > 0 && b > 0 && c > 0) {
      const triangulo = new TrianguloEscaleno(a, b, c);
      const perimetro = triangulo.calcularPerimetro();
      this.resultado = `El perímetro es ${perimetro}`;
      this.mostrarResultado = true;
    }
  }
}