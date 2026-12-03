// Dados que valem para o site inteiro. Mudou aqui, muda em todas as páginas.

// Número do WhatsApp da Selari: só dígitos, com 55 e DDD (ex.: 5511999999999).
// Vazio por enquanto: os botões abrem o WhatsApp para a pessoa escolher o contato.
export const whatsapp = '557999239401';

// O mesmo número escrito para leitura, ex.: (79) 9923-9401
export const whatsappLegivel = whatsapp.replace(/^55(\d{2})(\d+)(\d{4})$/, '($1) $2-$3');

// Começo de todo link de WhatsApp do site
export const zapBase = `https://wa.me/${whatsapp}?text=`;

// Link de WhatsApp com a mensagem já escrita
export const zap = (mensagem: string) => zapBase + encodeURIComponent(mensagem);

// Profissões atendidas (rodapé "Ver todos os segmentos"; depois, uma página para cada)
export const segmentos = [
  'nutricionistas',
  'clínicas de estética',
  'psicólogos',
  'dentistas',
  'advogados',
  'barbearias',
  'salões de beleza',
  'personal trainers',
  'fisioterapeutas',
  'veterinários',
];
