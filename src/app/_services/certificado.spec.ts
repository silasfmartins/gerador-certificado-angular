import { CertificadoService } from './certificado';

describe('Histórico de certificados', () => {
  const exemplo = { id: '1', nome: 'Ana', dataEmissao: '01/02/2026', atividades: ['Curso'] };
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  beforeEach(() => {
    const values = new Map<string,string>();
    Object.defineProperty(globalThis, 'localStorage', {configurable:true, value:{
      getItem: (key:string) => values.get(key) ?? null,
      setItem: (key:string, value:string) => values.set(key,value),
    }});
  });
  afterEach(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else Reflect.deleteProperty(globalThis, 'localStorage');
  });
  it('não adiciona à lista se faltar espaço', () => {
    const service = new CertificadoService();
    localStorage.setItem = () => { throw new Error('sem espaço'); };
    expect(service.adicionarCertificado(exemplo)).toBe(false);
    expect(service.certificados).toEqual([]);
    expect(service.erro()).toBeTruthy();
  });

  it('preserva um histórico inválido em vez de sobrescrever', () => {
    const service = new CertificadoService();
    for (const raw of ['{', '[null]', '{}']) {
      localStorage.setItem('certificados', raw);
      expect(service.adicionarCertificado(exemplo)).toBe(false);
      expect(localStorage.getItem('certificados')).toBe(raw);
      expect(service.erro()).toBeTruthy();
    }
  });

  it('relê os certificados gravados por outra aba antes de salvar', () => {
    const service = new CertificadoService();
    localStorage.setItem('certificados', JSON.stringify([exemplo]));
    expect(service.adicionarCertificado({ ...exemplo, id: '2' })).toBe(true);
    const outro = new CertificadoService();
    expect(outro.carregar()).toBe(true);
    expect(outro.certificados.map(item => item.id)).toEqual(['2', '1']);
  });
});
