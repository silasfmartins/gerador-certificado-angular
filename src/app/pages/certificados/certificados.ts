import { Component, signal, type OnInit } from '@angular/core';

import { ItemCertificado } from '../../_components/item-certificado/item-certificado';
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { RouterLink } from '@angular/router';
import { CertificadoService } from '../../_services/certificado';
import type { CertificadoProps } from '../../interfaces/certificado';

function normalizar(valor: string): string {
  return valor.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

export function buscarCertificados(lista: CertificadoProps[], busca: string): CertificadoProps[] {
  const termos = normalizar(busca).split(/\s+/).filter(Boolean);
  if (!termos.length) return lista;
  return lista.filter(item => {
    const texto = normalizar([item.nome, item.dataEmissao, ...item.atividades].join(' '));
    return termos.every(termo => texto.includes(termo));
  });
}

@Component({
  selector: 'app-certificados',
  imports: [ItemCertificado, SecondaryButton, RouterLink],
  templateUrl: './certificados.html',
  styleUrl: './certificados.css',
})
export class Certificados implements OnInit {

  certificados: CertificadoProps[] = [];

  readonly busca = signal('');

  get resultados() {
    return buscarCertificados(this.certificados, this.busca());
  }

  constructor(private certificadoService: CertificadoService) {}

  ngOnInit(): void {
    this.certificados = this.certificadoService.certificados
  }
}
