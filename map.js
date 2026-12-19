// map.js

// Initialise Leaflet map
window.map = L.map('map').setView(
    [54.21870788672446, -4.548117223418051],
    11
);

// CARTO Positron vector basemap without labels
L.maplibreGL({
    style: 'https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json?key=cb1_5ska_1_832a0ca622882fe29552abe1'
}).addTo(window.map);
