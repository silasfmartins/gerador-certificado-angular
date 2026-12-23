import { Injectable, signal } from '@angular/core';
import type { CertificadoProps } from '../interfaces/certificado';

@Injectable({ providedIn: 'root' })
export class CertificadoService {
  certificados: CertificadoProps[] = [];
  readonly erro = signal('');

  carregar(): boolean {
    try {
      const raw = localStorage.getItem('certificados');
      const dados: unknown = raw === null ? [] : JSON.parse(raw);
      if (!Array.isArray(dados) || !dados.every(item =>
        typeof item?.id === 'string' && typeof item.nome === 'string' &&
        typeof item.dataEmissao === 'string' && Array.isArray(item.atividades) &&
        item.atividades.every((atividade: unknown) => typeof atividade === 'string')
      )) throw new Error('Histórico inválido');
      this.certificados = dados;
      this.erro.set('');
      return true;
    } catch {
      this.erro.set('Não foi possível ler o histórico. Os dados salvos foram preservados.');
      return false;
    }
  }

  adicionarCertificado(certificado: CertificadoProps): boolean {
    if (!this.carregar()) return false;
    const lista = [{ ...certificado, atividades: [...certificado.atividades] }, ...this.certificados];
    try {
      localStorage.setItem('certificados', JSON.stringify(lista));
      this.certificados = lista;
      return true;
    } catch {
      this.erro.set('Não foi possível salvar. Confira o espaço e as permissões do navegador e tente de novo.');
      return false;
    }
  }
}
