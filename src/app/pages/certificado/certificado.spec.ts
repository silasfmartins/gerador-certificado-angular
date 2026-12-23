import { ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { vi } from 'vitest';
import html2canvas from 'html2canvas';
import { CertificadoService } from '../../_services/certificado';
import { Certificado } from './certificado';

vi.mock('html2canvas', () => ({ default: vi.fn() }));

it('evita downloads duplicados e permite tentar novamente após falha de imagem', async () => {
  const tela = new Certificado(new CertificadoService(), {} as ActivatedRoute);
  tela.certificado = { id: '1', nome: 'Ana Silva', dataEmissao: '01/01/2026', atividades: ['Curso'] };
  tela.certificadoElement = new ElementRef(document.createElement('div'));
  const render = vi.mocked(html2canvas);
  render.mockRejectedValueOnce(new Error('falha'));
  const primeira = tela.downloadCertificado();
  expect(tela.baixando()).toBe(true);
  await tela.downloadCertificado();
  await primeira;
  expect(render).toHaveBeenCalledTimes(1);
  expect(tela.erroDownload()).toBe(true);
  expect(tela.baixando()).toBe(false);
  const canvas = document.createElement('canvas');
  canvas.toDataURL = () => 'data:image/png;base64,AA==';
  render.mockResolvedValueOnce(canvas);
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  try {
    await tela.downloadCertificado();
    expect(click).toHaveBeenCalledTimes(1);
    expect(tela.erroDownload()).toBe(false);
  } finally {
    click.mockRestore();
  }
});
