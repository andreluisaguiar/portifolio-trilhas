/* =========================================================
   Portfólio · André Luis Aguiar
   JavaScript puro, sem bibliotecas
   ========================================================= */

// ---- Configuração ----
const PERFIL = {
  nome: "André Luis Aguiar",
  cargo: "Desenvolvedor Front-end",
  local: "Maranhão, Brasil",
  formacao: "Engenharia da Computação · UFMA",
  github: "https://github.com/andreluisaguiar",
  linkedin: "https://linkedin.com/in/andre-luis-aguiar",
  certificados: "https://drive.google.com/drive/folders/13tShftOx2EEwd-vv2JxXxvRaNdinOLQY?usp=sharing",
  // Coloque aqui o e-mail que deve receber as mensagens do formulário.
  // Enquanto estiver vazio, o formulário direciona a pessoa para o LinkedIn.
  email: "",
};

const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

document.documentElement.classList.remove("no-js");

/* ---------------------------------------------------------
   1. Fundo de estrelas
   --------------------------------------------------------- */
function iniciarEstrelas() {
  const canvas = $("#stars");
  const ctx = canvas.getContext("2d");
  const cores = ["#ffffff", "#ffffff", "#ffffff", "#7fe3d6", "#e4a3ff", "#f5f0a8"];
  let estrelas = [];
  let largura, altura, dpr;
  const mouse = { x: 0, y: 0 };

  function redimensionar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const total = Math.round((largura * altura) / 9000);
    estrelas = Array.from({ length: total }, () => ({
      x: Math.random() * largura,
      y: Math.random() * altura,
      r: Math.random() * 1.3 + 0.2,
      z: Math.random() * 0.8 + 0.2, // profundidade para o parallax
      fase: Math.random() * Math.PI * 2,
      cor: cores[Math.floor(Math.random() * cores.length)],
    }));
  }

  function desenhar(t) {
    ctx.clearRect(0, 0, largura, altura);
    const desloc = window.scrollY * 0.05;
    for (const e of estrelas) {
      const brilho = 0.35 + 0.65 * Math.abs(Math.sin(t / 1400 + e.fase));
      let y = (e.y - desloc * e.z) % altura;
      if (y < 0) y += altura;
      const x = e.x + mouse.x * e.z * 12;
      ctx.globalAlpha = brilho * e.z;
      ctx.fillStyle = e.cor;
      ctx.fillRect(x, y + mouse.y * e.z * 12, e.r, e.r);
    }
    ctx.globalAlpha = 1;
    if (!reduzirMovimento) requestAnimationFrame(desenhar);
  }

  window.addEventListener("mousemove", (ev) => {
    mouse.x = ev.clientX / window.innerWidth - 0.5;
    mouse.y = ev.clientY / window.innerHeight - 0.5;
  });
  window.addEventListener("resize", redimensionar);
  redimensionar();
  requestAnimationFrame(desenhar);
}

/* ---------------------------------------------------------
   2. Órbitas e símbolos de código no hero
   --------------------------------------------------------- */
function iniciarOrbitas() {
  const canvas = $("#orbit");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const simbolos = ["if", "{ }", "=>", "</>", "fn", "&&", "( )", "[ ]", "++", "*", "#", "?:"];
  const avatar = $(".avatar");
  let w, h, dpr, particulas;
  let centro = { cx: 0, cy: 0 };

  function redimensionar() {
    const caixa = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = caixa.width;
    h = caixa.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // o centro das órbitas acompanha a posição da foto
    const a = avatar.getBoundingClientRect();
    centro = { cx: a.left - caixa.left + a.width / 2, cy: a.top - caixa.top + a.height / 2 };

    particulas = simbolos.map((s, i) => ({
      s,
      x: Math.random() * w,
      y: h * 0.35 + Math.random() * h * 0.6,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      tam: 14 + Math.random() * 18,
      alfa: 0.25 + Math.random() * 0.55,
      fase: i,
    }));
  }

  function elipse(cx, cy, rx, ry, rot, progresso) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(220, 222, 232, 0.55)";
    ctx.lineWidth = 3;
    ctx.shadowColor = "rgba(255,255,255,0.6)";
    ctx.shadowBlur = 10;
    ctx.stroke();

    // ponto que percorre a órbita
    const a = progresso * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * rx, Math.sin(a) * ry, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.shadowBlur = 18;
    ctx.fill();
    ctx.restore();
  }

  function desenhar(t) {
    ctx.clearRect(0, 0, w, h);
    const { cx, cy } = centro;
    const base = Math.min(w, h);

    elipse(cx, cy, base * 0.42, base * 0.22, -0.45 + Math.sin(t / 5000) * 0.05, (t / 9000) % 1);
    elipse(cx, cy, base * 0.34, base * 0.18, 0.9 + Math.cos(t / 6000) * 0.05, (t / 7000 + 0.5) % 1);

    // linha horizontal
    ctx.save();
    ctx.strokeStyle = "rgba(220, 222, 232, 0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.08, cy);
    ctx.lineTo(w * 0.97, cy);
    ctx.stroke();
    ctx.restore();

    // símbolos flutuando
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const p of particulas) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 20 || p.x > w - 20) p.vx *= -1;
      if (p.y < h * 0.3 || p.y > h - 20) p.vy *= -1;
      ctx.globalAlpha = p.alfa * (0.6 + 0.4 * Math.sin(t / 900 + p.fase));
      ctx.font = `700 ${p.tam}px "JetBrains Mono", monospace`;
      ctx.fillStyle = "#e8e8ee";
      ctx.shadowColor = "rgba(255,255,255,0.7)";
      ctx.shadowBlur = 8;
      ctx.fillText(p.s, p.x, p.y);
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    if (!reduzirMovimento) requestAnimationFrame(desenhar);
  }

  window.addEventListener("resize", redimensionar);
  redimensionar();
  requestAnimationFrame(desenhar);
}

/* ---------------------------------------------------------
   3. Terminal do hero (efeito de digitação)
   --------------------------------------------------------- */
function iniciarTerminalHero() {
  const alvo = $("#hero-terminal");
  if (!alvo) return;

  const roteiro = [
    { cmd: "whoami" },
    { out: [PERFIL.nome, PERFIL.cargo, PERFIL.formacao, PERFIL.local] },
    { cmd: "cat contato.md" },
    {
      out: [
        `github: <a href="${PERFIL.github}" target="_blank" rel="noopener noreferrer">github.com/andreluisaguiar</a>`,
        `linkedin: <a href="${PERFIL.linkedin}" target="_blank" rel="noopener noreferrer">in/andre-luis-aguiar</a>`,
      ],
    },
    { cmd: "ls trilhas/" },
    { out: ["desafio-01-logica-js/  desafio-02-formulario/  desafio-final-portfolio/"], cls: "t-sys" },
    { cmd: "echo $STATUS" },
    { out: ["✔ disponível para estágio e primeira oportunidade"], cls: "t-ok" },
  ];

  const cursor = '<span class="cursor"></span>';
  let html = "";

  if (reduzirMovimento) {
    for (const passo of roteiro) {
      if (passo.cmd) html += `<span class="t-prompt">$ ${passo.cmd}</span>\n`;
      else html += passo.out.map((l) => `<span class="${passo.cls || ""}">${l}</span>`).join("\n") + "\n\n";
    }
    alvo.innerHTML = html + "$ " + cursor;
    return;
  }

  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

  (async () => {
    alvo.innerHTML = cursor;
    await esperar(350);
    for (const passo of roteiro) {
      if (passo.cmd) {
        html += '<span class="t-prompt">$ ';
        for (const letra of passo.cmd) {
          html += letra;
          alvo.innerHTML = html + "</span>" + cursor;
          await esperar(55 + Math.random() * 60);
        }
        html += "</span>\n";
        await esperar(260);
      } else {
        for (const linha of passo.out) {
          html += `<span class="${passo.cls || ""}">${linha}</span>\n`;
          alvo.innerHTML = html + cursor;
          await esperar(90);
        }
        html += "\n";
        await esperar(450);
      }
    }
    alvo.innerHTML = html + "$ " + cursor;
  })();
}

/* ---------------------------------------------------------
   4. Terminal interativo de contato
   --------------------------------------------------------- */
function criarTerminal(el, comandos, boasVindas) {
  const corpo = $(".terminal-body", el);
  const input = $("input", el);
  const historico = [];
  let posicao = 0;

  const escrever = (texto, cls = "") => {
    const linha = document.createElement("span");
    linha.className = `line ${cls}`;
    linha.innerHTML = texto;
    corpo.appendChild(linha);
    corpo.scrollTop = corpo.scrollHeight;
  };

  const limpar = () => { corpo.innerHTML = ""; };

  boasVindas.forEach((l) => escrever(`&gt; ${l}`, "t-sys"));

  input.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowUp" && historico.length) {
      posicao = Math.max(0, posicao - 1);
      input.value = historico[posicao];
      ev.preventDefault();
      return;
    }
    if (ev.key === "ArrowDown" && historico.length) {
      posicao = Math.min(historico.length, posicao + 1);
      input.value = historico[posicao] || "";
      return;
    }
    if (ev.key !== "Enter") return;

    const bruto = input.value.trim();
    input.value = "";
    if (!bruto) return;
    historico.push(bruto);
    posicao = historico.length;

    escrever(`$ ${escapar(bruto)}`, "t-prompt");
    const nome = bruto.toLowerCase().split(/\s+/)[0];
    const acao = comandos[nome];

    if (nome === "clear" || nome === "limpar") return limpar();
    if (!acao) return escrever(`comando não encontrado: ${escapar(nome)}. Digite 'ajuda'.`, "t-err");

    const resposta = acao.run();
    [].concat(resposta || []).forEach((l) => escrever(l, acao.cls || ""));
  });

  // clicar em qualquer parte do terminal foca o campo
  el.addEventListener("click", (ev) => {
    if (ev.target.tagName !== "A") input.focus({ preventScroll: true });
  });
}

function escapar(texto) {
  return texto.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function abrir(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function link(url, texto = url) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${texto}</a>`;
}

function listarAjuda(cmds) {
  return Object.entries(cmds)
    .filter(([, c]) => c.desc)
    .map(([nome, c]) => `<span class="t-prompt">${nome.padEnd(12)}</span><span class="t-dim">${c.desc}</span>`)
    .concat(['<span class="t-prompt">limpar      </span><span class="t-dim">limpa o terminal</span>']);
}

function iniciarTerminais() {
  // Terminal de contato
  $$('[data-terminal="contact"]').forEach((el) => {
    const cmds = {
      ajuda: { desc: "lista os comandos", run: () => listarAjuda(cmds) },
      whoami: { desc: "quem sou eu", run: () => [PERFIL.nome, PERFIL.cargo, PERFIL.formacao, PERFIL.local] },
      github: {
        desc: "abre meu GitHub",
        run: () => { abrir(PERFIL.github); return `abrindo ${link(PERFIL.github)} ...`; },
        cls: "t-ok",
      },
      linkedin: {
        desc: "abre meu LinkedIn",
        run: () => { abrir(PERFIL.linkedin); return `abrindo ${link(PERFIL.linkedin)} ...`; },
        cls: "t-ok",
      },
      certificados: {
        desc: "abre a pasta de certificados",
        run: () => { abrir(PERFIL.certificados); return "abrindo certificados no Google Drive ..."; },
        cls: "t-ok",
      },
      projetos: {
        desc: "rola até os projetos",
        run: () => { $("#projetos").scrollIntoView(); return "indo para ./projetos ..."; },
        cls: "t-sys",
      },
    };
    if (PERFIL.email) {
      cmds.email = {
        desc: "mostra meu e-mail",
        run: () => link(`mailto:${PERFIL.email}`, PERFIL.email),
      };
    }
    cmds.help = { run: cmds.ajuda.run };
    criarTerminal(el, cmds, ["Bem-vindo ao terminal de contato", "Digite 'ajuda' para ver os comandos disponíveis"]);
  });
}

/* ---------------------------------------------------------
   5. Navegação: menu mobile, link ativo, progresso, topo
   --------------------------------------------------------- */
function iniciarNavegacao() {
  const botao = $(".menu-toggle");
  const menu = $("#menu");

  botao.addEventListener("click", () => {
    const aberto = botao.getAttribute("aria-expanded") === "true";
    botao.setAttribute("aria-expanded", String(!aberto));
    botao.setAttribute("aria-label", aberto ? "Abrir menu" : "Fechar menu");
    menu.classList.toggle("open", !aberto);
  });
  $$("a", menu).forEach((a) =>
    a.addEventListener("click", () => {
      botao.setAttribute("aria-expanded", "false");
      menu.classList.remove("open");
    })
  );

  // destaca no menu a seção visível (mesma ideia do script antigo)
  const links = $$("[data-section]");
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.dataset.section === e.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main section[id]").forEach((s) => observador.observe(s));

  const barra = $(".scroll-progress");
  const topo = $(".to-top");
  const aoRolar = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    topo.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();
}

/* ---------------------------------------------------------
   6. Animações de entrada e contadores
   --------------------------------------------------------- */
function iniciarRevelacao() {
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        obs.unobserve(e.target);
        // depois da entrada, remove o atraso para não afetar o hover
        setTimeout(() => (e.target.style.transitionDelay = ""), 1000);
      });
    },
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    obs.observe(el);
  });

  const contador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const fim = Number(el.dataset.count);
      el.textContent = "0";
      const inicio = performance.now();
      const duracao = reduzirMovimento ? 0 : 1200;
      const passo = (agora) => {
        const p = duracao ? Math.min(1, (agora - inicio) / duracao) : 1;
        el.textContent = Math.round(fim * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
      contador.unobserve(el);
    });
  });
  $$("[data-count]").forEach((el) => contador.observe(el));
}

/* ---------------------------------------------------------
   7. Projetos: inclinação 3D dos cards
   --------------------------------------------------------- */
function iniciarProjetos() {
  if (reduzirMovimento || window.matchMedia("(hover: none)").matches) return;

  $$(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ---------------------------------------------------------
   8. Formulário de contato com validação
   --------------------------------------------------------- */
function iniciarFormulario() {
  const form = $("#contact-form");
  const status = $(".form-status", form);

  const regras = {
    nome: (v) => (v.trim().length >= 3 ? "" : "Insira seu nome (mínimo de 3 letras)"),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Insira um e-mail válido"),
    mensagem: (v) => (v.trim().length >= 10 ? "" : "Escreva uma mensagem com pelo menos 10 caracteres"),
  };

  const validarCampo = (campo) => {
    const erro = regras[campo.name](campo.value);
    const caixa = campo.closest(".field");
    caixa.classList.toggle("has-error", Boolean(erro));
    $(".error", caixa).textContent = erro;
    campo.setAttribute("aria-invalid", String(Boolean(erro)));
    return !erro;
  };

  $$("input, textarea", form).forEach((campo) => {
    campo.addEventListener("blur", () => validarCampo(campo));
    campo.addEventListener("input", () => {
      if (campo.closest(".field").classList.contains("has-error")) validarCampo(campo);
    });
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const campos = $$("input, textarea", form);
    const validos = campos.map(validarCampo).every(Boolean);
    if (!validos) {
      status.style.color = "var(--err)";
      status.textContent = "✘ Corrija os campos destacados.";
      campos.find((c) => c.getAttribute("aria-invalid") === "true").focus();
      return;
    }

    const { nome, email, mensagem } = Object.fromEntries(new FormData(form));
    status.style.color = "var(--ok)";

    if (PERFIL.email) {
      const assunto = encodeURIComponent(`Contato pelo portfólio: ${nome}`);
      const corpo = encodeURIComponent(`${mensagem}\n\n${nome}\n${email}`);
      window.location.href = `mailto:${PERFIL.email}?subject=${assunto}&body=${corpo}`;
      status.textContent = "✔ Abrindo seu aplicativo de e-mail...";
    } else {
      navigator.clipboard?.writeText(`${mensagem}\n\n${nome} · ${email}`).catch(() => {});
      status.textContent = "✔ Mensagem copiada! Abrindo o LinkedIn para você colar e enviar.";
      setTimeout(() => abrir(PERFIL.linkedin), 900);
    }
    form.reset();
  });
}

/* ---------------------------------------------------------
   Inicialização
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#ano").textContent = new Date().getFullYear();
  iniciarEstrelas();
  iniciarOrbitas();
  iniciarTerminalHero();
  iniciarTerminais();
  iniciarNavegacao();
  iniciarRevelacao();
  iniciarProjetos();
  iniciarFormulario();
});
