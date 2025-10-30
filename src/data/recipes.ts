
export interface Recipe {
  id: string;
  title: string;
  description: string;
  servings: string;
  time: string;
  image: string; // <-- AÑADIDO
  ingredients: string[];
  instructions: string[];
}

export const RECIPES: Recipe[] = [
  {
    id: 'sancocho-1',
    title: 'Sancocho Dominicano',
    description: 'Un sustancioso y delicioso estofado, considerado el plato nacional de la República Dominicana.',
    servings: '8-10 personas',
    time: '2.5 horas',
    image: 'https://img.asmedia.epimg.net/resizer/v2/47STT5244VCN5EJKD277T4N5BA.jpg?auth=139f421f156453184b42312d887a206b12d59392138815152e90e3857505d43b&width=1200&height=1200&smart=true',
    ingredients: [
      '1 lb de carne de res (costilla o falda), en trozos',
      '1 lb de carne de cerdo (masitas), en trozos',
      '1 lb de pollo, en piezas',
      '2 mazorcas de maíz, en rodajas',
      '2 plátanos verdes, pelados y en rodajas',
      '1 lb de yuca, pelada y en trozos',
      '1 lb de yautía, pelada y en trozos',
      '1 lb de auyama, pelada y en trozos',
      '1 ají cubanela, picado',
      '1 cebolla roja, picada',
      '4 dientes de ajo, majados',
      '1/2 taza de cilantro picado',
      '2 cucharadas de agrio de naranja (o jugo de lima)',
      'Sal y pimienta al gusto',
    ],
    instructions: [
      'En una olla grande, sofríe las carnes (res y cerdo) hasta que estén doradas. Agrega el pollo y sella también.',
      'Añade agua hasta cubrir las carnes. Agrega la cebolla, el ají, el ajo y el cilantro. Deja hervir a fuego medio por 1 hora o hasta que las carnes estén ablandando.',
      'Incorpora los víveres más duros (yuca, yautía). Cocina por 20 minutos.',
      'Agrega el maíz, los plátanos y la auyama. La auyama se deshará y le dará color y espesor al caldo.',
      'Sazona con el agrio de naranja, sal y pimienta al gusto. Cocina por 30 minutos más o hasta que todos los víveres estén blandos y el caldo espeso.',
      'Sirve caliente, acompañado de arroz blanco y aguacate.',
    ],
  },
  {
    id: 'mangu-2',
    title: 'Mangú con Los Tres Golpes',
    description: 'El desayuno campeón de los dominicanos: un puré de plátanos verdes con cebolla salteada, queso frito, salami y huevo.',
    servings: '2-3 personas',
    time: '30 minutos',
    image: 'https://cdn.shopify.com/s/files/1/0571/5229/6125/articles/mangu-con-los-tres-golpes.jpg?v=1680199279',
    ingredients: [
      '4 plátanos verdes',
      '1/2 taza de aceite de oliva o mantequilla',
      '1 cebolla roja grande, en rodajas finas',
      '1 cucharada de vinagre de manzana',
      'Queso de freír, en lonjas',
      'Salami dominicano, en rodajas',
      '2 huevos',
      'Sal al gusto',
    ],
    instructions: [
      'Pela los plátanos y hiérvelos en agua con sal hasta que estén muy blandos (aprox. 15-20 minutos).',
      'Mientras, en un sartén, sofríe la cebolla en aceite de oliva a fuego bajo hasta que esté bien pochada. Agrega el vinagre y una pizca de sal.',
      'Cuando los plátanos estén listos, májalos con un tenedor o majador, agregando un poco del agua de la cocción y mantequilla (o aceite) hasta obtener un puré suave.',
      'En otro sartén, fríe el queso y el salami hasta que estén dorados. Fríe los huevos al gusto.',
      'Sirve el mangú, cúbrelo con la cebolla salteada y acompaña con el queso, salami y los huevos fritos.',
    ],
  },
  {
    id: 'pollo-guisado-3',
    title: 'Pollo Guisado Dominicano',
    description: 'Un clásico de la cocina criolla, pollo tierno cocido a fuego lento en una salsa de tomate y vegetales llena de sabor.',
    servings: '4-5 personas',
    time: '1 hora',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY6USiFqIlG2fiwxwmFrOHt03lzFNukbe8oGlyMK9gFRs-Ng2UE8L-N2DRi5P6h4AhiDD3E8NnKJDXUAlANYvOnOk-SruCCq2kO-U2QO2rWH6PSTpt0M8oNV6xQkRYALe1iNnPRz8Y-0lYUyewg2-kdQzP805xCVOUI0KkzXj1m5UneG6sXF8mdg4-IM0aEBPXlyxLZrNRugNjyocL4y7--oQmh98hGNUhnCvsDWMLbPcIf1f5AKwxZCAWYtpjghjwVu0vIMubME8',
    ingredients: [
      '1 pollo entero (3 lbs), cortado en piezas',
      '1 cucharada de azúcar',
      '2 cucharadas de aceite',
      '1/2 cebolla roja, picada',
      '1 ají cubanela, picado',
      '3 dientes de ajo, majados',
      '1/4 taza de pasta de tomate',
      '1/2 taza de agua',
      '1 ramita de cilantro',
      'Sal, pimienta y orégano al gusto',
    ],
    instructions: [
      'Sazona el pollo con sal, pimienta y orégano.',
      'En un caldero, calienta el aceite y agrega el azúcar. Deja que se derrita y tome un color dorado oscuro (caramelo).',
      'Con cuidado, agrega las piezas de pollo y dóralas por ambos lados en el caramelo. Esto le dará un color hermoso.',
      'Añade la cebolla, el ají y el ajo y sofríe por unos minutos.',
      'Incorpora la pasta de tomate y el agua. Mezcla bien.',
      'Tapa y cocina a fuego bajo por 30-40 minutos, o hasta que el pollo esté tierno y la salsa haya espesado. Agrega el cilantro en los últimos minutos.',
      'Sirve caliente con arroz blanco, habichuelas y tostones.',
    ],
  },
  {
    id: 'chivo-guisado-4',
    title: 'Chivo Guisado Estilo Dominicano',
    description: 'Carne de chivo tierna y sabrosa, cocinada a fuego lento en una rica salsa de especias y un toque de ron.',
    servings: '6-8 personas',
    time: '3 horas',
    image: 'https://www.dominicancooking.com/wp-content/uploads/2019/12/chivo-guisado-spicy-goat-stew-16x9-1.jpg',
    ingredients: [
      '3 lbs de carne de chivo, en trozos',
      '1 taza de agrio de naranja (o jugo de naranja agria)',
      '1/2 taza de ron oscuro',
      '1 cebolla roja, en cuartos',
      '1 pimiento rojo, en trozos',
      '6 dientes de ajo',
      '1 ají gustoso',
      'Varias ramitas de cilantro y perejil',
      '2 cucharadas de orégano en polvo',
      '2 cucharadas de aceite',
      '1/4 taza de pasta de tomate',
      'Sal y pimienta al gusto'
    ],
    instructions: [
      'Lava bien la carne de chivo. Marina por lo menos por 2 horas (o desde la noche anterior) con el agrio de naranja, ron, cebolla, pimiento, ajo, ají gustoso, cilantro, perejil y orégano.',
      'Retira la carne de la marinada, reservando los vegetales y el líquido por separado.',
      'En un caldero grande a fuego alto, calienta el aceite y dora la carne por todos lados.',
      'Baja el fuego a medio, agrega los vegetales de la marinada y sofríe por 5 minutos.',
      'Incorpora la pasta de tomate y el líquido de la marinada. Remueve bien.',
      'Tapa y cocina a fuego lento por aproximadamente 2 a 2.5 horas, o hasta que la carne esté muy tierna. Remueve ocasionalmente y añade un poco de agua si se seca.',
      'Ajusta la sal y pimienta al gusto antes de servir. Acompaña con moro de guandules y tostones.'
    ]
  }
];
