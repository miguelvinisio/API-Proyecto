const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const colecciones = [
  { id: 1, nombre: "God of War", descripcion: "Colección de la saga de God of War", imagen: "https://static.wikia.nocookie.net/godofwar/images/0/0c/Gowbox.jpg" },
  { id: 2, nombre: "Resident Evil", descripcion: "Colección de Survival Horror", imagen: "https://cdn.loaded.com/496x700/media/catalog/product/r/e/resident_evil_hd_remaster_pc_cover_1_1.jpg" },
  { id: 3, nombre: "Devil May Cry", descripcion: "Colección de Hack and Slash Legendario", imagen: "https://cdn.wccftech.com/wp-content/uploads/2017/12/Devil-May-Cry-HD-Collection.jpg" },
  { id: 4, nombre: "Metal Gear", descripcion: "Colección de juegos de sigilo de Hideo Kojima", imagen: "https://album.mediaset.es/eimg/2023/10/30/metal-gear-solid-master-collection-vol-1_4cc8.jpg" },
  { id: 5, nombre: "Mortal Kombat", descripcion: "Colección de juegos de pelea", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStDr76jAiRrUbuQQwzaxVjZciK1RAvA7p2KQ&s" },
  { id: 6, nombre: "The Elder Scrolls", descripcion: "Colección de Juegos RPG", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3KcBUoiEQqTJTKv6lxCCNNtOTJ3fxxq_9tA&s" },
  { id: 7, nombre: "Assassin's Creed", descripcion: "Saga de accion y sigilo historica de Ubisoft", imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Assassin%E2%80%99s_Creed.svg/1280px-Assassin%E2%80%99s_Creed.svg.png" },
  { id: 8, nombre: "Prince of Persia", descripcion: "Saga de accion y plataformas", imagen: "https://upload.wikimedia.org/wikipedia/en/8/86/Sands_of_time_cover.jpg" },
  { id: 9, nombre: "Grand Theft Auto", descripcion: "Saga de mundo abierto criminal de Rockstar", imagen: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png" },
  { id: 10, nombre: "Red Dead", descripcion: "Saga del oeste de Rockstar", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfKoIrdXH3FtthEUzPEo6R4laMmXG0OSkIqw&s" },
  { id: 11, nombre: "Halo", descripcion: "Saga de disparos futurista de Microsoft", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ_1HK6Ee-2XJdKK3n5ybT0YeVmCZnokmAoA&s" },
  { id: 12, nombre: "Counter-Strike", descripcion: "Saga competitiva de disparos tacticos", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoS2sisJ9Bn1ut2ru-Fvg61BJYIisDQwOFdQ&s" },
  { id: 13, nombre: "Half life", descripcion: "Saga revolucionaria de Valve", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyLq5Sm0a-rPVHgRDR9YNVwPHyGgKoTDaRuw&s" },
  { id: 14, nombre: "Fallout", descripcion: "Saga RPG postapocaliptica", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLUgPeg4g6ST3JcvhADvOKvrBtWfdtWK1FbA&s" },
  { id: 15, nombre: "Need for Speed", descripcion: "Saga de carreras arcade", imagen: "https://cdn-images.motor.es/image/m/1320w/fotos-noticias/2019/07/need-for-speed-heat-adelanto-201959561-1564487833_1.jpg" },
  { id: 16, nombre: "Los Sims", descripcion: "Simulador de vida", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa94XA2GBO643z10bzo_Z0Rfn3KueuRU_TRg&s" },
  { id: 17, nombre: "Mario", descripcion: "Saga iconica de Nintendo", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMimEIoyHnbYUtgmuEBOcug0viAjinLsR8Tw&s" },
  { id: 18, nombre: "Zelda", descripcion: "Saga de aventuras epica", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0rGD-YHL3tLK7GQxPF_6qfLawaExw7BvUbA&s" },
  { id: 19, nombre: "FIFA", descripcion: "Saga futbolistica de EA", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIAYEUVuRWd0BkeVOLs_h14wneF8j36j7V9w&s" },
  { id: 20, nombre: "Call of Duty", descripcion: "Saga de disparos belicos de Activision", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqM6Tm48Ucn1wl83s5HQE7ioMoaqzalj3L2A&s" },
  { id: 21, nombre: "Dark Souls", descripcion: "Saga RPG desafiante de FromSoftware", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIFgT3oh2CZyXSJqdUNLrI1L3Uv06HlEaSxg&s" },
  { id: 22, nombre: "Persona", descripcion: "Saga JRPG de Atlus", imagen: "https://img.pccomponentes.com/pcblog/9777/los-mejores-juegos-de-la-saga-persona-1.jpg" },
  { id: 23, nombre: "Battlefield", descripcion: "Saga belica de EA", imagen: "https://upload.wikimedia.org/wikipedia/en/f/fc/Battlefield_1_cover_art.jpg" },
  { id: 24, nombre: "Dead Space", descripcion: "Saga survival horror espacial", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkpyFe8JKX4Dmnebab5ANfVY_v-XrUTL3NMw&s" },
  { id: 25, nombre: "The Witcher", descripcion: "Saga RPG basada en las novelas de Andrzej Sapkowski", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ5IpiMLHpBPhEiBzdVFS71rJcnDScCtWt8A&s" },
  { id: 26, nombre: "DOOM", descripcion: "Saga clasica de disparos de id Software", imagen: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Doom_%E2%80%93_Game%E2%80%99s_logo.svg" },
  { id: 27, nombre: "Diablo", descripcion: "Saga Action RPG de Blizzard", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqCTFFaejpR4F75ORCJklnr4ICVez04UhP7g&s" },
  { id: 28, nombre: "Baldur's Gate", descripcion: "Saga RPG basada en Dungeons & Dragons", imagen: "https://cdn1.epicgames.com/salesEvent/salesEvent/EGS_BaldursGateEnhancedEdition_Beamdog_S1_2560x1440-20831a6a763fc2056d3f9ac33f9a341e" },
  { id: 29, nombre: "Dragon Ball", descripcion: "Saga basada en el manga de Akira Toriyama", imagen: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Dragon_Ball_Z_-_Budokai_Tenkaichi_3_logo.png" },
  { id: 30, nombre: "Manhunt", descripcion: "Saga de sigilo y terror psicológico", imagen: "https://hb.imgix.net/15dfff507cdf85e2cbceb7864e072379177e0dec.jpg?auto=compress,format&fit=crop&h=353&w=616&s=486691a1906c6adb4b641f66855b7865" },
  { id: 31, nombre: "Tom Clancy", descripcion: "Acción táctica y espionaje", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQlLRbqwJdtJfjoa7yeXdbVjJg-qr-ocY6og&s" },
  { id: 32, nombre: "Far Cry", descripcion: "Disparos en mundo abierto y supervivencia", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRZpsFYo8anxGRE-BIzgC4BZzdh3JpYVwmig&s" },
  { id: 33, nombre: "Silent Hill", descripcion: "Referente del terror psicológico", imagen: "https://m.media-amazon.com/images/M/MV5BNTAxODllYjctNmM4MS00YTA1LWI3YTUtOTRhMDBlMjkxZTIxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 34, nombre: "The Last of Us", descripcion: "Drama cinematográfico post-apocalíptico", imagen: "https://easycdn.es/1/imagenes/the-last-of-us-parte-1-remake-pc-playstation-5_345862.jpg" },
  { id: 35, nombre: "Uncharted", descripcion: "Aventuras de acción y tesoros", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXpDcPOp9gAI-hIYRWg_BundYyQJT1QRuI8Q&s" },
  { id: 36, nombre: "Star Wars", descripcion: "Títulos basados en la saga galáctica", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBp55SMQVmFrzmVboRbJ9MhpdWF6VhjZbkAg&s" },
  { id: 37, nombre: "Guitar Hero", descripcion: "Saga musical de ritmo", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkWZtklN19g9_E6Vcl8UEvg5Hx2WEEkETlAA&s" },
  { id: 38, nombre: "Tekken", descripcion: "Legendaria saga de lucha en 3D de Bandai Namco", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjIb-rPXIov5SK7AECivZ6_2CzzTABbK5XSg&s" },
  { id: 39, nombre: "Street Fighter", descripcion: "El referente de la lucha 2D de Capcom", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJfaq0gzWK_ONlceyN_GHMSJdT6rAe2wBucQ&s" },
  { id: 40, nombre: "Mafia", descripcion: "Historias de crimen organizado en distintas épocas", imagen: "https://m.media-amazon.com/images/I/81ERRJieZqL.jpg" },
  { id: 41, nombre: "Dead Rising", descripcion: "Supervivencia contra hordas de zombis en centros comerciales", imagen: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/427190/header.jpg?t=1768866595" }
];

const juegos=[
  { id: 101, coleccionId: 1, nombre: "God of War", plataforma: "PS2", genero: "Accion, Aventura", anio: 2005, descripcion: "Inicio de la aventura de Kratos buscando venganza contra los dioses del Olimpo.", imagen: "https://static.wikia.nocookie.net/godofwarsagas/images/b/ba/God_of_War_portada-1-.jpg/revision/latest?cb=20110923014621&path-prefix=es" },
  { id: 102, coleccionId: 1, nombre: "God of War II", plataforma: "PS2", genero: "Accion, Aventura", anio: 2007, descripcion: "Secuela directa donde Kratos intenta cambiar su destino tras ser traicionado por Zeus.", imagen: "https://upload.wikimedia.org/wikipedia/en/thumb/2/25/God_of_War_II_cover.jpg/250px-God_of_War_II_cover.jpg" },
  { id: 103, coleccionId: 1, nombre: "God of War III", plataforma: "PS3", genero: "Accion, Aventura", anio: 2010, descripcion: "Cierre de la trilogía original; Kratos lidera el asalto final al Monte Olimpo.", imagen: "https://m.media-amazon.com/images/I/71DG2S+Y+DL._AC_UF1000,1000_QL80_.jpg" },
  { id: 105, coleccionId: 1, nombre: "God of War (2018)", plataforma: "PS4", genero: "Accion, RPG", anio: 2018, descripcion: "Reinicio de la saga en la mitología nórdica, centrado en la relación de Kratos y su hijo Atreus.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnqG-NrVGz9P-CvNCw2U5YDVi-43XD2ShIqw&s" },

  // Resident Evil (Id: 2)
  { id: 201, coleccionId: 2, nombre: "Resident Evil", plataforma: "PS1", genero: "Survival Horror", anio: 1996, descripcion: "El equipo S.T.A.R.S. investiga una mansión infestada de zombis y armas biológicas.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrTfvwhfC475mjMRRB8H8-GTvKznBdCZvXag&s" },
  { id: 202, coleccionId: 2, nombre: "Resident Evil 2", plataforma: "PS1", genero: "Survival Horror", anio: 1998, descripcion: "Secuela ambientada en Raccoon City, protagonizada por Leon S. Kennedy y Claire Redfield.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ6wF4vvlgtWEz8bonITGqf0yz5V8EflYttA&s" },
  { id: 205, coleccionId: 2, nombre: "Resident Evil 4", plataforma: "GameCube/PS2", genero: "Accion, Horror", anio: 2005, descripcion: "Leon viaja a una España rural para rescatar a la hija del presidente de una secta oscura.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRxgyf6o-_3JJox6bOFPbvzVEqAilkXsO2Qg&s" },
  { id: 209, coleccionId: 2, nombre: "Resident Evil Village", plataforma: "PS5", genero: "Horror 1ª persona", anio: 2021, descripcion: "Secuela de RE7; Ethan se enfrenta a terrores góticos en una aldea europea.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo5aZzFleAzZB3MNGP4a1yAn3qCCM2nXTiGg&s" },

  // Devil May Cry (Id: 3)
  { id: 301, coleccionId: 3, nombre: "Devil May Cry", plataforma: "PS2", genero: "Hack and Slash", anio: 2001, descripcion: "Dante, un cazador de demonios, explora un castillo para detener al emperador demoníaco.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOEM4sM7pl-Ro05SL4rSZ1Pg7UNq30wb4ocQ&s" },
  { id: 303, coleccionId: 3, nombre: "Devil May Cry 3", plataforma: "PS2", genero: "Hack and Slash", anio: 2005, descripcion: "Precuela que narra el conflicto juvenil entre Dante y su hermano gemelo Vergil.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTn93ki4idrWFgVnx5fmGVif-SzTZ3ihRiRg&s" },
  { id: 306, coleccionId: 3, nombre: "Devil May Cry 5", plataforma: "PS4/5", genero: "Hack and Slash", anio: 2019, descripcion: "Secuela directa del 4; Dante, Nero y V se unen contra una invasión demoníaca.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWgV-zAVyyKV6E4vqm9vLhdRJmBjY4o240ow&s" },

  // Metal Gear (Id: 4)
  { id: 403, coleccionId: 4, nombre: "Metal Gear Solid", plataforma: "PS1", genero: "Accion, Sigilo", anio: 1998, descripcion: "Snake debe detener a una unidad renegada en Shadow Moses que amenaza con un ataque nuclear.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDz0RQI0uiLt2FH6CCfEelvTqAD_JUold2FHC-JReqCt2TRFAzHa9jCVYDfNpmz5xBjek&usqp=CAU" },
  { id: 405, coleccionId: 4, nombre: "Metal Gear Solid 3: Snake Eater", plataforma: "PS2", genero: "Accion, Sigilo", anio: 2004, descripcion: "Precuela; narra el origen de Big Boss en las selvas de la URSS durante la Guerra Fría.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaTQom4Gg4zqSFX-yEKEyQ0JWUlp45OcneQ&s" },

  // Mortal Kombat (Id: 5)
  { id: 501, coleccionId: 5, nombre: "Mortal Kombat", plataforma: "Arcade", genero: "Pelea", anio: 1992, descripcion: "Torneo místico donde guerreros de la Tierra luchan contra el Mundo Exterior.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwyyuHTkKj4ATRQFOdRSsHubEF9JgTWKb2fvxzdOd0C2pE8YVl2UOK5td_Ni7BuN4zWgs&usqp=CAU" },
  { id: 511, coleccionId: 5, nombre: "Mortal Kombat 1 (2023)", plataforma: "PS5/PC", genero: "Pelea", anio: 2023, descripcion: "Un nuevo universo creado por Liu Kang con versiones reimaginadas de los personajes.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTx9EPFdQN78aunPP-jrNbNrhvwcmaFC1Kww&s" },

  // The Elder Scrolls (Id: 6)
  { id: 603, coleccionId: 6, nombre: "The Elder Scrolls III: Morrowind", plataforma: "PC", genero: "RPG", anio: 2002, descripcion: "El jugador encarna al Nerevarine en la extraña isla de Vvardenfell.", imagen: "https://upload.wikimedia.org/wikipedia/en/thumb/5/53/MorrowindCOVER.jpg/250px-MorrowindCOVER.jpg" },
  { id: 605, coleccionId: 6, nombre: "The Elder Scrolls V: Skyrim", plataforma: "PC/PS4/PS5", genero: "RPG", anio: 2011, descripcion: "Como Sangre de Dragón, el jugador debe detener la profecía de Alduin.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO5tQJO2-INr_Qub_LgCCV2RyxTb650ITUvQ&s" },

  // Assassin's Creed (Id: 7)
  { id: 702, coleccionId: 7, nombre: "Assassin's Creed II", plataforma: "PS3/PC", genero: "Accion", anio: 2009, descripcion: "Ezio Auditore busca venganza en la Italia del Renacimiento.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs5bZs-21Pg7p1OOFu9kEIzfbJJfGqV9932g&s" },
  { id: 709, coleccionId: 7, nombre: "Assassin's Creed Origins", plataforma: "PS4/PC", genero: "Accion, RPG", anio: 2017, descripcion: "Precuela que narra la fundación de la Hermandad en el Antiguo Egipto.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw03snzadSPppLUqL_fkegRASpAvfGJTfqHw&s" },

  // Prince of Persia (Id: 8)
  { id: 801, coleccionId: 8, nombre: "Prince of Persia: The Sands of Time", plataforma: "PS2/PC", genero: "Plataformas", anio: 2003, descripcion: "El Príncipe debe usar una daga mágica para retroceder el tiempo.", imagen: "https://m.media-amazon.com/images/I/81wI6+MalUL._AC_UF894,1000_QL80_.jpg" },

  // GTA (Id: 9)
  { id: 903, coleccionId: 9, nombre: "GTA San Andreas", plataforma: "PS2/PC", genero: "Mundo Abierto", anio: 2004, descripcion: "CJ regresa a su barrio para investigar la muerte de su madre.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZFKlKQeHBvIA9Jycw9tjyx4Tr6AI-foMw9g&s" },
  { id: 905, coleccionId: 9, nombre: "GTA V", plataforma: "PS4/PS5/PC", genero: "Mundo Abierto", anio: 2013, descripcion: "Tres criminales entrelazan sus vidas en una serie de atracos en Los Santos.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtxgu23X3QZOWUWDpi2Bnqcx1OpBIFnyhWfA&s" },

  // Red Dead (Id: 10)
  { id: 1002, coleccionId: 10, nombre: "Red Dead Redemption", plataforma: "PS3/Xbox 360", genero: "Mundo Abierto", anio: 2010, descripcion: "John Marston caza a sus antiguos compañeros para salvar a su familia.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuq_zH9fkMfDbyp_FNG-m_BzO6gOxUk5hSDQ&s" },
  { id: 1003, coleccionId: 10, nombre: "Red Dead Redemption 2", plataforma: "PS4/PS5/PC", genero: "Mundo Abierto", anio: 2018, descripcion: "Precuela épica sobre el declive de la banda de Dutch desde la vista de Arthur Morgan.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXqxAwKvhKi99ywmX1lvge7eaY-Uj-Y4xfGw&s" },
  // Halo (Id: 11)
  { id: 1101, coleccionId: 11, nombre: "Halo: Combat Evolved", plataforma: "Xbox / PC", genero: "Shooter FPS", anio: 2001, descripcion: "El Jefe Maestro lucha contra el Covenant en un mundo anillo.", imagen: "https://www.ign.com/games/halo-combat-evolved" },
  { id: 1106, coleccionId: 11, nombre: "Halo Infinite", plataforma: "Xbox / PC", genero: "Shooter FPS", anio: 2021, descripcion: "Exploración del anillo Zeta Halo para enfrentar a los Desterrados.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcgfHWt3KLzCnOhG_OrMgOzPyE9s2vVc-Gjg&s" },

  // Counter-Strike (Id: 12)
  { id: 1203, coleccionId: 12, nombre: "CS: Global Offensive", plataforma: "PC", genero: "Shooter", anio: 2012, descripcion: "El shooter táctico competitivo por excelencia.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9DZI0PhhkNYJNhOo7D12-tJC_PWpaj4T0aQ&s" },
  { id: 1204, coleccionId: 12, nombre: "Counter-Strike 2", plataforma: "PC", genero: "Shooter", anio: 2023, descripcion: "Evolución técnica de CS:GO con motor Source 2.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNeRr9YIwb7r1-_CEddaSdu6o7OtN1yviAjA&s" },

  // Half-Life (Id: 13)
  { id: 1301, coleccionId: 13, nombre: "Half-Life", plataforma: "PC", genero: "Shooter FPS", anio: 1998, descripcion: "Gordon Freeman debe sobrevivir a un experimento fallido en Black Mesa.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8H5uH-JvO-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 1302, coleccionId: 13, nombre: "Half-Life 2", plataforma: "PC", genero: "Shooter FPS", anio: 2004, descripcion: "La lucha contra la Alianza en Ciudad 17 utilizando la emblemática pistola de gravedad.", imagen: "data:image/jpeg;base64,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" },

  // Fallout (Id: 14)
  { id: 1403, coleccionId: 14, nombre: "Fallout 3", plataforma: "PC / PS3", genero: "RPG", anio: 2008, descripcion: "Supervivencia en el Yermo Capital buscando a tu padre.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj7LAx4aZv5O1C1Tw3Bbhs_hmuKGwWBwQggw&s" },
  { id: 1405, coleccionId: 14, nombre: "Fallout 4", plataforma: "PC / PS4", genero: "RPG", anio: 2015, descripcion: "Búsqueda de tu hijo en una Boston postapocalíptica.", imagen: "https://www.nintendo.com/eu/media/images/assets/nintendo_switch_2_games/fallout4anniversaryedition/16x9_Fallout4AnniversaryEdition.jpg" },

  // Need for Speed (Id: 15)
  { id: 1501, coleccionId: 15, nombre: "NFS: Most Wanted", plataforma: "PS2 / PC", genero: "Carreras", anio: 2005, descripcion: "Carreras callejeras ilegales y persecuciones policiales intensas para ser el más buscado.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_J-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 1502, coleccionId: 15, nombre: "NFS: Underground 2", plataforma: "PS2 / PC", genero: "Carreras", anio: 2004, descripcion: "El referente del tuning y la cultura urbana de carreras nocturnas.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Los Sims (Id: 16)
  { id: 1601, coleccionId: 16, nombre: "Los Sims", plataforma: "PC", genero: "Simulacion", anio: 2000, descripcion: "El juego que nos permitió jugar a ser Dios con personas virtuales por primera vez.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 1604, coleccionId: 16, nombre: "Los Sims 4", plataforma: "PC / PS4", genero: "Simulacion", anio: 2014, descripcion: "La entrega más longeva con infinitas posibilidades de personalización y construcción.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Mario (Id: 17)
  { id: 1701, coleccionId: 17, nombre: "Super Mario Bros.", plataforma: "NES", genero: "Plataformas", anio: 1985, descripcion: "Mario debe rescatar a la Princesa Peach en el Reino Champiñón.", imagen: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Super_Mario_Bros._Logo.svg" },
  { id: 1704, coleccionId: 17, nombre: "Super Mario Odyssey", plataforma: "Switch", genero: "Plataformas 3D", anio: 2017, descripcion: "Aventura global junto a Cappy para detener la boda de Bowser.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRghFRBHLj09zZKDhKbFhS0IlDh6mj-uJA6QQ&s" },

  // Zelda (Id: 18)
  { id: 1804, coleccionId: 18, nombre: "Breath of the Wild", plataforma: "Switch", genero: "Aventura", anio: 2017, descripcion: "Reinvención total en un mundo abierto masivo.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4ipN53MvQFYn4tqWgtLDmj2N_8SitH7cHVg&s" },
  { id: 1805, coleccionId: 18, nombre: "Tears of the Kingdom", plataforma: "Switch", genero: "Aventura", anio: 2023, descripcion: "Secuela que expande Hyrule hacia los cielos y el subsuelo.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUF7ExTbUaAEJa8yBowvFLQbZZN0wPXrZPXw&s" },

  // FIFA (Id: 19)
  { id: 1912, coleccionId: 19, nombre: "FIFA 12", plataforma: "PS3 / PC", genero: "Deportes", anio: 2011, descripcion: "Revolucionó la saga con el nuevo sistema de defensa táctica y motor de colisiones.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 1923, coleccionId: 19, nombre: "FIFA 23", plataforma: "PS5 / PC", genero: "Deportes", anio: 2022, descripcion: "El último título bajo la marca FIFA antes del cambio a EA Sports FC.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Call of Duty (Id: 20)
  { id: 2003, coleccionId: 20, nombre: "CoD 4: Modern Warfare", plataforma: "PC / PS3", genero: "Shooter", anio: 2007, descripcion: "Revolución del combate moderno y el multijugador.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4QiYNyE9PKQx6uOlkC8RFWNh0znjTiPMFKQ&s" },
  { id: 2007, coleccionId: 20, nombre: "Modern Warfare (2019)", plataforma: "PS4 / PC", genero: "Shooter", anio: 2019, descripcion: "Reinicio crudo y realista de la sub-saga Modern Warfare.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTePNhgNZn8bWnF4VOdaR0lFK5OmWDmofuqug&s" },

  // Dark Souls (Id: 21)
  { id: 2101, coleccionId: 21, nombre: "Dark Souls", plataforma: "PS3 / PC", genero: "Action RPG", anio: 2011, descripcion: "El sucesor espiritual de Demon's Souls que definió un nuevo subgénero por su dificultad.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 2103, coleccionId: 21, nombre: "Dark Souls III", plataforma: "PS4 / PC", genero: "Action RPG", anio: 2016, descripcion: "Cierre de la trilogía con combates mucho más ágiles y jefes memorables.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcV-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Persona (Id: 22)
  { id: 2204, coleccionId: 22, nombre: "Persona 4 Golden", plataforma: "PS Vita / PC", genero: "JRPG", anio: 2012, descripcion: "Un grupo de adolescentes investiga una serie de asesinatos ligados a un canal de televisión.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 2205, coleccionId: 22, nombre: "Persona 5 Royal", plataforma: "PS4 / PC / Switch", genero: "JRPG", anio: 2019, descripcion: "Los Phantom Thieves roban los corazones de adultos corruptos en un Tokio estilizado.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcM-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Battlefield (Id: 23)
  { id: 2303, coleccionId: 23, nombre: "Battlefield 3", plataforma: "PC / PS3", genero: "Shooter", anio: 2011, descripcion: "Guerra total con gran destrucción ambiental.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1NwHrHuEkUzYgBeXr4CnX2oMUZBQGzxoypw&s" },

  // Dead Space (Id: 24)
  { id: 2401, coleccionId: 24, nombre: "Dead Space", plataforma: "PS3 / PC", genero: "Survival Horror", anio: 2008, descripcion: "Isaac Clarke debe sobrevivir a los necromorfos en la nave minera Ishimura.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 2404, coleccionId: 24, nombre: "Dead Space (Remake)", plataforma: "PS5 / PC", genero: "Survival Horror", anio: 2023, descripcion: "Reimaginación técnica del terror original con una atmósfera asfixiante mejorada.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcB-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // The Witcher (Id: 25)
  { id: 2503, coleccionId: 25, nombre: "The Witcher 3: Wild Hunt", plataforma: "PC / PS4 / PS5", genero: "RPG", anio: 2015, descripcion: "Geralt busca a Ciri en un mundo amenazado por la Cacería Salvaje.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqxSfGkbMsEKevuCUTfs82o6Hfx5k9wy20Qg&s" },

  // DOOM (Id: 26)
  { id: 2601, coleccionId: 26, nombre: "DOOM", plataforma: "PC", genero: "Shooter FPS", anio: 1993, descripcion: "El pionero de los shooters en primera persona; acción frenética contra demonios del infierno.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 2604, coleccionId: 26, nombre: "DOOM Eternal", plataforma: "PC / PS4", genero: "Shooter FPS", anio: 2020, descripcion: "Combate coreografiado donde la velocidad y la gestión de recursos son clave.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcW-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Diablo (Id: 27)
  { id: 2702, coleccionId: 27, nombre: "Diablo II: Resurrected", plataforma: "PC / PS5", genero: "Action RPG", anio: 2021, descripcion: "Remasterización del clásico absoluto del looteo y las mazmorras.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcL-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 2704, coleccionId: 27, nombre: "Diablo IV", plataforma: "PC / PS5", genero: "Action RPG", anio: 2023, descripcion: "Regreso a una estética oscura y madura con un mundo abierto persistente.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcH-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Baldur's Gate (Id: 28)
  { id: 2803, coleccionId: 28, nombre: "Baldur's Gate III", plataforma: "PC / PS5", genero: "RPG", anio: 2023, descripcion: "Basado en D&D, una lucha contra parásitos de Azotamentes.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIWIUblQORQYmveDPObmmISH8Ri1VHHRzHwQ&s" },


  // Dragon Ball (Id: 29)
  { id: 2903, coleccionId: 29, nombre: "DBZ: Budokai Tenkaichi 3", plataforma: "PS2 / Wii", genero: "Pelea", anio: 2007, descripcion: "El simulador definitivo de las batallas de Dragon Ball con un plantel gigantesco.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcK-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },
  { id: 2905, coleccionId: 29, nombre: "Dragon Ball FighterZ", plataforma: "PC / PS4", genero: "Pelea 2D", anio: 2018, descripcion: "Combate frenético en 2.5D con un estilo artístico idéntico al anime.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcN-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Manhunt (Id: 30)
  { id: 3001, coleccionId: 30, nombre: "Manhunt", plataforma: "PS2 / PC", genero: "Sigilo / Terror", anio: 2003, descripcion: "James Earl Cash debe participar en una macabra película 'snuff' para ganar su libertad.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcP-y-N-x_K2nC_XW0-zJv9-jY5-J-Q&s" },

  // Tom Clancy (Id: 31)
  { id: 3101, coleccionId: 31, nombre: "Splinter Cell", plataforma: "PC / Xbox", genero: "Sigilo", anio: 2002, descripcion: "Sam Fisher realiza misiones de sigilo gubernamentales.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXLM50EhD-3TGJMB8_lr1PVqrqo0EZQZkltw&s" },
  { id: 3102, coleccionId: 31, nombre: "Rainbow Six Siege", plataforma: "PC / PS4", genero: "Shooter Táctico", anio: 2015, descripcion: "Combate táctico centrado en defensa y destrucción.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQye8xqPBVtm6jyH6Cn7a0puItnJCJgmmpSg&s" },

  // Far Cry (Id: 32)
  { id: 3201, coleccionId: 32, nombre: "Far Cry 3", plataforma: "PC / PS3", genero: "Shooter", anio: 2012, descripcion: "Supervivencia contra piratas en una isla tropical.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxSG2wHXUcDtosm4h8K-TYbkIQQfDqqadufA&s" },

  // Silent Hill (Id: 33)
  { id: 3301, coleccionId: 33, nombre: "Silent Hill", plataforma: "PS1", genero: "Survival Horror", anio: 1999, descripcion: "Harry busca a su hija en un pueblo cubierto de niebla.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhls5LWMYJ2i9u7Qey3uykOb-ehrfgWKzigA&s" },
  { id: 3302, coleccionId: 33, nombre: "Silent Hill 2", plataforma: "PS2 / PC", genero: "Survival Horror", anio: 2001, descripcion: "James busca a su esposa tras recibir una carta de ella muerta.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNRutL0GQHcGYa2I6fr4H3diQfPqBU_0ZV_5tzXgyeWvNs146L42P97NBwlGRMzbeOjpE&usqp=CAU" },

  // The Last of Us (Id: 34)
  { id: 3401, coleccionId: 34, nombre: "The Last of Us Part I", plataforma: "PS3 / PS4 / PS5", genero: "Acción", anio: 2013, descripcion: "Joel escolta a Ellie por unhttps://m.media-amazon.com/images/I/81paEK4OI4L.jpgos EE.UU. diezmados.", imagen: "" },
  { id: 3402, coleccionId: 34, nombre: "The Last of Us Part II", plataforma: "PS4", genero: "Acción", anio: 2020, descripcion: "Historia cruda sobre el ciclo de la venganza.", imagen: "https://image.api.playstation.com/vulcan/img/rnd/202010/2618/w48z6bzefZPrRcJHc7L8SO66.png" },

  // Uncharted (Id: 35)
  { id: 3502, coleccionId: 35, nombre: "Uncharted 4: A Thief's End", plataforma: "PS4", genero: "Aventura", anio: 2016, descripcion: "Drake busca el tesoro del pirata Avery.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtr2xSBFTVKW4zK9IWf37o7q-oZdOM3Yl8LQ&s" },

  // Star Wars (Id: 36)
  { id: 3602, coleccionId: 36, nombre: "SW Jedi: Fallen Order", plataforma: "PC / PS4", genero: "Acción", anio: 2019, descripcion: "Un Padawan sobrevive e intenta reconstruir la Orden.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVW6Lk06TZfriA_QAy1y5VBl5KgnbyZMGk_g&s" },
  { id: 3603, coleccionId: 36, nombre: "KOTOR", plataforma: "PC / Xbox", genero: "RPG", anio: 2003, descripcion: "Épico RPG miles de años antes de las películas.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5xjGf-LLLNFYEhy45ukKJX3VRRMfamJYYog&s" },

  // Guitar Hero (Id: 37)
  { id: 3701, coleccionId: 37, nombre: "Guitar Hero III", plataforma: "PS2 / PC", genero: "Musical", anio: 2007, descripcion: "Simulador de guitarra con temas icónicos del rock.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC857qOIQbkSW7irQWeIUsNk87Hw0PuhraqQ&s" },

  // Tekken (Id: 38)
  { id: 3803, coleccionId: 38, nombre: "Tekken 3", plataforma: "PS1 / Arcade", genero: "Lucha", anio: 1997, descripcion: "Considerado uno de los mejores juegos de lucha de la historia.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcU3gP04ULVlMLdCIPX-SNFJxbwRr5O4lR_Q&s" },
  { id: 3807, coleccionId: 38, nombre: "Tekken 7", plataforma: "PC / PS4 / Xbox One", genero: "Lucha", anio: 2015, descripcion: "El cierre de la saga del clan Mishima.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZWTRjMDNesMtfT5eU3Qh2p8vxor0QGeLwNQ&s" },
  { id: 3808, coleccionId: 38, nombre: "Tekken 8", plataforma: "PC / PS5 / Xbox Series", genero: "Lucha", anio: 2024, descripcion: "Nueva entrega con sistema 'Heat' y gráficos Next-Gen.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlXrZ1cHj-GSEsLqPzUbjiBU31WUFjHQ8qkw&s" },

  // Street Fighter (Id: 39)
  { id: 3902, coleccionId: 39, nombre: "Street Fighter II", plataforma: "Arcade / SNES", genero: "Lucha", anio: 1991, descripcion: "El juego que definió las bases del género de pelea.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTWdcnaR7K01NZaBsNPh1uL-K2KcfjT95Y5Q&s" },
  { id: 3904, coleccionId: 39, nombre: "Street Fighter IV", plataforma: "PC / PS3 / Xbox 360", genero: "Lucha", anio: 2008, descripcion: "El regreso triunfal de la saga al 2.5D.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSmsq8dFcNbNnHR2JJcmZHfXLPriHf40hTSQ&s" },
  { id: 3906, coleccionId: 39, nombre: "Street Fighter 6", plataforma: "PC / PS5 / Xbox Series / Nintendo switch 2", genero: "Lucha", anio: 2023, descripcion: "Innovador sistema de control y mundo abierto 'World Tour'.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN1lcOYExXb559S9JWt3jTk2mq5glB2S82wA&s" },

  // Mafia (Id: 40)
  { id: 4001, coleccionId: 40, nombre: "Mafia: Definitive Edition", plataforma: "PC / PS4 / Xbox One", genero: "Acción / Mundo Abierto", anio: 2020, descripcion: "Remake completo de la historia de Tommy Angelo en Lost Heaven.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMVNoUWnwPuhf0UKx2DKCE8Dp42MTlXB34Vw&s" },
  { id: 4002, coleccionId: 40, nombre: "Mafia II", plataforma: "PC / PS3 / Xbox 360", genero: "Acción / Mundo Abierto", anio: 2010, descripcion: "Vito Scaletta busca su ascenso en la mafia de Empire Bay.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGZpKkDETAcId8DxHwFglOl76Ok9oopppKQQ&s" },
  { id: 4003, coleccionId: 40, nombre: "Mafia III", plataforma: "PC / PS4 / Xbox One", genero: "Acción / Mundo Abierto", anio: 2016, descripcion: "Lincoln Clay busca venganza contra la mafia italiana en New Bordeaux.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPbPgEdmRx6-0nyJTKRocK1idHuv5URArBaA&s" },

  // Dead Rising (Id: 41)
  { id: 4101, coleccionId: 41, nombre: "Dead Rising", plataforma: "Xbox 360 / PC", genero: "Acción / Zombis", anio: 2006, descripcion: "Frank West debe sobrevivir 72 horas en un centro comercial infestado.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQmBm_nJG_TfItCEVPHl-1QvpfVHpx1uuAqw&s" },
  { id: 4102, coleccionId: 41, nombre: "Dead Rising 2", plataforma: "PC / PS3 / Xbox 360", genero: "Acción / Zombis", anio: 2010, descripcion: "Chuck Greene utiliza armas combinadas en Fortune City.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuNoYkJpa5NmNDksgO2_wSFNqYLj03Kq_JdA&s" },
  { id: 4104, coleccionId: 41, nombre: "Dead Rising Deluxe Remaster", plataforma: "PC / PS5 / Xbox Series", genero: "Acción / Zombis", anio: 2024, descripcion: "Remasterización gráfica total del primer título.", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRwkNI_fkF1KNGPGUdA7J3NNLBXTcx70NqbQ&s" }
];

const coleccion_del_usuario=[

]

app.delete('/coleccion_del_usuario/:id', (req) => {
  const id = Number(req.params.id);
  const index = coleccion_del_usuario.findIndex(c => c.id === id);

  if (index !== -1) {
    coleccion_del_usuario.splice(index, 1);
}});


app.delete('/coleccion/:id', (req) => {
  const id = Number(req.params.id);
  const index = colecciones.findIndex(c => c.id === id);

  if (index !== -1) {
    colecciones.splice(index, 1);
}});


app.delete('/juegos/:id',(req)=>{
  const id=Number(req.params.id);
  const index= juegos.findIndex(j=>j.id===id);

  if (index !==-1){
    juegos.splice(index,1);

  }
})

app.post('/coleccion_del_usuario', (req, res) => {
  const nuevaColeccion = {
    id: Date.now(),
    nombre: req.body.nombre,
    descripcion: req.body.descripcion,
    juegos: req.body.juegos
  };

  coleccion_del_usuario.push(nuevaColeccion);
  res.status(201).json(nuevaColeccion);
});

app.get('/coleccion_del_usuario', (req, res) => {
  res.json(coleccion_del_usuario);
});

app.get('/colecciones', (req, res) => {
  res.json(colecciones);
});

app.delete('/colecciones/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = colecciones.findIndex(c => c.id === id);

  if (index !== -1) {
    colecciones.splice(index, 1);
  }
});

app.get('/juegos', (req, res) => {
  const { coleccionId } = req.query;
  if (coleccionId) {
    const juegosColeccion = juegos.filter(
      j => j.coleccionId === Number(coleccionId)
    );
    return res.json(juegosColeccion);
  }
  res.json(juegos);
});

app.get('/juegos/:id', (req, res) => {
  const id = Number(req.params.id);
  const juego = juegos.find(j => j.id === id);
  if (juego) {
    res.json(juego);
  } else {
    res.status(404).json({ message: 'Juego no encontrado' });
  }
});

app.listen(3000, () => {
  console.log('API corriendo en http://localhost:3000/colecciones');
});