// Valores aproximados por 100 g (o 100 ml): nombre | kcal | proteínas | carbohidratos | grasas | ración habitual en g
const ALIMENTOS=`Arroz blanco cocido|130|2.7|28|0.3|180
Arroz integral cocido|123|2.7|25.6|1|180
Arroz crudo|360|7|79|0.7|70
Pasta cocida|157|5.8|30.9|0.9|200
Pasta cruda|357|12.5|72|1.5|80
Pan blanco, barra|265|9|51|2.5|50
Pan integral|247|11|42|3.4|50
Pan de molde|265|8.5|48|3.7|50
Avena en copos|372|13.5|59|7|50
Cereales de maíz|375|7.5|84|0.9|30
Muesli|370|10|64|7|50
Quinoa cocida|120|4.4|21.3|1.9|180
Cuscús cocido|112|3.8|23.2|0.2|180
Tortilla de trigo|300|8|50|7.5|60
Galletas tipo María|440|7|75|12.5|30
Cruasán|406|8.2|45.8|21|60
Magdalena|410|6|48|21|40
Patata cocida|86|1.7|20|0.1|200
Patata asada|93|2.5|21.2|0.1|200
Patatas fritas|290|3.5|37|14.5|120
Patatas fritas de bolsa|535|6.5|51|34|30
Boniato asado|90|2|20.7|0.2|200
Lentejas cocidas|116|9|20|0.4|200
Garbanzos cocidos|164|8.9|27.4|2.6|180
Alubias cocidas|127|8.7|22.8|0.5|180
Guisantes cocidos|84|5.4|15.6|0.2|100
Hummus|230|7.5|14|16|50
Tofu firme|125|13.5|2.5|7.5|120
Soja texturizada seca|330|50|30|1.5|30
Pechuga de pollo a la plancha|165|31|0|3.6|150
Muslo de pollo asado|209|26|0|10.9|150
Pavo a la plancha|140|29.5|0|1.7|150
Pavo en fiambre|105|18|3|2.2|50
Ternera magra a la plancha|195|30|0|8|150
Carne picada mixta cocinada|255|25|0|17|150
Hamburguesa de ternera|250|24|0|17|120
Lomo de cerdo a la plancha|195|29|0|8.5|150
Costillas de cerdo asadas|330|24|0|26|200
Jamón serrano|240|31|0.3|12.7|40
Jamón cocido|110|18.5|1.5|3.3|50
Chorizo|455|24|2|39|40
Salchichón|430|25|2|36|40
Salchichas tipo frankfurt|290|12|3|26|80
Beicon a la plancha|540|37|1.4|42|30
Salmón a la plancha|206|22|0|12.4|150
Atún fresco a la plancha|184|29.9|0|6.3|150
Atún en lata al natural|110|25.5|0|0.8|60
Atún en aceite escurrido|195|27|0|9.5|60
Merluza a la plancha|95|19.5|0|1.8|180
Bacalao cocido|105|22.8|0|0.9|180
Sardinas en lata|208|24.6|0|11.5|80
Gambas cocidas|99|24|0.2|0.3|120
Calamares a la romana|215|14|15|11|150
Mejillones cocidos|150|21|6.5|4|100
Huevo cocido|155|12.6|1.1|10.6|55
Huevo frito|196|13.6|0.8|14.8|60
Huevos revueltos|165|11|2|12.5|120
Clara de huevo|50|10.9|0.7|0.2|100
Tortilla francesa|180|12|0.8|14|120
Tortilla de patatas|195|6|14|13|150
Leche entera|63|3.2|4.8|3.6|250
Leche semidesnatada|46|3.3|4.8|1.6|250
Leche desnatada|35|3.4|4.9|0.1|250
Bebida de avena|45|0.8|7.5|1.3|250
Bebida de soja sin azúcar|33|3.3|0.7|1.8|250
Yogur natural|62|3.6|4.7|3.2|125
Yogur griego natural|115|5|4|9|125
Yogur desnatado|42|4.5|5.5|0.2|125
Kéfir|60|3.4|4.5|3.2|200
Queso fresco batido desnatado|48|8|3.6|0.2|200
Queso fresco|175|12|3.5|12.5|75
Requesón|100|11|3.4|4.3|100
Mozzarella|260|18.5|2|20|60
Queso curado|400|26|1|32.5|30
Queso en lonchas|330|24|1.5|25.5|25
Mantequilla|735|0.7|0.6|81|10
Aceite de oliva|900|0|0|100|10
Mayonesa|690|1|2|75|15
Kétchup|105|1.2|24|0.2|15
Tomate frito|75|1.4|9|3.5|60
Aguacate|160|2|8.5|14.7|80
Aceitunas|150|1|4|15|30
Almendras|600|21|21.5|50|25
Nueces|670|15|13.7|65|25
Cacahuetes|590|26|16|49|25
Anacardos|575|18|30|44|25
Pistachos|565|20|27.5|45|25
Crema de cacahuete|610|25|18|50|20
Plátano|89|1.1|22.8|0.3|120
Manzana|52|0.3|13.8|0.2|170
Pera|57|0.4|15.2|0.1|170
Naranja|47|0.9|11.8|0.1|180
Mandarina|53|0.8|13.3|0.3|80
Fresas|32|0.7|7.7|0.3|150
Arándanos|57|0.7|14.5|0.3|100
Uvas|69|0.7|18.1|0.2|120
Melocotón|39|0.9|9.5|0.3|150
Kiwi|61|1.1|14.7|0.5|80
Piña|50|0.5|13.1|0.1|150
Mango|60|0.8|15|0.4|150
Sandía|30|0.6|7.6|0.2|250
Melón|34|0.8|8.2|0.2|250
Dátiles|282|2.5|75|0.4|25
Pasas|299|3.1|79|0.5|25
Tomate|18|0.9|3.9|0.2|150
Lechuga|15|1.4|2.9|0.2|80
Ensalada mixta sin aliñar|20|1.1|4|0.2|200
Pepino|15|0.7|3.6|0.1|100
Zanahoria|41|0.9|9.6|0.2|80
Cebolla|40|1.1|9.3|0.1|80
Pimiento|28|1|6|0.3|100
Calabacín|17|1.2|3.1|0.3|200
Berenjena asada|35|0.8|8.7|0.2|200
Brócoli cocido|35|2.4|7.2|0.4|200
Coliflor cocida|23|1.8|4.1|0.5|200
Espinacas cocidas|23|3|3.8|0.3|150
Judías verdes cocidas|35|1.9|7.9|0.3|200
Champiñones|22|3.1|3.3|0.3|100
Maíz dulce en lata|85|2.9|17|1.3|60
Gazpacho|45|0.8|4|2.8|250
Salmorejo|100|2|8|6.5|250
Paella mixta|155|8|20|4.7|300
Lentejas con chorizo|130|7.5|14|4.8|350
Cocido completo|145|10|11|6.8|400
Macarrones boloñesa|150|7|19|5|300
Lasaña de carne|150|8|13|7.5|300
Pizza margarita|250|11|32|8.5|300
Croquetas|230|6.5|21|13.5|120
Empanada de atún|290|8|29|16|150
Kebab de pollo en pan|205|12|19|9|350
Chocolate negro 70 %|580|8|42|42|20
Chocolate con leche|535|7.5|58|30|20
Crema de cacao|540|6|57|31|20
Helado de crema|205|3.6|24|10.5|100
Flan|140|4.5|21|4|110
Miel|320|0.4|80|0|15
Azúcar|400|0|100|0|8
Mermelada|250|0.4|62|0.1|20
Barrita energética|380|7|68|9|45
Gel energético|260|0|65|0|40
Bebida isotónica|25|0|6|0|500
Proteína de suero en polvo|390|78|7|5.5|30
Zumo de naranja|45|0.7|10.4|0.2|200
Refresco de cola|42|0|10.6|0|330
Refresco sin azúcar|0|0|0|0|330
Café solo|2|0.2|0.3|0|50
Café con leche|33|1.8|2.7|1.8|200
Cerveza|43|0.5|3.6|0|330
Cerveza sin alcohol|24|0.3|5.2|0|330
Vino tinto|84|0.1|2.6|0|150`.split('\n').map(l=>{const[nombre,...v]=l.split('|'),[kcal,prot,carb,grasa,racion]=v.map(Number);return{nombre,kcal,prot,carb,grasa,racion}});
