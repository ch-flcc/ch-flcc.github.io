// Todo el contenido del sitio vive aquí: editar este archivo basta para actualizar la web.

export const perfil = {
  nombre: 'Fredi Luis Chipa Chávez',
  nombreCorto: 'Fredi Chipa',
  titulo: 'Analista de Ciberseguridad Junior',
  subtitulo: 'SOC / Blue Team · Soporte TI · Desarrollo web',
  ubicacion: 'Lima, Perú',
  resumen:
    'Egresado de Ingeniería de Ciberseguridad (SENATI). Monitoreo y respondo incidentes con SIEM y SOAR, doy soporte a usuarios y construyo y despliego servicios web pensando en la seguridad desde el inicio.',
  email: 'fluischipachavez@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fredi-luis-chipa-chavez-004b49345',
  github: 'https://github.com/ch-flcc',
};

export const sobreMi = [
  'Me formé como ingeniero de ciberseguridad en SENATI y desde abril de 2026 trabajo en el equipo Blue Team y de soporte de FraGoTe Software Factory. Mi día a día es revisar alertas, entender qué pasó y dejar cada caso documentado para que no se repita.',
  'Fuera del trabajo monto mis propios laboratorios: un SIEM + SOAR que detecta ataques y bloquea al atacante en segundos, redes segmentadas con firewall e IPS, y este mismo sitio. Uso herramientas de IA para avanzar rápido, pero reviso y pruebo todo lo que publico.',
];

export const experiencia = [
  {
    cargo: 'Analista de Ciberseguridad (Blue Team) y Soporte TI',
    empresa: 'FraGoTe Software Factory',
    periodo: 'Abr. 2026 – Dic. 2026',
    puntos: [
      'Monitoreo y triage de alertas en Wazuh: análisis de logs, indicadores de compromiso y escalamiento de incidentes.',
      'Reglas de detección mapeadas a MITRE ATT&CK para fuerza bruta, accesos indebidos e integridad de archivos.',
      'Respuesta automatizada con Shuffle (SOAR): bloqueo de IP en Cloudflare por API y aviso inmediato por Telegram.',
      'Pruebas de seguridad en aplicaciones web internas (OWASP Top 10) y gestión de vulnerabilidades en servidores Linux.',
      'Atención de incidencias de usuarios por tickets y documentación de procedimientos e informes.',
    ],
  },
];

export type Proyecto = {
  nombre: string;
  resumen: string;
  puntos: string[];
  tags: string[];
  repo: string;
  destacado?: boolean;
};

export const proyectos: Proyecto[] = [
  {
    nombre: 'CENTINELA — SIEM + SOAR',
    resumen:
      'Plataforma de detección y respuesta en capas: Cloudflare en el borde, Wazuh detecta y Shuffle bloquea al atacante y avisa por Telegram.',
    puntos: [
      '12 detecciones mapeadas a MITRE ATT&CK: fuerza bruta lenta, credencial robada, enumeración, FIM y CVE.',
      'Wazuh y Shuffle en Docker detrás de Cloudflare (Tunnel, WAF, Turnstile), sin puertos abiertos.',
      'Workflow SOAR que bloquea la IP por API y notifica al equipo en segundos.',
    ],
    tags: ['Wazuh', 'Shuffle', 'Docker', 'Cloudflare', 'MITRE ATT&CK'],
    repo: 'https://github.com/ch-flcc/centinela-siem-soar',
    destacado: true,
  },
  {
    nombre: 'Seguridad perimetral con pfSense',
    resumen:
      'Red segmentada WAN / LAN / DMZ con política deny-all, VPN de acceso remoto e IPS que bloquea al atacante de forma automática.',
    puntos: [
      'Rate limiting que frena un SYN flood con IP falsas que antes tumbaba el sitio.',
      'Suricata (ET Open) en modo IPS, OpenVPN y VLANs por departamento.',
      'Validado con el ciclo atacar → proteger → volver a atacar desde Kali.',
    ],
    tags: ['pfSense', 'Suricata', 'OpenVPN', 'VLAN'],
    repo: 'https://github.com/ch-flcc/pfsense-perimeter-lab',
    destacado: true,
  },
  {
    nombre: 'SIEM con Splunk',
    resumen:
      'Detecciones SPL mapeadas a MITRE ATT&CK, dashboard en tiempo real y alertas de fuerza bruta SSH por correo.',
    puntos: [],
    tags: ['Splunk', 'SPL', 'MITRE ATT&CK'],
    repo: 'https://github.com/ch-flcc/splunk-siem-project',
  },
  {
    nombre: 'FortiGate UTM Hub-and-Spoke',
    resumen:
      'Seguridad perimetral con FortiGate (FortiOS 7): NAT centralizado, antivirus, filtro web, control de aplicaciones y VPN SSL, simulado en GNS3.',
    puntos: [],
    tags: ['FortiGate', 'GNS3', 'VPN SSL'],
    repo: 'https://github.com/ch-flcc/FORTIGATE-UTM',
  },
  {
    nombre: 'Laboratorio de pentesting en Debian',
    resumen:
      'Máquina Debian 13 documentada paso a paso e instalador en Python de herramientas por categoría: recon, web, contraseñas, wireless y tráfico.',
    puntos: [],
    tags: ['Debian', 'Python', 'Pentesting'],
    repo: 'https://github.com/ch-flcc/Guia-Instalacion-Debian-Pentesting',
  },
  {
    nombre: 'Este portafolio',
    resumen:
      'Sitio estático hecho con Astro, responsive y optimizado para buscadores, desplegado en GitHub Pages con GitHub Actions.',
    puntos: [],
    tags: ['Astro', 'HTML', 'CSS', 'SEO', 'GitHub Pages'],
    repo: 'https://github.com/ch-flcc/ch-flcc.github.io',
  },
];

export const habilidades = [
  { grupo: 'SOC / SIEM', items: ['Wazuh', 'Splunk', 'Shuffle (SOAR)', 'Análisis de logs', 'Triage de alertas', 'MITRE ATT&CK'] },
  { grupo: 'Redes y seguridad', items: ['TCP/IP', 'VLAN', 'VPN', 'pfSense', 'Suricata', 'FortiGate', 'Cloudflare'] },
  { grupo: 'Sistemas y soporte', items: ['Linux (Debian)', 'Windows', 'Active Directory', 'Microsoft 365', 'Docker', 'Tickets (GLPI, Jira)'] },
  { grupo: 'Desarrollo web', items: ['HTML', 'CSS responsive', 'JavaScript', 'Python', 'SQL', 'Astro', 'nginx', 'GitHub Pages'] },
  { grupo: 'Herramientas', items: ['Git y GitHub', 'Nmap', 'Wireshark', 'Kali Linux', 'Desarrollo asistido por IA'] },
];

export const formacion = {
  carrera: 'Ingeniería de Ciberseguridad',
  institucion: 'SENATI',
  estado: 'Egresado · 2024 – 2026',
  certificaciones: [
    'Cisco — Introduction to Cybersecurity',
    'Fortinet — NSE 1, NSE 2 y NSE 3 (en curso)',
  ],
};
