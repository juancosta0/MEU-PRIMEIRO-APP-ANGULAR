import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  meuBoleano = false;
  atualizaBoleano() {
    if (this.meuBoleano) {
      this.meuBoleano = false;
    } else {
      this.meuBoleano = true;
    }
  }
}
