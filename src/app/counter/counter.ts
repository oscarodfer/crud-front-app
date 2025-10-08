import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html'
})
export class Counter implements OnInit {
  counter: number = 0;

  ngOnInit(): void {
    this.counter = sessionStorage.getItem('counter') ? Number(sessionStorage.getItem('counter')) : 0;
  }
  

  increment() {
    this.counter++;
    sessionStorage.setItem('counter', this.counter.toString());
  }
}
