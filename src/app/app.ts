import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  title: string = '¡Hola mundo Angular desde componente!';
  subtitle: string = 'Contador con estado de sesión'
  users: string[] = ['María', 'Pedro', 'Juan', 'Ana'];
  visible: boolean = false;
  counter: number = 0;

  ngOnInit(): void {
    this.counter = parseInt(sessionStorage.getItem('counter')!) || 0;
  }

  setVisible() {
    this.visible = this.visible? false : true;
    console.log('La variable visible ha cambiado. Se ha ejecutado setVisible() ' + this.visible);
  }

  setCounter(counter: number): void {
    this.counter = counter;
  }
}
