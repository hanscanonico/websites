'use strict';
/* Les 366 jours, dans l'ordre. Une ligne par jour : le nom avec son article, puis une note. */
const MOIS = [
['Vendémiaire', 'le mois des vendanges', `du raisin|Le premier jour de l’année, en pleines vendanges.
du safran|Il faut environ cent cinquante fleurs pour en faire un gramme.
de la châtaigne|Elle fut longtemps le pain des Cévennes et du Limousin.
du colchique|Il fleurit dans les prés sans une feuille. Toute la plante est un poison.
du cheval|Il tirait la charrue, les voitures, et les bateaux le long des canaux.
de la balsamine|Mûre, sa capsule éclate dès qu’on la touche et lance ses graines.
de la carotte|Elle n’est orange que depuis quelques siècles. Avant, on la mangeait blanche, jaune ou pourpre.
de l’amarante|Son nom vient du grec : la fleur qui ne se flétrit pas.
du panais|Une racine blanche et sucrée, que la pomme de terre a fait oublier.
de la cuve|C’est là que le raisin foulé fermente.
de la pomme de terre|Pour la faire aimer, Parmentier donnait des dîners où tout était à la pomme de terre.
de l’immortelle|Séchée, elle garde sa forme et sa couleur.
du potiron|Une courge venue d’Amérique, comme toutes celles de nos soupes.
du réséda|Une espèce embaume les jardins. Une autre teignait les étoffes en jaune.
de l’âne|Regardez son dos : beaucoup y portent une croix sombre.
de la belle-de-nuit|Ses fleurs s’ouvrent en fin d’après-midi et se ferment au matin.
de la citrouille|Elle ressemble au potiron, mais sa queue est dure et anguleuse.
du sarrasin|Le blé noir n’est pas un blé : il est de la famille de l’oseille.
du tournesol|Jeune, il suit le soleil. Adulte, il reste tourné vers l’est.
du pressoir|Il tire du marc le jus que la cuve a laissé.
du chanvre|On en faisait les cordages et les voiles des navires.
de la pêche|Son nom latin en fait une pomme de Perse. Elle vient de Chine.
du navet|On en mangeait chaque jour avant que la pomme de terre prenne sa place.
de l’amaryllis|Elle porte le nom d’une bergère chantée par Virgile.
du bœuf|Attelés par deux sous un joug, les bœufs labouraient les terres lourdes.
de l’aubergine|Elle vient d’Asie. Pour le botaniste, c’est une baie.
du piment|Christophe Colomb cherchait du poivre. Il a rapporté du piment.
de la tomate|On l’appelait pomme d’amour, et on l’a longtemps crue vénéneuse.
de l’orge|Germée puis séchée, elle devient le malt de la bière.
du tonneau|On le doit sans doute aux Gaulois.`],
['Brumaire', 'le mois des brumes', `de la pomme|Semez un pépin : l’arbre ne donnera pas la même pomme.
du céleri|Selon la variété, on mange ses côtes ou sa grosse racine.
de la poire|Elle se cueille ferme et finit de mûrir à la cave.
de la betterave|En 1793, on la mange ou on la donne aux bêtes. Le sucre viendra vingt ans plus tard.
de l’oie|Elle donnait le duvet des couettes et les plumes pour écrire.
de l’héliotrope|Son nom grec veut dire : qui se tourne vers le soleil.
de la figue|Ses fleurs sont enfermées à l’intérieur. On les mange sans les voir.
de la scorsonère|Peau noire, chair blanche : on la vend sous le nom de salsifis.
de l’alisier|Ses petits fruits bruns se mangent blets, après les premières gelées.
de la charrue|Elle retourne la terre, quand l’araire ne faisait que la fendre.
du salsifis|Le vrai a la peau claire et la fleur violette.
de la mâcre|La châtaigne d’eau, un fruit à cornes qu’on récoltait dans les étangs.
du topinambour|Il vient d’Amérique du Nord, comme son cousin le tournesol.
de l’endive|En 1793, c’est une salade verte. Le chicon blanc n’est pas encore inventé.
du dindon|Les Espagnols l’ont rapporté du Mexique au seizième siècle.
du chervis|Des racines sucrées, très cultivées avant la pomme de terre.
du cresson|Il pousse les pieds dans l’eau courante.
de la dentelaire|On mâchait sa racine contre le mal de dents. Le 18 brumaire an VIII, Bonaparte prit le pouvoir.
de la grenade|Des centaines de graines serrées dans une peau de cuir.
de la herse|Elle casse les mottes et recouvre les semences.
de la bacchante|Un arbuste venu d’Amérique, couvert d’aigrettes blanches en automne.
de l’azerole|Le petit fruit acidulé d’une aubépine du Midi.
de la garance|Sa racine teint en rouge. Elle colorera plus tard les pantalons des soldats.
de l’orange|On cultivait l’arbre en caisse, pour le rentrer l’hiver.
du faisan|Il doit son nom au Phase, un fleuve de Colchide.
de la pistache|Quand elle est mûre, la coque s’ouvre toute seule.
du macjonc|La gesse tubéreuse, une fleur des blés dont on mangeait les tubercules.
du coing|Cru, il est dur et âpre. Cuit, il devient rose et parfumé.
du cormier|Ses cormes se mangent blettes, et son bois très dur fait des outils.
du rouleau|Il écrase les mottes et tasse la terre après les semailles.`],
['Frimaire', 'le mois des frimas', `de la raiponce|La salade que réclame la mère, dans le conte des frères Grimm.
du turneps|Un gros navet que les Anglais semaient pour nourrir les bêtes en hiver.
de la chicorée|Sa racine grillée remplaça le café pendant le blocus de Napoléon.
de la nèfle|On la laisse blettir sur la paille avant de la manger.
du cochon|On le tuait à l’entrée de l’hiver, et on n’en jetait rien.
de la mâche|Une herbe des champs cultivés, devenue la salade de l’hiver.
du chou-fleur|Sa boule blanche est faite de fleurs qui n’ont pas eu le temps de s’ouvrir.
du miel|Avant le sucre, c’était lui qui sucrait.
du genièvre|Ses baies bleues parfument la choucroute, le gibier et le gin.
de la pioche|Pour les terres où la bêche n’entre pas.
de la cire|Les abeilles en font leurs alvéoles, et nous des bougies.
du raifort|Râpée, sa racine monte au nez comme la moutarde.
du cèdre|On raconte que Jussieu rapporta le sien dans son chapeau, en 1734.
du sapin|Ses cônes se dressent sur les branches. Ceux de l’épicéa pendent.
du chevreuil|Le mâle perd ses bois à l’automne et les refait en plein hiver.
de l’ajonc|Il pique, il brûle bien, et il fleurit même en hiver.
du cyprès|L’arbre des cimetières du Midi, planté aussi contre le mistral.
du lierre|Il grimpe aux arbres sans se nourrir d’eux.
de la sabine|Un genévrier de montagne qui rampe au sol, et qui empoisonne.
du hoyau|Une houe à lame aplatie, pour les terres difficiles.
de l’érable sucré|On fait bouillir sa sève pour obtenir le sirop.
de la bruyère|Elle colore les landes. La souche d’une grande espèce fait des pipes.
du roseau|On en couvre les toits et on en taille des flûtes.
de l’oseille|Acide à faire grimacer, et parfaite avec le poisson.
du grillon|Seul le mâle chante, en frottant ses ailes l’une contre l’autre.
du pignon|La graine cachée sous les écailles de la pomme de pin.
du liège|On prélève l’écorce tous les dix ans environ, et l’arbre la refait.
de la truffe|Elle mûrit sous terre, et le cochon la trouve au nez.
de l’olive|Verte ou noire, c’est le même fruit, cueilli plus ou moins tôt.
de la pelle|Elle ramasse ce que la pioche a défait.`],
['Nivôse', 'le mois des neiges', `de la tourbe|De la mousse à demi décomposée qui, une fois sèche, brûle comme du bois.
de la houille|Des forêts enfouies il y a trois cents millions d’années.
du bitume|En Mésopotamie, il servait déjà à rendre les bateaux étanches.
du soufre|On en brûle une mèche dans les tonneaux pour les assainir.
du chien|Le premier animal que les hommes ont domestiqué.
de la lave|En se décomposant, elle donne des terres très fertiles.
de la terre végétale|La mince couche sombre où tout pousse.
du fumier|Il a son jour, et il le mérite : c’était l’engrais des champs.
du salpêtre|On grattait les murs des caves pour en faire de la poudre à canon.
du fléau|Deux bâtons liés par une courroie, pour battre le blé tout l’hiver.
du granit|Quartz, feldspath et mica : la pierre de la Bretagne.
de l’argile|Elle donne la brique, la tuile et la faïence.
de l’ardoise|Elle se fend en feuilles minces. Celle d’Angers couvre bien des toits.
du grès|Du sable devenu pierre. La cathédrale de Strasbourg en est faite.
du lapin|Il vient d’Espagne, et les seigneurs l’élevaient dans des garennes.
du silex|Taillé, il coupe. Frappé, il fait l’étincelle des fusils de 1793.
de la marne|On l’étalait sur les champs trop acides.
de la pierre à chaux|Cuite au four, elle devient chaux, puis mortier.
du marbre|Un calcaire que la chaleur et la pression ont recristallisé.
du van|On y fait sauter le grain, et l’air emporte la paille légère.
de la pierre à plâtre|Celle de Montmartre a plâtré tout Paris.
du sel|Il conservait tout. Son impôt, la gabelle, venait d’être aboli.
du fer|On l’a d’abord pris aux météorites, avant de savoir le fondre.
du cuivre|Seul, il fait des chaudrons. Avec de l’étain, il devient bronze.
du chat|Il a gagné sa place à la ferme en gardant le grain des souris.
de l’étain|La vaisselle de ceux qui n’avaient pas d’argenterie.
du plomb|Les Romains en faisaient des tuyaux, et les plombiers lui doivent leur nom.
du zinc|Un métal encore rare en 1793. Il couvrira les toits de Paris.
du mercure|Le seul métal liquide à la température d’une pièce.
du crible|Il retient le bon grain et laisse passer la poussière.`],
['Pluviôse', 'le mois des pluies', `de la lauréole|Un petit daphné des bois qui fleurit au milieu de l’hiver.
de la mousse|Elle n’a ni fleurs ni vraies racines.
du fragon|Le petit houx. Ses baies rouges poussent au milieu de fausses feuilles.
du perce-neige|Il fleurit dès janvier, au besoin à travers la neige.
du taureau|Un seul suffit à tout un troupeau.
du laurier-thym|Il fleurit en hiver. C’est une viorne, malgré ses deux noms.
de l’amadouvier|On tirait de ce champignon l’amadou, qui prend feu à la moindre étincelle.
du mézéréon|Le bois-joli : des fleurs roses sur le bois nu, puis des baies mortelles.
du peuplier|On en planta beaucoup comme arbres de la Liberté.
de la cognée|La grande hache du bûcheron. On dit encore : jeter le manche après la cognée.
de l’ellébore|Les Anciens le croyaient capable de guérir la folie.
du brocoli|Un chou venu d’Italie, proche parent du chou-fleur.
du laurier|Il couronnait les vainqueurs avant de parfumer les sauces.
de l’avelinier|Un noisetier aux fruits plus gros, les avelines.
de la vache|Lait, beurre, fromage : la ferme tournait autour d’elle.
du buis|Son bois est si dense qu’il coule dans l’eau.
du lichen|Une algue et un champignon qui vivent ensemble.
de l’if|Il peut vivre plus de mille ans. Son bois faisait les meilleurs arcs.
de la pulmonaire|Ses fleurs s’ouvrent roses et deviennent bleues.
de la serpette|Le petit couteau courbe du vigneron.
du thlaspi|Ses fruits ronds et plats lui ont valu le nom de monnoyère.
de la thymèle|Le garou, un petit daphné du Midi aux baies rouges et toxiques.
du chiendent|Chaque morceau oublié dans la terre repart.
de la traînasse|Une renouée qui pousse sur les chemins, là où l’on marche.
du lièvre|Il naît les yeux ouverts, à même le sol.
de la guède|Le pastel. Ses feuilles donnaient le bleu avant l’arrivée de l’indigo.
du noisetier|Ses chatons s’ouvrent en plein hiver. Les sourciers y taillent leur baguette.
du cyclamen|On l’appelait pain de pourceau : les cochons aiment son tubercule.
de la chélidoine|Son suc orange passait pour brûler les verrues.
du traîneau|Pour sortir le bois de la forêt quand la neige tient.`],
['Ventôse', 'le mois des vents', `du tussilage|Il fleurit avant d’avoir une seule feuille.
du cornouiller|Son bois est si dur qu’on en faisait des lances.
du violier|L’ancien nom de la giroflée, qui a aussi son jour en messidor.
du troène|On le taille en haies. Ses baies noires sont pour les oiseaux.
du bouc|On le sent avant de le voir.
de l’asaret|Ses fleurs brunes se cachent au ras du sol, sous les feuilles.
de l’alaterne|Un nerprun toujours vert des garrigues.
de la violette|À Toulouse, on en fait des bonbons.
du marceau|Un saule dont les chatons nourrissent les premières abeilles.
de la bêche|L’outil du jardin, là où la charrue ne passe pas.
du narcisse|Dans le mythe, un garçon trop épris de son reflet.
de l’orme|On rendait la justice sous celui du village.
de la fumeterre|La fumée de la terre : son suc fait pleurer les yeux.
du vélar|L’herbe aux chantres : elle éclaircissait la voix.
de la chèvre|Elle mange ce que la vache laisse.
de l’épinard|Venu de Perse, il n’a jamais contenu autant de fer qu’on l’a dit.
du doronic|Une grande marguerite jaune, en fleur dès mars.
du mouron|Ses petites fleurs se ferment quand le temps se couvre.
du cerfeuil|On l’ajoute à la dernière minute : la cuisson éteint son goût d’anis.
du cordeau|Tendu entre deux piquets, il fait les rangs droits.
de la mandragore|Sa racine a presque forme humaine. On disait qu’elle criait.
du persil|La petite ciguë lui ressemble, et elle empoisonne.
du cochléaria|L’herbe aux cuillères, que les marins mangeaient contre le scorbut.
de la pâquerette|Elle se ferme le soir et se rouvre le matin.
du thon|Il ne s’arrête jamais de nager.
du pissenlit|Son nom prévient de ses effets.
de la sylvie|L’anémone des bois, en fleur avant que les arbres aient des feuilles.
du capillaire|Une petite fougère des vieux murs, aux tiges fines comme des cheveux.
du frêne|Son bois souple et solide fait les manches d’outils.
du plantoir|Un trou, un poireau.`],
['Germinal', 'le mois où tout germe', `de la primevère|Son nom annonce le printemps.
du platane|Son écorce tombe par plaques et laisse des taches claires.
de l’asperge|On la coupe avant qu’elle devienne un grand plumet vert.
de la tulipe|En Hollande, en 1637, un seul bulbe a pu valoir le prix d’une maison.
de la poule|Un enfant trouvé ce jour-là pouvait recevoir Poule pour nom de famille.
de la bette|La blette. On mange ses côtes et ses feuilles.
du bouleau|Son écorce blanche s’allume même humide.
de la jonquille|À Gérardmer, dans les Vosges, on lui fait une fête au printemps.
de l’aulne|Son bois ne pourrit pas sous l’eau. Une partie de Venise tient dessus.
du couvoir|Le coin tranquille où la poule couve ses œufs.
de la pervenche|Rousseau en revit une, trente ans après la première, et poussa un cri de joie.
du charme|Taillé serré, il fait les murs verts des jardins à la française.
de la morille|Délicieuse cuite, toxique crue.
du hêtre|Ses faînes donnaient de l’huile, et les cochons s’en régalaient.
de l’abeille|Une livre de miel demande des millions de fleurs.
de la laitue|En l’an II, on guillotina ce jour-là Fabre d’Églantine, l’auteur de tous ces noms.
du mélèze|Le seul conifère d’Europe à perdre ses aiguilles en hiver.
de la ciguë|Le poison que but Socrate.
du radis|Semé dru, il se croque trois ou quatre semaines plus tard.
de la ruche|Une cloche de paille, avant les caisses à cadres.
du gainier|L’arbre de Judée. Ses fleurs roses sortent à même le tronc.
de la romaine|Une laitue qui pousse debout.
du marronnier|Il vient des Balkans. Le premier de Paris fut planté en 1615.
de la roquette|Les Romains la croyaient aphrodisiaque.
du pigeon|Le colombier était un privilège de seigneur. La Révolution venait de l’abolir.
du lilas|Il est arrivé de Constantinople au seizième siècle.
de l’anémone|En grec, la fleur du vent.
de la pensée|Une violette cultivée pour ses grands pétales.
de la myrtille|Elle bleuit la langue, les doigts et les chemises.
du greffoir|Le couteau qui fait pousser un rameau sur un autre arbre.`],
['Floréal', 'le mois des fleurs', `de la rose|Elle ouvre le mois des fleurs.
du chêne|Un chêne de charpente a souvent plus de cent ans.
de la fougère|Ni fleurs ni graines : elle se sème par spores.
de l’aubépine|Elle fleurit blanc en mai, et ses épines gardent les haies.
du rossignol|Il chante aussi la nuit, surtout quand il cherche une compagne.
de l’ancolie|Cinq éperons recourbés gardent son nectar.
du muguet|Tout y est toxique, même l’eau du vase.
du champignon|Le chapeau n’en est que le fruit. Le reste vit sous terre, en filaments.
de l’hyacinthe|La jacinthe. Dans le mythe, elle naît du sang d’un ami d’Apollon.
du râteau|Il finit le travail de la bêche.
de la rhubarbe|On mange la tige. La feuille est toxique.
du sainfoin|Un foin si bon que son nom le dit.
du bâton-d’or|Une giroflée jaune à fleurs doubles.
du chamérisier|Un chèvrefeuille en buisson, dont les baies rouges vont par deux.
du ver à soie|Il ne mange que du mûrier et file près d’un kilomètre de soie.
de la consoude|On la disait capable de ressouder les os, et son nom vient de là.
de la pimprenelle|Ses feuilles ont un goût de concombre.
de la corbeille d’or|Un coussin jaune qui pousse entre les pierres des murets.
de l’arroche|On la cuisait comme l’épinard, avant l’épinard.
du sarcloir|Contre les mauvaises herbes, avant qu’elles montent en graine.
du statice|L’armérie, qui fait des pompons roses au bord des falaises.
de la fritillaire|Un damier de pétales en forme de cloche.
de la bourrache|Ses étoiles bleues se mangent en salade.
de la valériane|Elle endort les gens et excite les chats.
de la carpe|Les moines l’élevaient en étang pour les jours sans viande.
du fusain|Son bois, brûlé à l’étouffée, fait les crayons à dessin.
de la civette|L’autre nom de la ciboulette.
de la buglosse|En grec, la langue de bœuf. Ses feuilles sont aussi rêches.
du sénevé|Ses graines font la moutarde.
de la houlette|Le bâton du berger, avec un fer pour lancer une motte aux moutons.`],
['Prairial', 'le mois des prairies', `de la luzerne|Elle nourrit les bêtes et enrichit la terre où elle pousse.
de l’hémérocalle|Chaque fleur ne vit qu’un jour, mais la suivante est prête.
du trèfle|Trois feuilles, presque toujours.
de l’angélique|Confite au sucre, c’est la spécialité de Niort.
du canard|Il graisse ses plumes une à une pour rester au sec.
de la mélisse|Elle sent le citron et parfume l’eau des Carmes.
du fromental|Une grande graminée des prés à faucher.
du martagon|Un lis de montagne aux pétales roulés comme un turban.
du serpolet|Le thym sauvage, qui parfume les chemins secs.
de la faux|On fauchait à l’aube, quand l’herbe est encore mouillée.
de la fraise|Celle des bois. En 1793, la grosse fraise des jardins est une nouveauté.
de la bétoine|Au Moyen Âge, on la croyait bonne pour presque tout.
du pois|Le petit pois rendait folle la cour de Louis XIV.
de l’acacia|C’est un robinier. Le plus vieux de Paris fut planté vers 1601.
de la caille|On l’entend dans les blés sans presque jamais la voir.
de l’œillet|Il sent le clou de girofle.
du sureau|Fleurs en beignets, baies en gelée, tiges creuses en sifflets.
du pavot|Ses graines font une huile, sa capsule fait l’opium.
du tilleul|Lui aussi fut planté comme arbre de la Liberté. Ses fleurs aident à dormir.
de la fourche|Dans le Midi, on la taille d’une seule pièce dans un micocoulier.
du barbeau|Le bleuet des champs de blé.
de la camomille|En tisane après le repas, en rinçage pour les cheveux blonds.
du chèvrefeuille|Il s’enroule pour grimper et sent plus fort le soir.
du caille-lait|On le disait capable de faire cailler le lait.
de la tanche|Un poisson vert bronze qui passe l’hiver dans la vase.
du jasmin|À Grasse, on le cueille à l’aube pour en faire du parfum.
de la verveine|Une herbe sacrée chez les Romains. Celle des tisanes est une autre plante.
du thym|Plus le sol est sec et pauvre, plus il sent bon.
de la pivoine|En l’an III, Romme, le père du calendrier, se donna la mort ce jour-là.
du chariot|Pour rentrer le foin avant l’orage.`],
['Messidor', 'le mois des moissons', `du seigle|Le pain noir des terres pauvres.
de l’avoine|Le repas des chevaux.
de l’oignon|Il fait pleurer pour se défendre.
de la véronique|Quatre petits pétales bleus, qui tombent dès qu’on la cueille.
du mulet|Fils d’un âne et d’une jument, et presque toujours stérile.
du romarin|Il fleurit bleu une bonne partie de l’année, et les abeilles le savent.
du concombre|De l’eau à plus de neuf dixièmes.
de l’échalote|L’oignon des sauces fines.
de l’absinthe|Une armoise très amère, dont on tira la fée verte.
de la faucille|On coupait le blé poignée par poignée.
de la coriandre|Certains lui trouvent un goût de savon.
de l’artichaut|Un gros bouton de chardon, mangé avant qu’il fleurisse.
de la giroflée|Ses fleurs sentent le clou de girofle, et son nom vient de là.
de la lavande|On en glissait des sachets dans les armoires, contre les mites.
du chamois|Ses sabots s’écartent et s’accrochent au rocher.
du tabac|Jean Nicot en envoya à Catherine de Médicis pour ses migraines.
de la groseille|À Bar-le-Duc, on l’épépine à la plume d’oie.
de la gesse|Une cousine grimpante du pois. Le pois de senteur en est une.
de la cerise|Lucullus l’aurait rapportée à Rome d’une guerre en Asie.
du parc|L’enclos que l’on déplace chaque nuit : les moutons y dorment et fument le champ.
de la menthe|Frottez une feuille : l’odeur reste longtemps sur les doigts.
du cumin|Les Égyptiens en déposaient déjà dans les tombes.
du haricot|Il vient d’Amérique. Sans lui, pas de cassoulet.
de l’orcanète|Sa racine rouge colorait les pommades et les huiles.
de la pintade|Une poule d’Afrique qui donne l’alerte au moindre bruit.
de la sauge|En l’an II, le 14 juillet tombait ce jour-là. La sauge, elle, soignait tout.
de l’ail|Il parfume, il soigne et, dit-on, il éloigne les vampires.
de la vesce|Un fourrage grimpant aux petites fleurs violettes.
du blé|Messidor lui doit son nom : c’est le mois des moissons.
de la chalemie|Un hautbois de berger. De tous les outils, le seul qui fasse danser.`],
['Thermidor', 'le mois des chaleurs', `de l’épeautre|Un blé vêtu : le grain garde son enveloppe après le battage.
du bouillon-blanc|Ses feuilles de velours ont servi de mèches de lampe.
du melon|Un bon melon est lourd et sent déjà bon.
de l’ivraie|La mauvaise herbe des blés, qu’il faut séparer du bon grain.
du bélier|Ses cornes s’enroulent un peu plus chaque année.
de la prêle|Pleine de silice, elle récurait les casseroles.
de l’armoise|L’herbe de la Saint-Jean, que l’on portait en ceinture.
du carthame|Le safran des pauvres : ses fleurs colorent les étoffes et les plats.
de la mûre|En l’an II, Robespierre tomba le jour de la mûre.
de l’arrosoir|Le soir, au pied des plantes, sans mouiller les feuilles.
du panic|Un petit millet que l’on mangeait en bouillie.
de la salicorne|Elle pousse dans les marais salés. Ses cendres servaient à faire le verre.
de l’abricot|Il vient de Chine, mais son nom savant le dit d’Arménie.
du basilic|En grec, l’herbe royale.
de la brebis|C’est son lait qui fait le roquefort.
de la guimauve|Avant la confiserie, sa racine soignait la toux.
du lin|Chaque fleur ne dure qu’un matin. La toile, des années.
de l’amande|La douce se mange. L’amère contient du cyanure.
de la gentiane|Sa racine grossit pendant des années avant de finir en apéritif.
de l’écluse|Un escalier pour bateaux.
de la carline|Ce chardon se ferme avant la pluie. On le clouait aux portes.
du câprier|On cueille ses boutons avant qu’ils s’ouvrent : ce sont les câpres.
de la lentille|Dans la Bible, Ésaü vend son droit d’aînesse pour un plat de lentilles.
de l’aunée|Un grand soleil jaune, dont la racine soignait la toux.
de la loutre|Sous l’eau, elle ferme ses narines et ses oreilles.
du myrte|L’arbuste de Vénus. En Corse, on en fait une liqueur.
du colza|Son huile éclairait les lampes.
du lupin|Ses graines sont amères : on les trempe longtemps avant de les manger.
du coton|Un duvet qui pousse autour des graines.
du moulin|À vent ou à eau, il finit le travail commencé par la charrue.`],
['Fructidor', 'le mois des fruits', `de la prune|Séchée, elle devient pruneau.
du millet|La bouillie d’une bonne partie de l’Europe, avant le maïs.
du lycoperdon|La vesse-de-loup. Quand on appuie dessus, elle fume.
de l’escourgeon|Une orge semée à l’automne, la première moissonnée.
du saumon|Il revient pondre dans la rivière où il est né.
de la tubéreuse|Quelques tiges suffisent à parfumer une maison.
du sucrion|Encore l’escourgeon, sous un autre nom.
de l’apocyn|L’herbe à la ouate : ses graines s’envolent sous un duvet de soie.
de la réglisse|On mâche sa racine, sucrée et un peu amère.
de l’échelle|Pour les fruits du haut.
de la pastèque|Elle vient d’Afrique, et c’est surtout de l’eau.
du fenouil|Il sent l’anis du bulbe jusqu’aux graines.
de l’épine-vinette|On l’a arrachée partout : elle transmettait la rouille au blé.
de la noix|On la croyait bonne pour le cerveau, parce qu’elle lui ressemble.
de la truite|Elle ne vit que dans une eau fraîche et bien aérée.
du citron|On l’embarquait contre le scorbut.
de la cardère|Ses têtes crochues servaient à peigner le drap.
du nerprun|Ses baies donnaient un vert aux peintres.
du tagette|L’œillet d’Inde, qui vient du Mexique.
de la hotte|Un panier à bretelles, pour sortir le raisin des vignes.
de l’églantier|Le rosier sauvage. Fabre lui avait pris son nom d’auteur, Fabre d’Églantine.
de la noisette|L’écureuil en cache plus qu’il n’en retrouve.
du houblon|Il donne à la bière son amertume.
du sorgho|Une espèce nourrit l’Afrique, une autre fait des balais.
de l’écrevisse|Quand elle fuit, elle nage à reculons.
de la bigarade|L’orange amère : trop âpre à croquer, parfaite en marmelade.
de la verge-d’or|Elle fleurit quand l’été s’en va.
du maïs|On disait blé de Turquie. Il vient du Mexique.
du marron|Une grosse châtaigne d’un seul morceau, bonne à glacer.
du panier|L’année est finie, on rapporte la récolte.`],
['Jours complémentaires', 'cinq jours de fête, six les années sextiles', `de la Vertu|Fabre proposait un jour des Actions. Robespierre fit voter la Vertu.
du Génie|La fête des sciences, des arts et des inventions.
du Travail|La fête de l’industrie et des métiers.
de l’Opinion|Ce jour-là, chacun pouvait chansonner les élus et les fonctionnaires.
des Récompenses|L’année finissait par une remise de prix.
de la Révolution|Un jour de plus, une année sur quatre environ, avec des jeux nationaux.`],
];
const fin = t => t.replace(/ ([;?!»])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/« /g, '«\u202f');
const JOURS = MOIS.flatMap(([mois, , t], m) => t.split('\n').map((l, j) => {
  const [de, note] = l.split('|'), nom = de.replace(/^(du |de la |de l’|des )/, '');
  return { i: m * 30 + j, m, j: j + 1, mois, de, nom: nom[0].toUpperCase() + nom.slice(1), note: fin(note) };
}));
