import { Component, signal, ViewChild, type ElementRef, type OnInit } from '@angular/core';
import { SecondaryButton } from '../../_components/secondary-button/secondary-button';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CertificadoService } from '../../_services/certificado';
import type { CertificadoProps } from '../../interfaces/certificado';

@Component({
  selector: 'app-certificado',
  imports: [SecondaryButton, RouterLink],
  templateUrl: './certificado.html',
  styleUrl: './certificado.css',
})
export class Certificado implements OnInit {
  readonly baixando = signal(false);
  readonly erroDownload = signal(false);
  id: string | null = null;
  certificado: CertificadoProps | undefined;

  @ViewChild('certificadoContainer') certificadoElement!: ElementRef;

  constructor(private certificadoSevice: CertificadoService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.id = params.get('id')
      this.certificado = this.certificadoSevice.certificados.find(item => item.id === this.id)
    })
  }

  async downloadCertificado() {
    const certificado = this.certificado;
    if (!certificado || this.baixando()) return;

    this.baixando.set(true);
    this.erroDownload.set(false);
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(this.certificadoElement.nativeElement, { scale: 2 });
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      if (link.href === 'data:,') throw new Error('Imagem vazia');
      const nome = certificado.nome.trim().replace(/[^\p{L}\p{N}-]+/gu, '_');
      link.download = `certificado_${nome}.png`;
      link.click();
    } catch {
      this.erroDownload.set(true);
    } finally {
      this.baixando.set(false);
    }
  }
}
