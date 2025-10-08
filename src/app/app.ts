import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title: string = '¡Hola mundo Angular desde componente!';
  users: string[] = ['María', 'Pedro', 'Juan', 'Ana'];
  visible: boolean = false;

  setVisible() {
    this.visible = this.visible? false : true;
    console.log('La variable visible ha cambiado. Se ha ejecutado setVisible() ' + this.visible);
  }
}
