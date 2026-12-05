function initServiceFilter() {
  const filtro = document.querySelector("[data-filtro]");
  if (!filtro) return;

  const botoes = filtro.querySelectorAll(".filter-btn");
  const secoes = document.querySelectorAll(".service-category");
  const status = filtro.querySelector("[data-filtro-status]");

  const aplicar = (categoria) => {
    let visiveis = 0;
    secoes.forEach((secao) => {
      const mostrar = categoria === "todas" || secao.dataset.categoria === categoria;
      secao.hidden = !mostrar;
      if (mostrar) visiveis += 1;
    });

    botoes.forEach((botao) => {
      botao.setAttribute("aria-pressed", String(botao.dataset.categoria === categoria));
    });

    status.textContent =
      categoria === "todas"
        ? "Mostrando todas as categorias de serviço."
        : `Mostrando ${visiveis} categoria: ${filtro.querySelector(`[data-categoria="${categoria}"]`).textContent}.`;
  };

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => aplicar(botao.dataset.categoria));
  });

  const inicial = location.hash.slice(1);
  if ([...secoes].some((secao) => secao.id === inicial)) {
    aplicar(inicial);
  }
}

initServiceFilter();
