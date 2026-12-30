import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonItem, IonSelect, IonSelectOption } from '@ionic/angular';
import { CirculoComponent } from '../circulo/circulo.component';
import { TrianguloComponent } from '../triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule, FormsModule, IonContent, IonItem, 
    IonSelect, IonSelectOption, CirculoComponent, TrianguloComponent
  ],
})
export class HomePage {
  figuraSeleccionada: string = "";
}
