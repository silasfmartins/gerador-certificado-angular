import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink],
  template: `
    <section class="text-center">
      <h1 class="custom-title fw-bold">Página não encontrada</h1>
      <p>Confira o endereço ou consulte os certificados salvos neste navegador.</p>
      <a routerLink="/">Voltar à lista de certificados</a>
    </section>
  `,
})
export class NaoEncontrada {}
