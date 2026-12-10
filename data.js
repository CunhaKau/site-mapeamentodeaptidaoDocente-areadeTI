// Base completa dos cursos organizados por Aba do Itinerário Formativo de TI

const ITINERARIO_DOCENTE = [
  {
    id: "aplicativos",
    aba: "Aplicativos",
    titulo: "Office e Relatórios Gerenciais",
    descricao: "Informática Essencial, Excel (Básico ao Avançado, Macros, Dashboards, VBA), PowerPoint, MS Project, Power BI, DAX e Big Data.",
    grupos: [
      {
        nome: "Pacote Office, Excel & Automação",
        cursos: [
          { id: "app-1", nome: "Informática Essencial Windows e Office", horas: 80, categoria: "livre" },
          { id: "app-2", nome: "Excel para Iniciantes", horas: 24, categoria: "livre" },
          { id: "app-3", nome: "Excel Avançado I: Funções", horas: 24, categoria: "livre" },
          { id: "app-4", nome: "Excel Avançado II: Ferramentas e Base de Dados", horas: 24, categoria: "livre" },
          { id: "app-5", nome: "Macros do Excel", horas: 28, categoria: "livre", alternativa: "Inclui: Excel Iniciação em Macros (24h)" },
          { id: "app-6", nome: "Formação Excel do Básico ao Avançado", horas: 72, categoria: "formacao" },
          { id: "app-7", nome: "Criando Planilhas Interativas e Dashboards", horas: 28, categoria: "livre" },
          { id: "app-8", nome: "Excel com VBA", horas: 30, categoria: "livre" },
          { id: "app-9", nome: "PowerPoint Avançado", horas: 24, categoria: "livre", alternativa: "Inclui: PowerPoint: Recursos Profissionais (24h)" }
        ]
      },
      {
        nome: "Gestão de Projetos, Power BI & Dados",
        cursos: [
          { id: "app-10", nome: "MS Project 2019 Avançado", horas: 20, categoria: "livre" },
          { id: "app-11", nome: "MS Project - Gestão de Projetos", horas: 32, categoria: "livre" },
          { id: "app-12", nome: "Inteligência Artificial com Excel", horas: 20, categoria: "livre" },
          { id: "app-13", nome: "Business Intelligence com Excel", horas: 40, categoria: "livre" },
          { id: "app-14", nome: "Power BI", horas: 40, categoria: "livre" },
          { id: "app-15", nome: "Funções DAX", horas: 30, categoria: "livre" },
          { id: "app-16", nome: "IA Aplicada ao Power BI", horas: 20, categoria: "livre" },
          { id: "app-17", nome: "Fundamentos de Big Data", horas: 24, categoria: "livre" }
        ]
      }
    ]
  },

  {
    id: "infraestrutura",
    aba: "Infraestrutura",
    titulo: "Infraestrutura, Redes & Computação em Nuvem",
    descricao: "Hardware, Redes LAN, Windows Server, Linux, Cisco CCNA e Cloud Computing (Microsoft Azure, AWS e Google Cloud).",
    grupos: [
      {
        nome: "Hardware, Redes Locais & Servidores",
        cursos: [
          { id: "inf-1", nome: "Manutenção de Microcomputadores", horas: 40, categoria: "livre" },
          { id: "inf-2", nome: "Manutenção de Microcomputadores – Implantação de Rede Local", horas: 60, categoria: "livre" },
          { id: "inf-3", nome: "Formação em Hardware", horas: 80, categoria: "formacao" },
          { id: "inf-4", nome: "Instalação e Implementação de Redes LAN", horas: 96, categoria: "livre" },
          { id: "inf-5", nome: "Administração de Windows Server", horas: 40, categoria: "livre" },
          { id: "inf-6", nome: "Linux Essentials", horas: 40, categoria: "livre" },
          { id: "inf-7", nome: "Ubuntu Server", horas: 40, categoria: "livre" },
          { id: "inf-8", nome: "CCNA 1: Introduction to Networks", horas: 72, categoria: "certificacao" },
          { id: "inf-9", nome: "CCNA 2: Switching, Routing and Wireless", horas: 72, categoria: "certificacao" },
          { id: "inf-10", nome: "CCNA 3: Enterprise Networking & Security", horas: 72, categoria: "certificacao" },
          { id: "inf-11", nome: "Formação Cisco CCNA v7.0", horas: 216, categoria: "formacao" },
          { id: "inf-12", nome: "Técnico em Informática (1200h) / Técnico em Redes de Computadores (1000h)", horas: 1000, categoria: "tecnico" }
        ]
      },
      {
        nome: "Computação em Nuvem (Azure, AWS & Google Cloud)",
        cursos: [
          { id: "inf-15", nome: "Implantação de Serviços em Nuvem - Microsoft AZ-900", horas: 24, categoria: "certificacao", alternativa: "Inclui: Fundamentos de Microsoft Azure (32h)" },
          { id: "inf-16", nome: "Desenvolvimento de Soluções de Inteligência Artificial na Nuvem", horas: 20, categoria: "livre" },
          { id: "inf-17", nome: "Desenvolvimento de Soluções de Dados na Nuvem", horas: 20, categoria: "livre" },
          { id: "inf-18", nome: "Desenvolvimento de Soluções IoT na Nuvem", horas: 40, categoria: "livre" },
          { id: "inf-19", nome: "Desenvolvimento de Soluções para o Microsoft Azure", horas: 40, categoria: "livre" },
          { id: "inf-20", nome: "Cientista de Dados com Azure", horas: 40, categoria: "livre" },
          { id: "inf-21", nome: "Amazon AWS Cloud Practitioner - Básico para Certificação", horas: 40, categoria: "certificacao" },
          { id: "inf-22", nome: "Associate Cloud Engineer Powered by Google Cloud", horas: 160, categoria: "certificacao" },
          { id: "inf-23", nome: "Analista em Nuvem", horas: 450, categoria: "formacao" },
          { id: "inf-13", nome: "Inteligência Artificial Voltada a Redes de Computadores", horas: 24, categoria: "livre" },
          { id: "inf-14", nome: "Computação Quântica", horas: 32, categoria: "livre" }
        ]
      }
    ]
  },

  {
    id: "desenvolvimento",
    aba: "Desenvolvimento",
    titulo: "Desenvolvimento de Software, Web, Mobile & Banco de Dados",
    descricao: "Lógica, C#, PHP/Laravel, Python/Django, Java/Kotlin/Flutter, JavaScript (React, Angular, Node.js), SQL e Oracle DBA.",
    grupos: [
      {
        nome: "C# & Sistemas Desktop / Corporativos",
        cursos: [
          { id: "dev-1", nome: "Lógica de Programação (com C#)", horas: 40, categoria: "livre" },
          { id: "dev-4", nome: "Desenvolvimento de Sistemas para Desktop com Visual Studio", horas: 96, categoria: "livre" },
          { id: "dev-5", nome: "Programador de Sistemas", horas: 200, categoria: "formacao" },
          { id: "dev-6", nome: "Técnico em Informática", horas: 1200, categoria: "tecnico" },
          { id: "dev-7", nome: "Técnico em Desenvolvimento de Sistemas", horas: 1200, categoria: "tecnico" }
        ]
      },
      {
        nome: "Desenvolvimento Web com PHP & Laravel",
        cursos: [
          { id: "dev-8", nome: "Lógica de Programação direcionada a PHP", horas: 40, categoria: "livre" },
          { id: "dev-9", nome: "PHP com MySQL", horas: 40, categoria: "livre" },
          { id: "dev-10", nome: "Formação Front-End", horas: 108, categoria: "formacao" },
          { id: "dev-11", nome: "Programador Web (usando PHP)", horas: 240, categoria: "formacao" },
          { id: "dev-12", nome: "Desenvolvedor Back-End (PHP e Laravel)", horas: 500, categoria: "formacao" },
          { id: "dev-13", nome: "Técnico em Informática para Internet", horas: 1000, categoria: "tecnico" }
        ]
      },
      {
        nome: "Python, Django & Inteligência Artificial",
        cursos: [
          { id: "dev-14", nome: "Introdução à Programação com Python (ou Python I)", horas: 40, categoria: "livre" },
          { id: "dev-15", nome: "Python II - Desenvolvendo Aplicações Web", horas: 60, categoria: "livre" },
          { id: "dev-16", nome: "Construção de Bots com IA", horas: 60, categoria: "livre" },
          { id: "dev-17", nome: "Assistente em Desenvolvimento e Implementação de IA", horas: 260, categoria: "formacao" },
          { id: "dev-19", nome: "Desenvolvedor Full Stack (Python e Django)", horas: 388, categoria: "formacao" },
          { id: "dev-18", nome: "Desenvolvedor Back-End (Python e Django)", horas: 500, categoria: "formacao" },
          { id: "dev-20", nome: "Técnico em Inteligência Artificial", horas: 1000, categoria: "tecnico" }
        ]
      },
      {
        nome: "Java, Kotlin & Desenvolvimento Mobile",
        cursos: [
          { id: "dev-22", nome: "Introdução à Linguagem JAVA", horas: 40, categoria: "livre" },
          { id: "dev-23", nome: "Desenvolvedor Android (Java/Spring, Kotlin ou Flutter)", horas: 40, categoria: "livre" },
          { id: "dev-24", nome: "Desenvolvedor Front-End Mobile", horas: 60, categoria: "livre" },
          { id: "dev-25", nome: "Desenvolvedor Back-End Mobile", horas: 120, categoria: "livre" },
          { id: "dev-26", nome: "Desenvolvedor Mobile (Java, Spring ou Kotlin)", horas: 392, categoria: "formacao" },
          { id: "dev-27", nome: "Desenvolvedor Back-End (Java ou Kotlin)", horas: 500, categoria: "formacao" },
          { id: "dev-28", nome: "Assistente de Desenvolvimento de Aplicativos Computacionais", horas: 620, categoria: "formacao" }
        ]
      },
      {
        nome: "JavaScript Moderno (React, Angular & Node.js)",
        cursos: [
          { id: "dev-29", nome: "Lógica de Programação (usando JavaScript)", horas: 40, categoria: "livre" },
          { id: "dev-30", nome: "Desenvolvedor Web Front-End 1: HTML e CSS", horas: 60, categoria: "livre" },
          { id: "dev-31", nome: "Desenvolvedor Web Front-End 2: JavaScript", horas: 48, categoria: "livre" },
          { id: "dev-32", nome: "Desenvolvedor Front-End", horas: 264, categoria: "formacao" },
          { id: "dev-33", nome: "ReactJS: Interfaces Front-End", horas: 40, categoria: "livre" },
          { id: "dev-34", nome: "Angular: Interfaces Front-End", horas: 40, categoria: "livre" },
          { id: "dev-35", nome: "Desenvolvedor Web Back-End: Node.js", horas: 40, categoria: "livre" },
          { id: "dev-37", nome: "Desenvolvedor Full-Stack", horas: 388, categoria: "formacao" },
          { id: "dev-36", nome: "Desenvolvedor Back-End (Node.js)", horas: 500, categoria: "formacao" }
        ]
      },
      {
        nome: "Banco de Dados, Oracle DBA & Ciência de Dados",
        cursos: [
          { id: "dev-38", nome: "Banco de Dados para Web", horas: 84, categoria: "livre" },
          { id: "dev-39", nome: "Administração do MySQL", horas: 36, categoria: "livre" },
          { id: "dev-40", nome: "DBA Oracle 21c - SQL", horas: 36, categoria: "certificacao" },
          { id: "dev-41", nome: "Formação DBA Oracle - Certified Professional", horas: 108, categoria: "certificacao" },
          { id: "dev-42", nome: "Administrador de Banco de Dados", horas: 200, categoria: "formacao" },
          { id: "dev-43", nome: "Assistente em Gestão de Dados", horas: 360, categoria: "formacao" },
          { id: "dev-44", nome: "Linguagem de Programação R", horas: 40, categoria: "livre" }
        ]
      }
    ]
  },

  {
    id: "ia-cg",
    aba: "IA e Computação Gráfica",
    titulo: "Inteligência Artificial & Computação Gráfica",
    descricao: "Photoshop, SketchUp, AutoCAD, Web Design, Machine Learning, Blockchain e IA Generativa aplicada.",
    grupos: [
      {
        nome: "Computação Gráfica, 2D/3D & Web Design",
        cursos: [
          { id: "iacg-1", nome: "Photoshop - Pintura Digital", horas: 40, categoria: "livre", alternativa: "Inclui: Photoshop - Tratamento de Imagem (40h)" },
          { id: "iacg-2", nome: "Photoshop para Mídias Sociais", horas: 36, categoria: "livre" },
          { id: "iacg-3", nome: "SketchUp Pro na Prática: Modelagem 3D para Iniciantes", horas: 40, categoria: "livre" },
          { id: "iacg-4", nome: "AutoCAD - Projetos em 2D", horas: 42, categoria: "livre" },
          { id: "iacg-5", nome: "Criação e Gerenciamento de Sites para Iniciantes", horas: 30, categoria: "livre" },
          { id: "iacg-6", nome: "Web Designer", horas: 160, categoria: "formacao" },
          { id: "iacg-7", nome: "Técnico em Computação Gráfica", horas: 1000, categoria: "tecnico" }
        ]
      },
      {
        nome: "Inteligência Artificial, Machine Learning & Blockchain",
        cursos: [
          { id: "iacg-8", nome: "Inteligência Artificial: Conceitos e Práticas", horas: 20, categoria: "livre", alternativa: "Inclui: IA Descomplicada (4h)" },
          { id: "iacg-9", nome: "Inteligência Artificial com Adobe Express", horas: 36, categoria: "livre" },
          { id: "iacg-12", nome: "Técnicas de Machine Learning", horas: 60, categoria: "livre" },
          { id: "iacg-13", nome: "Blockchain e Transformação Digital", horas: 24, categoria: "livre" }
        ]
      }
    ]
  },

  {
    id: "jogos",
    aba: "Jogos Digitais",
    titulo: "Jogos Digitais, Engines & Gamificação",
    descricao: "Games 2D/3D, Godot, Unreal Engine, Blender 3D, Realidade Virtual/Aumentada e Gamificação.",
    grupos: [
      {
        nome: "Programação de Games, Engines & RA/RV",
        cursos: [
          { id: "jog-2", nome: "No-Code Games", horas: 40, categoria: "livre", alternativa: "Inclui: Criação e Publicação de Games (36h)" },
          { id: "jog-3", nome: "Games 2D – Criando seu Primeiro Jogo", horas: 40, categoria: "livre", alternativa: "Inclui: Games 2D - Dispositivos Móveis (40h)" },
          { id: "jog-4", nome: "Level Design - Criando Desafios", horas: 40, categoria: "livre" },
          { id: "jog-5", nome: "Criação de Games com Godot", horas: 48, categoria: "livre", alternativa: "Inclui: ProBuilder (32h)" },
          { id: "jog-6", nome: "Jogos com Unreal Engine", horas: 48, categoria: "livre", alternativa: "Inclui: Script Visual (48h)" },
          { id: "jog-7", nome: "Games com RA e RV: Construindo seu Primeiro Jogo", horas: 72, categoria: "livre" },
          { id: "jog-8", nome: "Produção para Webgame 2D", horas: 96, categoria: "livre" },
          { id: "jog-9", nome: "Desenvolvedor de Games", horas: 529, categoria: "formacao" },
          { id: "jog-10", nome: "Técnico em Programação de Jogos Digitais", horas: 1000, categoria: "tecnico" }
        ]
      },
      {
        nome: "Arte 3D & Gamificação",
        cursos: [
          { id: "jog-11", nome: "Gamificação na Educação", horas: 24, categoria: "livre" },
          { id: "jog-12", nome: "Blender 3D - Básico: Modelagem, Iluminação e Render", horas: 36, categoria: "livre" },
          { id: "jog-13", nome: "Assistente de Design Digital para Games", horas: 260, categoria: "formacao" }
        ]
      }
    ]
  },

  {
    id: "ciberseguranca",
    aba: "Cibersegurança",
    titulo: "Cibersegurança & Defesa Digital",
    descricao: "Segurança em redes sem fio, hardening de servidores Windows/Linux, Cisco CyberOps, Criptografia e SOC.",
    grupos: [
      {
        nome: "Defesa de Redes, Servidores & Criptografia",
        cursos: [
          { id: "cib-1", nome: "Cibersegurança - Mantenha suas Informações Seguras no Mundo Digital", horas: 36, categoria: "livre" },
          { id: "cib-2", nome: "Segurança em Redes sem Fio", horas: 24, categoria: "livre" },
          { id: "cib-3", nome: "Cibersegurança em Servidores Windows", horas: 40, categoria: "livre" },
          { id: "cib-4", nome: "Cibersegurança em Servidores Linux", horas: 40, categoria: "livre" },
          { id: "cib-5", nome: "Cisco CyberOps Associate", horas: 70, categoria: "certificacao" },
          { id: "cib-6", nome: "Segurança da Informação com Proteção de Computadores e Redes Físicas", horas: 72, categoria: "livre" },
          { id: "cib-8", nome: "Segurança da Informação em Criptografia de Dados e Certificados Digitais", horas: 44, categoria: "livre" },
          { id: "cib-9", nome: "Técnico em Segurança Cibernética", horas: 1000, categoria: "tecnico" }
        ]
      },
      {
        nome: "Formação de Analistas & IA na Segurança",
        cursos: [
          { id: "cib-10", nome: "Fundamentos de Segurança Cibernética", horas: 30, categoria: "livre" },
          { id: "cib-11", nome: "Analista de Segurança da Informação", horas: 96, categoria: "formacao" },
          { id: "cib-12", nome: "Analista de Segurança e Defesa Digital", horas: 96, categoria: "formacao" },
          { id: "cib-13", nome: "Assistente de Segurança Cibernética de Computadores", horas: 368, categoria: "formacao" },
          { id: "cib-14", nome: "Inteligência Artificial: Abordagens Inovadoras em Segurança Cibernética", horas: 24, categoria: "livre" }
        ]
      }
    ]
  },

  {
    id: "iot",
    aba: "IOT e Automação",
    titulo: "IoT, Robótica & Automação Inteligente",
    descricao: "Automação residencial, cidades inteligentes, Arduino, Raspberry Pi, robótica e Técnico em IoT.",
    grupos: [
      {
        nome: "Ambientes Conectados & Cidades Inteligentes",
        cursos: [
          { id: "iot-2", nome: "Ambientes Inteligentes: IoT em Interiores", horas: 24, categoria: "livre" },
          { id: "iot-3", nome: "Automação Residencial com Assistente Virtual", horas: 36, categoria: "livre" },
          { id: "iot-4", nome: "IoT para Casas, Prédios e Cidades Inteligentes", horas: 40, categoria: "livre" },
          { id: "iot-6", nome: "Segurança da Informação em Casas e Cidades Inteligentes", horas: 36, categoria: "livre" },
          { id: "iot-7", nome: "Cidades Inteligentes", horas: 40, categoria: "livre" }
        ]
      },
      {
        nome: "Arduino, Raspberry Pi & Robótica",
        cursos: [
          { id: "iot-8", nome: "Programação com Arduino", horas: 40, categoria: "livre" },
          { id: "iot-9", nome: "Arduino Avançado", horas: 40, categoria: "livre" },
          { id: "iot-10", nome: "Introdução ao Raspberry Pi", horas: 40, categoria: "livre" },
          { id: "iot-11", nome: "Robótica e Automação com Raspberry Pi", horas: 60, categoria: "livre" },
          { id: "iot-13", nome: "Técnico em Internet das Coisas", horas: 1000, categoria: "tecnico" }
        ]
      }
    ]
  }
];
