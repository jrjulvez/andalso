// Una ficha no tiene por qué ser un párrafo: puede ser unas cifras, unas fechas, una tabla o unos puntos.
const FORMAS = {
  peso: { tipo: 'tabla', cab: ['', 'Cómo vive', 'Qué le cuesta'], f: [['Tomás', 'Separa el sexo del amor', 'Teresa, que pesa y a la que elige'], ['Teresa', 'Lo quiere todo junto', 'Los celos y las pesadillas'], ['Sabina', 'Se va antes de quedarse', 'Al final, el vacío'], ['Franz', 'Es fiel y cree en las causas', 'Una marcha que no sirve de nada']] },
  'n-vida': { tipo: 'fechas', f: [['1844', 'Nace en un pueblo de Sajonia, hijo de pastor'], ['1869', 'Catedrático en Basilea con 24 años'], ['1879', 'Lo deja, enfermo, y empieza a viajar'], ['1882', '«La gaya ciencia»: Dios ha muerto'], ['1889', 'Se derrumba en Turín y ya no vuelve'], ['1900', 'Muere en Weimar, ya famoso']] }
};
