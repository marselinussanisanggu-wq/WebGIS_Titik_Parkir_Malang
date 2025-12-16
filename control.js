/* control.js */

/* Inisialisasi peta dan filter */
(function () {
  if (!document.getElementById('map')) return;

  // ---------- CONFIG ----------
  var MAP_CENTER = [-8.168586, 112.640948]; // Lokasi pusat peta
  var MAP_ZOOM = 13;

  var WMS_BASE = "http://localhost:8080/geoserver/wms"; // URL WMS

  // Layer di GeoServer
  var LAYER_BATAS = "webgis_parkir_umum:DATA_BATAS_ADMIN_KAB_MALANG";
  var LAYER_JALAN = "webgis_parkir_umum:DATA_JALAN_KAB_MALANG";
  var LAYER_PARKIR = "webgis_parkir_umum:DATA_TITIK_PARKIR_UMUM";

  // Nilai-nilai unik untuk filter
  var UNIQUE_JENIS = ["", "Khusus Kendaraan Tertentu", "Umum", "Kendaraan VIP"];
  var UNIQUE_JAM = ["", "00:00-24:00", "06:00-18:00", "09:00-20:00"];
  var UNIQUE_AREA = ["", "Kampus", "Komersial", "Permukiman", "Wisata"];

  // ---------- MAP INIT ----------
  var map = L.map('map').setView(MAP_CENTER, MAP_ZOOM);

  var osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  });

  osm.addTo(map);

  // ---------- WMS LAYERS ----------
  var layerBatas = L.tileLayer.wms(WMS_BASE, {
    layers: LAYER_BATAS,
    format: "image/png",
    transparent: true,
    attribution: "Batas Admin"
  }).addTo(map);

  var layerJalan = L.tileLayer.wms(WMS_BASE, {
    layers: LAYER_JALAN,
    format: "image/png",
    transparent: true,
    attribution: "Jalan"
  }).addTo(map);

  var layerParkir = L.tileLayer.wms(WMS_BASE, {
    layers: LAYER_PARKIR,
    format: "image/png",
    transparent: true,
    attribution: "Titik Parkir"
  }).addTo(map);

  // ---------- UI: populate dropdowns ----------
  function fillSelect(id, values) {
    var sel = document.getElementById(id);
    if (!sel) return;
    // kosongkan
    sel.innerHTML = "";
    // default option
    var opt0 = document.createElement('option');
    opt0.value = "";
    opt0.textContent = "Semua";
    sel.appendChild(opt0);
    values.forEach(function(v) {
      if (v === "" || v === null || v === undefined) return;
      var o = document.createElement('option');
      o.value = v;
      o.textContent = v;
      sel.appendChild(o);
    });
  }

  fillSelect('jenisSelect', UNIQUE_JENIS);
  fillSelect('jamSelect', UNIQUE_JAM);
  fillSelect('areaSelect', UNIQUE_AREA);

  // helper: escape single quote for CQL
  function escapeCqlValue(v) {
    if (typeof v !== 'string') return v;
    return v.replace(/'/g, "\\'");
  }

  // bangun cql filter berdasarkan pilihan
  function buildCql() {
    var j = document.getElementById('jenisSelect').value;
    var jam = document.getElementById('jamSelect').value;
    var area = document.getElementById('areaSelect').value;

    var parts = [];
    if (j && j.trim().length) parts.push("jenis_park='" + escapeCqlValue(j) + "'");
    if (jam && jam.trim().length) parts.push("jam_operas='" + escapeCqlValue(jam) + "'");
    if (area && area.trim().length) parts.push("area_park='" + escapeCqlValue(area) + "'");

    return parts.join(" AND ");
  }

  // apply filter: destroy & recreate layer parkir dengan CQL_FILTER
  function applyFilter() {
    var cql = buildCql();
    // remove existing
    if (layerParkir) {
      try { map.removeLayer(layerParkir); } catch (e) {}
    }
    // create new
    layerParkir = L.tileLayer.wms(WMS_BASE, {
      layers: LAYER_PARKIR,
      format: "image/png",
      transparent: true,
      attribution: "Titik Parkir",
      CQL_FILTER: cql
    });
    layerParkir.addTo(map);

    // update current CQL text
    var el = document.getElementById('currentCql');
    el.textContent = cql ? ("CQL_FILTER: " + cql) : "Menampilkan semua fitur (tanpa filter)";
  }

  function resetFilter() {
    // reset selects
    document.getElementById('jenisSelect').value = "";
    document.getElementById('jamSelect').value = "";
    document.getElementById('areaSelect').value = "";
    // remove cql
    if (layerParkir) {
      try { map.removeLayer(layerParkir); } catch (e) {}
    }
    layerParkir = L.tileLayer.wms(WMS_BASE, {
      layers: LAYER_PARKIR,
      format: "image/png",
      transparent: true,
      attribution: "Titik Parkir"
    });
    layerParkir.addTo(map);
    document.getElementById('currentCql').textContent = "Menampilkan semua fitur (tanpa filter)";
  }

  // attach buttons
  document.getElementById('applyBtn').addEventListener('click', function (e) {
    applyFilter();
  });
  document.getElementById('resetBtn').addEventListener('click', function (e) {
    resetFilter();
  });

})();
(function () {
  if (!document.getElementById('map')) return;

  var MAP_CENTER = [-8.168586, 112.640948]; // Set initial center of the map
  var MAP_ZOOM = 13;

  var map = L.map('map').setView(MAP_CENTER, MAP_ZOOM);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
})();
