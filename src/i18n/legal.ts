// Contenido de la política de privacidad (docs/plan.md, paso 17).
//
// Ley N.º 18.331 de Protección de Datos Personales de Uruguay. Vive aparte de
// los JSON de interfaz (que son para textos cortos): esto es prosa larga en los
// 3 idiomas. Los párrafos se renderizan con set:html, así que pueden incluir
// enlaces (<a>); el contenido se escribe acá, en el repo, no viene del usuario.
//
// BORRADOR: antes de publicar (pasos 19–20) un responsable del hostel debe
// completar los placeholders [entre corchetes] y conviene una revisión legal.
// Si en el paso 20 se elige una analítica con cookies, actualizar la sección
// "Cookies".
import { site } from './../config';
import type { Lang } from './utils';

export interface LegalSection {
  heading: string;
  body: string[]; // párrafos (pueden contener <a>, <strong>)
}

export interface LegalDoc {
  title: string;
  description: string; // meta description de la página
  updated: string; // "Última actualización: …"
  intro: string[];
  sections: LegalSection[];
}

// Autoridad de control uruguaya.
const URCDP = 'https://www.gub.uy/unidad-reguladora-control-datos-personales/';
const mail = `<a href="mailto:${site.email}">${site.email}</a>`;
const urcdpLink = `<a href="${URCDP}" rel="noopener" target="_blank">URCDP</a>`;

export const privacidad: Record<Lang, LegalDoc> = {
  es: {
    title: 'Política de privacidad',
    description:
      'Cómo Hué Hostel trata tus datos personales, de acuerdo con la Ley N.º 18.331 de Uruguay.',
    updated: 'Última actualización: [completar antes de publicar]',
    intro: [
      'En Hué Hostel cuidamos tus datos personales. Esta política explica qué información tratamos cuando usás este sitio y cómo lo hacemos, de acuerdo con la Ley N.º 18.331 de Protección de Datos Personales de Uruguay y su decreto reglamentario.',
    ],
    sections: [
      {
        heading: 'Responsable del tratamiento',
        body: [
          `El responsable del tratamiento de los datos recogidos a través de este sitio es Hué Hostel [razón social y domicilio a completar], Punta del Diablo, Rocha, Uruguay. Ante cualquier consulta sobre tus datos, escribinos a ${mail}.`,
        ],
      },
      {
        heading: 'Qué datos tratamos y cómo',
        body: [
          'Este sitio es estático: no tiene servidores propios ni base de datos, y no almacena tus datos personales.',
          'El formulario de consulta no envía información a ningún servidor. Al completarlo, se arma un mensaje y se abre WhatsApp en tu dispositivo para que vos decidas enviarlo. Si nos escribís, tratamos el contenido de tu mensaje y tu número de teléfono con la única finalidad de responder tu consulta.',
          'La mensajería se realiza a través de WhatsApp, un servicio de WhatsApp LLC (Meta), regido por sus propias políticas de privacidad, ajenas a este sitio.',
        ],
      },
      {
        heading: 'Analítica de uso',
        body: [
          'Usamos estadísticas de uso de forma agregada y anónima (por ejemplo, páginas vistas, idioma elegido y clics en los botones de contacto) para entender cómo se usa el sitio y mejorarlo. Estas estadísticas no te identifican ni incluyen datos personales.',
        ],
      },
      {
        heading: 'Cookies',
        body: ['El sitio no utiliza cookies de seguimiento ni de publicidad.'],
      },
      {
        heading: 'Finalidad y base de licitud',
        body: [
          'Tratamos tus datos únicamente para responder tus consultas de disponibilidad. La base de licitud es tu consentimiento, que prestás al contactarnos (art. 9 de la Ley N.º 18.331).',
        ],
      },
      {
        heading: 'Conservación',
        body: [
          'Conservamos las conversaciones solo durante el tiempo necesario para atender tu consulta y los fines relacionados con ella.',
        ],
      },
      {
        heading: 'Destinatarios y transferencias',
        body: [
          'No vendemos ni cedemos tus datos. Pueden intervenir proveedores que hacen posible el servicio (mensajería de WhatsApp, alojamiento del sitio y analítica), que podrían procesar datos en servidores ubicados fuera de Uruguay.',
        ],
      },
      {
        heading: 'Tus derechos',
        body: [
          `Como titular de los datos, tenés derecho a acceder, rectificar, actualizar, incluir o suprimir tus datos personales (arts. 13 a 16 de la Ley N.º 18.331). Para ejercerlos, escribinos a ${mail}.`,
          `También podés presentar un reclamo ante la Unidad Reguladora y de Control de Datos Personales (${urcdpLink}) de Uruguay.`,
        ],
      },
      {
        heading: 'Cambios en esta política',
        body: [
          'Podemos actualizar esta política. Publicaremos cualquier cambio en esta misma página.',
        ],
      },
    ],
  },

  en: {
    title: 'Privacy policy',
    description:
      "How Hué Hostel handles your personal data, under Uruguay's Data Protection Act No. 18,331.",
    updated: 'Last updated: [complete before publishing]',
    intro: [
      "At Hué Hostel we look after your personal data. This policy explains what information we handle when you use this site and how, in line with Uruguay's Personal Data Protection Act No. 18,331 and its implementing decree.",
    ],
    sections: [
      {
        heading: 'Data controller',
        body: [
          `The controller of the data collected through this site is Hué Hostel [legal name and address to be completed], Punta del Diablo, Rocha, Uruguay. For any question about your data, write to us at ${mail}.`,
        ],
      },
      {
        heading: 'What data we handle and how',
        body: [
          'This is a static site: it has no servers of its own and no database, and it does not store your personal data.',
          'The enquiry form does not send any information to a server. When you fill it in, a message is built and WhatsApp opens on your device so that you decide whether to send it. If you write to us, we handle the content of your message and your phone number for the sole purpose of replying to your enquiry.',
          'Messaging takes place through WhatsApp, a service of WhatsApp LLC (Meta), governed by its own privacy policies, which are outside this site.',
        ],
      },
      {
        heading: 'Usage analytics',
        body: [
          'We use aggregated, anonymous usage statistics (for example, page views, chosen language and clicks on the contact buttons) to understand how the site is used and improve it. These statistics do not identify you and do not include personal data.',
        ],
      },
      {
        heading: 'Cookies',
        body: ['This site does not use tracking or advertising cookies.'],
      },
      {
        heading: 'Purpose and legal basis',
        body: [
          'We handle your data solely to respond to your availability enquiries. The legal basis is your consent, which you give by contacting us (section 9 of Act No. 18,331).',
        ],
      },
      {
        heading: 'Retention',
        body: [
          'We keep conversations only for as long as needed to handle your enquiry and related purposes.',
        ],
      },
      {
        heading: 'Recipients and transfers',
        body: [
          'We do not sell or transfer your data. Providers that make the service possible may be involved (WhatsApp messaging, site hosting and analytics), and they may process data on servers located outside Uruguay.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          `As the data subject, you have the right to access, rectify, update, include or delete your personal data (sections 13 to 16 of Act No. 18,331). To exercise them, write to us at ${mail}.`,
          `You may also file a complaint with Uruguay's Personal Data Regulatory and Control Unit (${urcdpLink}).`,
        ],
      },
      {
        heading: 'Changes to this policy',
        body: ['We may update this policy. Any change will be posted on this same page.'],
      },
    ],
  },

  pt: {
    title: 'Política de privacidade',
    description:
      'Como o Hué Hostel trata os seus dados pessoais, conforme a Lei n.º 18.331 do Uruguai.',
    updated: 'Última atualização: [preencher antes de publicar]',
    intro: [
      'No Hué Hostel cuidamos dos seus dados pessoais. Esta política explica quais informações tratamos quando você usa este site e como fazemos isso, conforme a Lei n.º 18.331 de Proteção de Dados Pessoais do Uruguai e seu decreto regulamentar.',
    ],
    sections: [
      {
        heading: 'Responsável pelo tratamento',
        body: [
          `O responsável pelo tratamento dos dados coletados por meio deste site é o Hué Hostel [razão social e endereço a preencher], Punta del Diablo, Rocha, Uruguai. Para qualquer dúvida sobre os seus dados, escreva para ${mail}.`,
        ],
      },
      {
        heading: 'Quais dados tratamos e como',
        body: [
          'Este site é estático: não tem servidores próprios nem banco de dados e não armazena os seus dados pessoais.',
          'O formulário de consulta não envia informações a nenhum servidor. Ao preenchê-lo, uma mensagem é montada e o WhatsApp abre no seu dispositivo para que você decida enviá-la. Se você nos escrever, tratamos o conteúdo da sua mensagem e o seu número de telefone com a única finalidade de responder à sua consulta.',
          'As mensagens são feitas pelo WhatsApp, um serviço da WhatsApp LLC (Meta), regido por suas próprias políticas de privacidade, alheias a este site.',
        ],
      },
      {
        heading: 'Análise de uso',
        body: [
          'Usamos estatísticas de uso de forma agregada e anônima (por exemplo, páginas vistas, idioma escolhido e cliques nos botões de contato) para entender como o site é usado e melhorá-lo. Essas estatísticas não identificam você nem incluem dados pessoais.',
        ],
      },
      {
        heading: 'Cookies',
        body: ['O site não utiliza cookies de rastreamento nem de publicidade.'],
      },
      {
        heading: 'Finalidade e base legal',
        body: [
          'Tratamos os seus dados apenas para responder às suas consultas de disponibilidade. A base legal é o seu consentimento, prestado ao entrar em contato conosco (art. 9 da Lei n.º 18.331).',
        ],
      },
      {
        heading: 'Conservação',
        body: [
          'Guardamos as conversas somente pelo tempo necessário para atender à sua consulta e às finalidades relacionadas.',
        ],
      },
      {
        heading: 'Destinatários e transferências',
        body: [
          'Não vendemos nem cedemos os seus dados. Podem intervir provedores que tornam o serviço possível (mensagens do WhatsApp, hospedagem do site e análise), que podem processar dados em servidores localizados fora do Uruguai.',
        ],
      },
      {
        heading: 'Os seus direitos',
        body: [
          `Como titular dos dados, você tem o direito de acessar, retificar, atualizar, incluir ou suprimir os seus dados pessoais (arts. 13 a 16 da Lei n.º 18.331). Para exercê-los, escreva para ${mail}.`,
          `Você também pode apresentar uma reclamação à Unidade Reguladora e de Controle de Dados Pessoais (${urcdpLink}) do Uruguai.`,
        ],
      },
      {
        heading: 'Alterações nesta política',
        body: ['Podemos atualizar esta política. Qualquer alteração será publicada nesta mesma página.'],
      },
    ],
  },
};
