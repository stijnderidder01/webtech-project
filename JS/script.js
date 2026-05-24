var map = L.map('map').setView([51.22999696551941, 4.416246630972152], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

L.marker([51.22999696551941, 4.416246630972152]).addTo(map)
