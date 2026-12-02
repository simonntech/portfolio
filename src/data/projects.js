import lotoGenImg from "../../src/assets/lotoGen.jpg";
import taxasVisaImg from "../../src/assets/taxasVisa.png";
import blogImg from "../../src/assets/blog.jpg";
import docsVisaImg from "../../src/assets/docsVisa.png";
import rpgSystemImg from "../../src/assets/rpg-system.jpg";
import tejotinhaImg from "../../src/assets/tejotinha.jpg";
import treinoMonstroImg from "../../src/assets/treinoMonstro.jpg";

const projects = [
  {
    name: "Treino Monstro",
    description: "Aplicativo web para criação de treinos personalizados, com interface amigável e intuitiva. Permite aos usuários criar treinos com diferentes exercícios, definir séries e repetições, além de acompanhar o progresso ao longo do tempo.",
    imgPath: treinoMonstroImg,
    link: "https://simonntech.github.io/treinoMonstro/",
    github: "https://github.com/simonntech/treinoMonstro",
    tech: "Antigravity e Microsoft Copilot - Tailwind CSS, HTML, JavaScript",
  },
  {
    name: "Tejotinha - TJSP-2026/2027",
    description:
      "Projeto de um site para o concurso TJSP 2026/2027, com informações sobre o concurso, dicas de estudo, notícias e materiais de apoio para os candidatos. O site foi desenvolvido com foco em acessibilidade e responsividade, garantindo uma boa experiência de navegação em diferentes dispositivos.",
    imgPath: tejotinhaImg,
    link: "https://simonntech.github.io/tejotinha/",
    github: "https://github.com/simonntech/tejotinha",
    tech: "Antigravity - Tailwind CSS, HTML, JavaScript",
  },
  {
    name: "RPG - System",
    description: "Projeto de um criador de fichas de RPG simples, com interface web para facilitar a criação e organização de personagens para jogos de RPG. O sistema permite aos usuários criar fichas personalizadas, salvar os personagem em uma galeria, editar e excluir os personagens criados, assim como exportar a ficha em formato PDF para impressão ou compartilhamento.",
    imgPath: rpgSystemImg,
    link: "https://simonntech.github.io/rpg-system/",
    github: "https://github.com/simonntech/rpg-system",
    tech: "Vite, React, Typescript, Tailwind CSS"
  },
  {
    name: "Blog de Tecnologia",
    description:
      "Blog de tecnologia com notícias sobre tecnologias atuais, inteligência artificial, relatos de projetos e estudos. Construído e gerenciado com Wordpress.",
    imgPath: blogImg,
    link: "https://simonntechnews.rf.gd/",
    github: "#",
    tech: "Wordpress",
  },
  {
    name: "Loto Gen - Gerador de Números para Loterias",
    description:
      "Aplicação web para gerar números aleatórios para loterias, com opções de personalização para diferentes tipos de jogos, como Mega-Sena, Quina e Lotofácil. ",
    imgPath: lotoGenImg,
    link: "https://simonntech.github.io/lotoGen/",
    github: "https://github.com/simonntech/lotoGen/",
    tech: "HTML, CSS, JavaScript",
  },
  {
    name: "Taxas VISA - Andradina/SP",
    description:
      "Sistema de consulta de valores de taxas para Licenças Sanitárias do Setor de Vigilância Sanitária de Andradina/SP, com interface web para fácil acesso e atualização dos dados, além de uma função para copiar o texto já formatado para gerar a taxa no sistema de emissão de taxas da prefeitura.",
    imgPath: taxasVisaImg,
    link: "https://simonntech.github.io/taxasVisa/",
    github: "https://github.com/simonntech/taxasVisa",
    tech: "HTML, CSS, JavaScript e Bootstrap",
  },
  {
    name: "Docs VISA - Andradina/SP",
    description: "Sistema de consulta de documentos necessários para Licenças Sanitárias do Setor de Vigilância Sanitária de Andradina/SP, com interface web para fácil acesso.",
    imgPath: docsVisaImg,
    link: "https://simonntech.github.io/docsVisa/",
    github: "https://github.com/simonntech/docsVisa",
    tech: "Vite, React, Tailwind CSS",
  }
];

export default projects;
