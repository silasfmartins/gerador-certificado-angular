import { buscarCertificados } from './certificados';

const lista = [
  {id:'1', nome:'João Silva', atividades:['Inglês básico'], dataEmissao:'02/01/2025'},
  {id:'2', nome:'Ana Lima', atividades:['Excel'], dataEmissao:'04/12/2026'}
];

it('combina aluno e atividade sem exigir acentos nem maiúsculas', () => {
  expect(buscarCertificados(lista, ' ingles  JOAO ')).toEqual([lista[0]]);
});
it('filtra por data e restaura a lista sem alterar o histórico', () => {
  expect(buscarCertificados(lista, '2026')).toEqual([lista[1]]);
  expect(buscarCertificados(lista, 'ausente')).toEqual([]);
  expect(buscarCertificados(lista, '  ')).toEqual(lista);
  expect(lista.length).toBe(2);
});
