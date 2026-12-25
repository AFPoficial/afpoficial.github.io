// Este es el único archivo que se cambia en cada estreno.
// Añade el lanzamiento nuevo a la lista: sale arriba el más reciente que ya se haya estrenado.
// Un enlace vacío ("") no muestra botón.
const LANZAMIENTOS = [
  {
    titulo: "Corghi",
    artistas: "Jhota y AFP",
    estreno: "2026-12-25T00:00:00+01:00",
    portada: "portadas/corghi.jpg",
    color: "#a81c1c", // color de la portada, oscuro para que se lea el texto blanco
    enlaces: {
      "Spotify": "https://open.spotify.com/track/04urM1jBop9kRxntxisYjL",
      "Apple Music": "https://music.apple.com/es/album/corghi-feat-afp/6835202789?i=6835202799",
      "YouTube Music": "https://music.youtube.com/watch?v=DaSJBOFWxq4",
      "Deezer": "https://www.deezer.com/track/4415889021",
      "Videoclip": "https://www.youtube.com/watch?v=MUZedkid9PE",
    },
  },
];

const ARTISTAS = [
  { nombre: "AFP", spotify: "https://open.spotify.com/artist/216FWQ5UYDRE00a296lXd1" },
  { nombre: "Grinders", spotify: "https://open.spotify.com/artist/5xdPh94c3VNRRuxZkkO97b" },
  { nombre: "Jhota", spotify: "https://open.spotify.com/artist/5BisFUPvY0e46oxgmlJQn4" },
  { nombre: "CRT", spotify: "" }, // aún sin lanzamientos: sale en gris y no se puede pulsar; pega aquí su enlace cuando lo tenga
];
