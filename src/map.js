import leaflet from "leaflet";

// Fora da escala verde-amarelo-vermelho, para não confundir com os palpites.
const CORES_REGIOES = [
  "#c2185b",
  "#1a237e",
  "#00796b",
  "#7b1fa2",
  "#8d4e2a",
  "#3f51b5",
  "#455a64",
  "#ec407a",
  "#0097a7",
];

export function addSilhueta(map, bairro) {
  const silhueta = leaflet.geoJSON(bairro, {
    style: function () {
      return {
        color: "#ffffff",
        fillColor: "#101820",
        fillOpacity: 1,
        weight: 2,
        className: "silhueta",
      };
    },
  });

  enquadrar(map, silhueta.getBounds(), false);
  return silhueta.addTo(map);
}

export function createGameMap() {
  const map = leaflet.map("mapid", {
    minZoom: 9,
    maxZoom: 14,
    zoomSnap: 0.25,
    zoomControl: false,
  });

  leaflet.control
    .zoom({ zoomInTitle: "Aproximar", zoomOutTitle: "Afastar" })
    .addTo(map);
  return map;
}

export function enquadrar(map, limites, animar) {
  // O espaço maior em cima evita que os botões do mapa cubram os bairros.
  map.fitBounds(limites, {
    paddingTopLeft: [28, 66],
    paddingBottomRight: [28, 28],
    animate: animar,
  });
}

export function addFeatureLayer(map, feature, options) {
  const layer = leaflet.geoJSON(feature, {
    style: options.style,
    onEachFeature: function (currentFeature, layerInstance) {
      if (options.popupFactory) {
        layerInstance.bindPopup(options.popupFactory(currentFeature.properties.nome));
      }

      if (options.onEachFeature) {
        options.onEachFeature(currentFeature, layerInstance);
      }

      layerInstance.on("click", function () {
        layerInstance.openPopup();
      });
    },
  });

  layer.addTo(map);
  return layer;
}

export function addRegioesControl(map, regioesData) {
  const BotaoRegioes = leaflet.Control.extend({
    options: {
      position: "topright",
    },

    onAdd: function (leafletMap) {
      const container = leaflet.DomUtil.create(
        "div",
        "leaflet-bar leaflet-control"
      );
      container.innerHTML =
        '<button id="botaoRegioes" class="botao-regioes" type="button" aria-pressed="false">Mostrar Regiões</button>';

      const botao = container.firstElementChild;
      leaflet.DomEvent.disableClickPropagation(container);

      let modoFacilAtivo = false;
      let contornos = [];

      container.onclick = function () {
        if (!modoFacilAtivo) {
          regioesData.features.forEach(function (regiao, indice) {
            const contorno = leaflet.geoJSON(regiao, {
              style: function () {
                return {
                  color: "#ffffff",
                  weight: 2,
                  fillColor: CORES_REGIOES[indice % CORES_REGIOES.length],
                  fillOpacity: 0.65,
                };
              },
              onEachFeature: function (feature, layer) {
                layer.bindPopup(feature.properties.subprefeitura);
              },
            });
            contorno.addTo(leafletMap).bringToBack();
            contornos.push(contorno);
          });

          botao.textContent = "Ocultar Regiões";
          modoFacilAtivo = true;
        } else {
          contornos.forEach((contorno) => leafletMap.removeLayer(contorno));
          contornos = [];

          botao.textContent = "Mostrar Regiões";
          modoFacilAtivo = false;
        }

        botao.setAttribute("aria-pressed", String(modoFacilAtivo));
      };

      return container;
    },
  });

  map.addControl(new BotaoRegioes());
}

export function configureMapBounds(map, bairrosData) {
  const cidade = leaflet.geoJSON(bairrosData).getBounds();
  map.setMaxBounds(cidade.pad(0.6));
}
