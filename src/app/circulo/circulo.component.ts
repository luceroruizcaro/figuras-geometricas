import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText 
} from '@ionic/angular';
import { Circulo } from '../modelo/figuras';


@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonImg, IonItem, IonInput, IonButton, IonText
  ]
})
export class CirculoComponent {
  radioStr: string = "";
  resultado: string = "";
  mostrarResultado: boolean = false;

  calcularPerimetro() {
    const radio = parseFloat(this.radioStr);
    if (!isNaN(radio) && radio > 0) {
      const circulo = new Circulo(radio);
      const perimetro = circulo.calcularPerimetro().toFixed(2);
      this.resultado = `El perímetro es ${perimetro} cm`;
      this.mostrarResultado = true;
    }
  }
}
