// ============================================================
// DATA — tout le contenu du guide, structuré pour rendu + recherche
// ============================================================

const PL_DATA = [
  { fr:"Revenus / Chiffre d'affaires", ratios:[
    { name:"Croissance du CA", formula:"(Revenue_n − Revenue_n-1) / Revenue_n-1", desc:"Mesure la dynamique commerciale. Signal : >10%/an = croissance soutenue.", bench:["<0% déclin","0-5% maturité","5-15% croissance","15%+ hypercroissance"] },
    { name:"EV / Sales", formula:"Enterprise Value / Revenue", desc:"Valorisation de dernier recours — utilisé uniquement si la boîte n'est pas rentable (pas d'EBITDA ou Net Income positif).", bench:["<1x faible","1-3x normal","3-10x premium",">10x hypercroissance"] },
  ], en:"Revenue", star:3,
    delta:"FR : « Chiffre d'affaires » ou « CA ». US : « Revenue » ou « Net Sales » — même notion, terminologie différente.",
    body:`<p>La première ligne du compte de résultat. Tout ce que l'entreprise a facturé sur la période, avant toute déduction.</p>
    <p><strong>Point de vigilance :</strong> une vente facturée mais pas encore encaissée compte quand même comme revenu. C'est pour ça qu'une boîte peut afficher un résultat net positif et pourtant manquer de cash — si ses clients paient lentement.</p>` },

  { fr:"Coût des ventes", en:"COGS / Cost of Production", star:3,
    delta:"FR : « Coût des ventes » ou « Coût de production ». US : « COGS » (Cost of Goods Sold) — terme quasi universel en finance.",
    body:`<p>Coûts directement liés à la production : matières premières, main d'œuvre directe. Varie avec le volume vendu — contrairement aux charges opérationnelles (OpEx) qui restent fixes.</p>` },

  { fr:"Marge brute", ratios:[
    { name:"Marge brute", formula:"Gross Profit / Revenue", desc:"% du CA restant après les coûts directs. Mesure la qualité du business model — pricing power, avantage compétitif. Toujours comparer au sein du même secteur.", bench:["Royalties >70%","Pharma 60-80%","Retail 20-40%","Industriel 20-45%"] },
  ], en:"Gross Profit", star:3, milestone:true,
    delta:"FR : « Marge brute ». US : « Gross Profit » pour le montant, « Gross Margin » pour le ratio en %. Ne pas confondre avec « Profit Margin » qui désigne le ratio final (marge nette).",
    body:`<p><span class="card-formula-block">Gross Profit = Revenue − COGS</span></p>
    <p>Le pourcentage du chiffre d'affaires qui reste après avoir payé les coûts directs de production. Ce qui reste doit ensuite couvrir les charges opérationnelles (OpEx).</p>
    <div class="example-box"><span class="ex-label">Lecture sectorielle</span>Marge brute 97% = business royalties/licences (ex. GTT) — zéro coût de production physique. Marge brute 35-40% = industriel lourd (câblier, manufacturing). Comparer uniquement au sein du même secteur.</div>` },

  { fr:"Charges opérationnelles", en:"Operating Expenses (OpEx)", star:2,
    delta:"FR : « Charges d'exploitation ». US : « Operating Expenses » ou « OpEx ». Sur IBKR, le « Total Operating Expense » US GAAP inclut parfois le COGS — vérifier toujours ce qui est sommé.",
    body:`<p>Tout ce qui est entre la marge brute et l'EBIT : SG&A + R&D + D&A + éléments exceptionnels. Coûts pour faire tourner la boîte, indépendamment du volume vendu.</p>` },

  { fr:"Frais généraux", en:"SG&A — Selling, General & Administrative", star:2,
    delta:"FR : « Frais généraux » ou « Charges commerciales et administratives ». US : « SG&A », acronyme quasi systématique dans les rapports.",
    body:`<p>Tout ce qui fait tourner la boîte sans être lié à la production directe :</p>
    <ul><li>Salaires équipes sales, marketing, RH, finance, direction</li><li>Loyers bureaux, utilities</li><li>Publicité, frais de déplacement</li><li>Assurances</li></ul>
    <p>C'est une charge <strong>cash</strong> réelle — contrairement à la D&A.</p>` },

  { fr:"Recherche & Développement", en:"R&D", star:2,
    body:`<p>Charge opérationnelle au même niveau que SG&A. Certaines boîtes la séparent pour montrer l'effort d'investissement en innovation — un signal pour l'analyste : une boîte tech qui réduit sa R&D pour gonfler son EBIT à court terme envoie un signal négatif sur sa compétitivité future.</p>` },

  { fr:"Dotations aux amortissements", en:"D&A — Depreciation & Amortization", star:3,
    delta:"FR : « Dotations aux amortissements » regroupe corporel et incorporel. US distingue « Depreciation » (corporel) et « Amortization » (incorporel) même si les deux sont souvent fusionnés en « D&A ».",
    body:`<p>La "consommation" dans le temps d'un actif. <strong>Charge non-cash</strong> — elle réduit le résultat net comptable mais ne sort pas d'argent réel de la trésorerie.</p>
    <div class="grid-fork">
      <div class="fork-col"><h4>Depreciation</h4><p>Amortissement des actifs corporels — machines, bâtiments, véhicules. Une machine dure 10 ans → 1/10 passé en charge chaque année.</p></div>
      <div class="fork-col"><h4>Amortization</h4><p>Amortissement des actifs incorporels — brevets, licences, goodwill issu d'une acquisition. Même logique.</p></div>
    </div>
    <div class="example-box"><span class="ex-label">Mécanique complète — achat de 100k€ de matériel</span>
    Une dépense courante (fournitures, logiciel) passe directement en charge au P&L l'année de l'achat. Un actif (machine, brevet) va d'abord au bilan, puis se consomme progressivement via la D&A.<br><br>
    Année 1 : la trésorerie baisse de 100k€, mais le P&L ne voit que 10k€ de charge. C'est pour ça que les 3 documents existent ensemble : le <strong>P&L</strong> dit "j'ai passé 10k€ de charge" ; le <strong>Cash Flow</strong> dit "j'ai sorti 100k€ de cash (dans le CFI)" ; le <strong>Bilan</strong> dit "j'ai un actif de 90k€". Après l'année 1, l'actif diminue encore de 10k€ chaque année.</div>` },

  { fr:"Goodwill", en:"Goodwill", star:2,
    delta:"Même terme « Goodwill » utilisé en FR et en US — pas de traduction standard. Traitement comptable identique en IFRS (normes FR/UE) et US GAAP : non amorti, impairment test annuel.",
    body:`<p>Apparaît uniquement quand une entreprise en rachète une autre — le surplus payé au-dessus de la valeur comptable de la cible.</p>
    <div class="example-box"><span class="ex-label">Exemple concret</span>MSFT rachète une boîte qui vaut 100M€ sur le papier (actifs − dettes). Mais MSFT paie 160M€ parce qu'elle valorise la marque, les clients, la technologie. Les 60M€ de différence — c'est le goodwill.</div>
    <p>Non amorti en IFRS et US GAAP — testé chaque année via un <strong>impairment test</strong>. Si la boîte rachetée vaut moins que prévu, on déprécie directement (charge au P&L, souvent massive).</p>
    <div class="signal-row">
      <div class="signal signal-neg"><span class="signal-label">À se demander toujours</span>Est-ce qu'elle a fait des acquisitions ? À quel prix ? Le goodwill est-il justifié par la performance de ce qui a été racheté ? Goodwill / Total Actifs &gt;30% = bilan qui repose sur des paris d'acquisition passés.</div>
    </div>` },

  { fr:"Charges/produits exceptionnels", en:"Unusual Items (Income or Expense)", star:1,
    delta:"FR : « Éléments exceptionnels » ou « Charges/produits non récurrents ». US : « Unusual Items » ou « Non-Recurring Items ».",
    body:`<div class="grid-fork">
      <div class="fork-col"><h4>Unusual Expense</h4><p>Réduit le résultat net. Ex : restructuration, fermeture d'usine, procès perdu, impairment.</p></div>
      <div class="fork-col"><h4>Unusual Income</h4><p>Gonfle le résultat net. Ex : cession d'actif, procès gagné, plus-value sur vente de filiale.</p></div>
    </div>
    <p>Toujours non récurrent — à retraiter pour obtenir le résultat normalisé.</p>` },

  { fr:"Résultat opérationnel", ratios:[
    { name:"Marge EBITDA", formula:"EBITDA / Revenue", desc:"Efficacité opérationnelle avant amortissement. Base de l'EV/EBITDA. Neutralise les différences de politique d'amortissement entre boîtes.", bench:["Software >30%","Pharma 25-40%","Retail 5-12%","Industriel 10-20%"] },
    { name:"Marge opérationnelle", formula:"EBIT / Revenue", desc:"Efficacité opérationnelle pure, avant intérêts et impôts. Permet de comparer deux boîtes indépendamment de leur structure de capital.", bench:["Software 20-40%","Pharma 15-30%","Retail 2-8%","Industriel 8-15%"] },
    { name:"EV/EBITDA", formula:"Enterprise Value / EBITDA", desc:"Métrique de valorisation préférée des analystes buy-side — indépendante de la structure de capital et de la fiscalité. EV = Market Cap + Dette nette.", bench:["Software 20-40x","Pharma 15-25x","Industriel 8-15x","Énergie 6-12x"] },
    { name:"EV/EBIT", formula:"Enterprise Value / EBIT", desc:"Plus conservateur qu'EV/EBITDA — tient compte de l'amortissement. Préféré pour les boîtes capital-intensives.", bench:["Software 25-50x","Industriel 12-20x","Énergie 8-15x"] },
    { name:"Interest Coverage", formula:"EBIT / Interest Expense", desc:"Nombre de fois que la boîte peut couvrir ses charges d'intérêts. Métrique clé des agences de notation. Covenant bancaire souvent fixé à >3x.", bench:["<1.5x danger","1.5-3x limite","3-5x confortable",">5x très solide"] },
    { name:"ROCE", formula:"EBIT / (Total Assets − Current Liabilities)", desc:"Rentabilité du capital réellement investi. Préféré de Buffett. ROCE > WACC = création de valeur.", bench:["Toujours comparer au WACC","<WACC destruction de valeur",">WACC création de valeur"] },
  ], en:"EBIT / Operating Income", star:3, milestone:true,
    delta:"FR : « Résultat opérationnel » ou « Résultat d'exploitation ». US : « EBIT » (Earnings Before Interest & Taxes) ou « Operating Income » — les deux coexistent dans les rapports US.",
    body:`<p><span class="card-formula-block">EBIT = Revenue − COGS − SG&amp;A − R&amp;D − D&amp;A − Unusual Items</span></p><p>Soit aussi : <span class="card-formula">Gross Profit − (SG&amp;A + R&amp;D + D&amp;A + Unusual Items)</span></p>
    <p>Indépendance de la structure du capital et avant impôt. Résultat pur de l'activité — ce que la boîte génère avant toute décision financière (endettement) et avant l'État (impôts).</p>
    <div class="example-box"><span class="ex-label">EBITDA</span><span class="card-formula">EBITDA = EBIT + D&A</span><br>On réintègre la D&A pour se rapprocher du cash généré par l'opérationnel — neutralise les différences de politique d'amortissement entre boîtes. Base de l'EV/EBITDA.</div>` },,

  { fr:"EBITDA", en:"EBITDA (calcul dérivé)", star:3, derived:true,
    delta:"FR : « EBITDA » est identique en US et FR — l'acronyme anglais est universel. Parfois appelé « EBE » (Excédent Brut d'Exploitation) dans les rapports FR mais c'est une notion légèrement différente (exclut certaines charges).",
    body:`<p><span class="card-formula-block">EBITDA = EBIT + D&A</span></p>
    <p>Ce n'est <strong>pas une ligne comptable officielle</strong> — c'est un calcul que tu fais à partir des lignes du P&L. On réintègre la D&A dans l'EBIT pour neutraliser l'effet des politiques d'amortissement entre boîtes.</p>
    <p>Base de la valorisation par <strong>EV/EBITDA</strong>. Permet de comparer deux boîtes indépendamment de leurs choix comptables d'amortissement.</p>
    <div class="signal-row"><div class="signal signal-neg"><span class="signal-label">Limite importante</span>L'EBITDA ignore le capex — une boîte qui dépense massivement pour renouveler ses actifs peut afficher un EBITDA élevé mais un FCF faible. Warren Buffett : "EBITDA is not earnings, interest, taxes and depreciation — those are real costs."</div></div>` },

  { fr:"Résultat financier net", en:"Net Interest Income/Expense", star:2,
    delta:"FR : « Résultat financier » ou « Charges financières nettes ». US : « Net Interest Income/Expense » — IBKR l'affiche parfois en deux lignes séparées (Non-Operating / Operating).",
    body:`<p><strong>Négatif</strong> → la boîte paie plus d'intérêts qu'elle n'en reçoit (boîte endettée).<br><strong>Positif</strong> → la boîte reçoit plus d'intérêts qu'elle n'en paie (cash net positif, créancière nette).</p>
    <p>Cette ligne te dit immédiatement le profil financier d'une boîte — créancière nette ou débitrice nette.</p>` },

  { fr:"Résultat avant impôt", en:"EBT / Net Income Before Taxes", star:2, milestone:true,
    delta:"FR : « Résultat avant impôt » (RAI). US : « EBT » (Earnings Before Tax) ou « Net Income before Tax » — IBKR utilise « Net Income bf/Tax ».",
    body:`<p><span class="card-formula-block">EBT = Revenue − COGS − SG&A − R&D − D&A − Unusual Items ± Net Interest</span></p><p>Soit aussi : <span class="card-formula">EBIT ± Net Interest Income/Expense</span></p>` },

  { fr:"Impôt sur les sociétés", en:"Income Tax Expense / Provision for Income Taxes", star:2,
    delta:"FR : « Impôt sur les sociétés » (IS), taux ~25%. US : « Income Tax Expense » ou « Provision for Income Taxes » (le mot « provision » n'indique pas une incertitude ici, juste le terme standard US GAAP), taux fédéral ~21% mais effective tax rate ~25-27% avec les taxes d'état.",
    body:`<p>FR : taux IS ~25%. US : ~21% fédéral, mais effective tax rate souvent ~25-27% avec les taxes d'état.</p>` },

  { fr:"Résultat net", ratios:[
    { name:"Marge nette", formula:"Net Income / Revenue", desc:"Ce qui reste pour les actionnaires après tout. Moins utile pour comparer deux boîtes car intègre la structure de capital.", bench:["Software 20-35%","Pharma 15-25%","Retail 1-5%","Industriel 5-12%"] },
    { name:"P/E", formula:"Cours / EPS dilué = Market Cap / Net Income", desc:"Combien le marché paie pour 1€ de bénéfice. Toujours utiliser l'EPS dilué normalisé. P/E Forward = basé sur les estimations analystes (plus pertinent).", bench:["Tech 25-40x","Industriel 15-25x","Énergie 10-20x","Banques 8-15x"] },
    { name:"ROE", formula:"Net Income / Total Equity", desc:"Retour pour les actionnaires. Comparer au Cost of Equity (CAPM) : ROE > Ke = création de valeur. Décomposer avec DuPont si élevé pour savoir d'où vient le ROE.", bench:["<10% faible","10-15% correct","15-20% bon",">20% excellent"] },
    { name:"ROA", formula:"Net Income / Total Assets", desc:"Rendement sur tous les actifs, indépendamment de la structure de capital. L'écart ROE − ROA mesure l'effet de levier.", bench:["<5% faible","5-10% correct","10-15% bon",">15% excellent"] },
    { name:"FCF Conversion", formula:"FCF / Net Income", desc:"Part du résultat net qui se transforme en cash réel. Valide la qualité des bénéfices comptables.", bench:[">100% exceptionnel","80-100% excellent","60-80% correct","<60% préoccupant"] },
  ], en:"Net Income After Taxes", star:3, milestone:true,
    delta:"FR : « Résultat net ». US : « Net Income », « Net Income After Taxes », ou « Net Earnings » — tous synonymes.",
    body:`<p><span class="card-formula-block">Net Income = Revenue − COGS − SG&A − R&D − D&A − Unusual Items ± Net Interest − Income Tax</span></p><p>Un <strong>profit comptable</strong>, pas du cash réel — il intègre des charges non-cash et des décalages temporels.</p>
    <div class="grid-fork">
      <div class="fork-col"><h4>Ce qu'il te dit</h4><p>Profitable sur le papier · base de l'EPS (donc du P/E) · point de départ du cash flow opérationnel</p></div>
      <div class="fork-col"><h4>Ce qu'il ne te dit pas</h4><p>Génère-t-elle vraiment du cash ? Peut-elle payer ses dettes ? Investit-elle suffisamment ?</p></div>
    </div>
    <div class="signal-row"><div class="signal signal-neg"><span class="signal-label">Le piège classique</span>Une boîte peut avoir un résultat net positif et faire faillite — si ses clients ne paient pas, si elle a trop de dette, si son capex dépasse sa génération de cash. Une startup en forte croissance facture beaucoup mais encaisse lentement → résultat net positif, trésorerie qui s'assèche → faillite.</div></div>` },

  { fr:"Intérêts minoritaires", en:"Minority Interest (P&L)", star:1,
    delta:"FR : « Intérêts minoritaires » ou « Part des minoritaires ». US : « Minority Interest » ou « Non-Controlling Interest (NCI) » — NCI est le terme privilégié dans les rapports US GAAP récents.",
    body:`<p>La part du résultat d'une filiale qui n'appartient pas à la maison mère.</p>
    <div class="example-box"><span class="ex-label">Exemple</span>GTT détient 80% d'une filiale qui fait 1M€ de résultat. GTT consolide 100% (1M€) dans son P&L, mais 0,2M€ appartiennent aux 20% d'actionnaires extérieurs — c'est ce Minority Interest qu'on soustrait à la fin.</p>` },

  { fr:"EPS / BPA", ratios:[
    { name:"P/E", formula:"Cours / EPS dilué", desc:"La version par action du P/E. Toujours utiliser le diluted EPS normalisé — pas l'EPS affecté par des éléments exceptionnels.", bench:["Tech 25-40x","Industriel 15-25x","Énergie 10-20x","Banques 8-15x"] },
    { name:"PEG", formula:"P/E / Taux de croissance bénéfices", desc:"Corrige le P/E pour la croissance. Un P/E élevé peut être justifié si la croissance est forte.", bench:["<1 sous-évalué","~1 juste prix",">2 cher"] },
    { name:"P/FCF & FCF Yield", formula:"Market Cap / FCF · FCF Yield = FCF / Market Cap", desc:"Le ratio le plus honnête — basé sur le cash réel. FCF Yield à comparer au taux sans risque.", bench:["Yield >8% sous-évalué","4-8% raisonnable","2-4% prime croissance","<2% très cher"] },
  ], en:"Earnings Per Share — basique et dilué", star:3,
    delta:"FR : « Résultat par action » (RPA) ou « BPA » (Bénéfice Par Action). US : « EPS » (Earnings Per Share) — l'acronyme EPS est utilisé universellement, y compris dans les rapports FR à destination d'investisseurs internationaux.",
    body:`<p><span class="card-formula">EPS = Net Income / Shares Outstanding</span></p>
    <p><span class="card-formula">Diluted EPS = Diluted Net Income / Diluted Shares Outstanding</span></p>
    <p>On ramène le résultat net à une seule action pour pouvoir comparer et calculer le P/E.</p>
    <div class="example-box"><span class="ex-label">Qu'est-ce que la dilution ?</span>Une boîte accorde des stock-options à ses salariés — le droit d'acheter des actions à prix fixe dans le futur. Si exercées, plus d'actions seront en circulation, diluant chaque actionnaire existant.</div>
    <p>Le diluted EPS est <strong>toujours inférieur ou égal</strong> au basic — plus conservateur et plus honnête. Règle d'or : toujours utiliser le diluted pour les calculs de valorisation (P/E).</p>` },
];

const BS_ASSETS = [
  { group:"Current Assets", items:[
    { fr:"Trésorerie", en:"Cash", star:3, delta:"FR : « Trésorerie » ou « Disponibilités ». US : « Cash ».", body:`<p>Espèces et dépôts bancaires disponibles immédiatement. C'est le cash que la boîte possède — donc un actif.</p>` },
    { fr:"Quasi-cash", en:"Cash & Equivalents", star:2, delta:"FR : « Équivalents de trésorerie ». US : « Cash Equivalents ».", body:`<p>Placements très court terme, quasi liquides en quelques heures : fonds monétaires, bons du Trésor &lt;3 mois, dépôts à court terme.</p>` },
    { fr:"Placements court terme", en:"Short Term Investments", star:1, body:`<p>Placements un peu moins liquides, horizon 3-12 mois. Obligations courtes, actions cotées.</p>` },
    { fr:"Total trésorerie", en:"Cash And Equivalents (Total)", star:3, total:true, body:`<p>Somme de Cash + Cash &amp; Equivalents + Short Term Investments — c'est cette ligne totale qu'on regarde en analyse, et qui est mise à jour par le Net Change in Cash du cash flow.</p>` },
    { fr:"Créances clients", ratios:[
    { name:"DSO", formula:"Accounts Receivable / (Revenue / 365)", desc:"Jours moyens pour encaisser les créances. DSO qui monte = clients qui paient plus lentement, risque de liquidité.", bench:["<30j excellent","30-60j normal","60-90j à surveiller",">90j élevé"] },
  ], en:"Accounts Receivable, Net", star:3, delta:"FR : « Créances clients » ou « Clients ». US : « Accounts Receivable » (AR) — terme universel en analyse financière internationale.", body:`<p>Ventes facturées non encore encaissées. Si trop élevé → besoin de cash pour financer le cycle opérationnel.</p>
      <p><span class="card-formula">BFR = Stocks + Créances clients − Dettes fournisseurs</span></p>
      <p>Plus le BFR est élevé, plus il faut de cash. Une boîte profitable peut manquer de cash si ses clients paient lentement et ses fournisseurs veulent être payés vite.</p>
      <div class="example-box"><span class="ex-label">Cas Micron</span>15,4Mds$ de créances clients sur un revenu trimestriel — massif. Raisons : carnet plein (NVIDIA, hyperscalers commandent du HBM/DRAM en masse), clients très puissants qui dictent les conditions de paiement (60-90j), et croissance explosive (Receivables +202% YoY). <strong>Signal analyste :</strong> vérifier si les créances croissent plus vite que le revenue — sinon risque de reconnaissance de revenu trop précoce.</div>` },
    { fr:"Total des créances", en:"Total Receivables, Net", star:1, total:true, body:`<p>Accounts Receivable + autres créances (TVA à récupérer, avances versées à des fournisseurs, créances fiscales), net des provisions pour créances douteuses.</p>` },
    { fr:"Stocks", ratios:[
    { name:"DIO", formula:"Inventory / (COGS / 365)", desc:"Jours moyens avant qu'un stock soit vendu. DIO qui monte = ventes qui ralentissent ou surproduction.", bench:["<30j excellent","30-60j normal","60-90j acceptable",">90j élevé"] },
  ], en:"Inventory", star:2, delta:"FR : « Stocks ». US : « Inventory ». Norme de valorisation différente : FIFO obligatoire en IFRS (donc FR), LIFO autorisé uniquement en US GAAP — peut fausser les comparaisons FR/US.", body:`<p>Biens détenus en vue d'être vendus ou utilisés en production. Trois catégories : matières premières (Raw Materials), en-cours (Work In Progress), produits finis (Finished Goods).</p>
      <p>Valorisé en FIFO en IFRS et majoritairement en US GAAP — le LIFO est possible uniquement en US GAAP, ce qui peut fausser les comparaisons internationales.</p>
      <p>Ratio clé : <span class="card-formula">DIO = Inventory / (COGS/365)</span> — plus c'est court, mieux c'est.</p>` },
    { fr:"Charges constatées d'avance", en:"Prepaid Expenses", star:1, delta:"FR : « Charges constatées d'avance » (CCA). US : « Prepaid Expenses ».", body:`<p>Le cash est sorti mais le service n'est pas encore consommé. C'est un actif — la boîte a un droit à recevoir un service futur. Ex : assurance annuelle payée en janvier, loyer d'avance, licence logiciel annuelle.</p>` },
    { fr:"Autres actifs courants", en:"Other Current Assets, Total", star:1, body:`<p>Fourre-tout — créances fiscales diverses, dépôts de garantie court terme. À analyser dans les notes annexes si significatif.</p>` },
    { fr:"Total actifs courants", ratios:[
    { name:"Current Ratio", formula:"Current Assets / Current Liabilities", desc:"Capacité à couvrir les dettes court terme avec les actifs court terme.", bench:["<1 danger","1-1.5 limite","1.5-3 confortable",">3 capital mal alloué"] },
    { name:"Quick Ratio", formula:"(Current Assets − Inventory) / Current Liabilities", desc:"Version conservatrice — exclut les stocks. Préféré quand les stocks sont peu liquides.", bench:["<1 danger","1-1.5 limite",">1.5 confortable"] },
  ], en:"Total Current Assets", star:2, total:true, body:`<p><span class="card-formula">= Cash & Equivalents + Receivables + Inventory + Prepaid Expenses + Other Current Assets</span></p>` },
  ]},
  { group:"Non-Current Assets", items:[
    { fr:"Immobilisations corporelles", en:"PP&E, Net", star:3, delta:"FR : « Immobilisations corporelles ». US : « PP&E » (Property, Plant & Equipment) — acronyme quasi systématique.", body:`<p>Actifs physiques durables détenus plus d'un an, enregistrés au coût d'acquisition. Exception : les terrains ne s'amortissent pas (durée de vie illimitée). Tous les autres s'amortissent via la D&A.</p>
      <p><span class="card-formula">PP&E Net = PP&E Gross − Accumulated Depreciation</span></p>` },
    { fr:"Amortissements cumulés", en:"Accumulated Depreciation", star:2, delta:"FR : « Amortissements cumulés ». US : « Accumulated Depreciation ».", body:`<p>Compte qui ne fait qu'augmenter chaque année — il accumule toutes les dépréciations passées. Toujours négatif au bilan, il vient réduire la valeur brute du PP&E.</p>` },
    { fr:"Goodwill net", en:"Goodwill, Net", star:2, body:`<p>Non amorti en IFRS et US GAAP — testé chaque année via un impairment test. Si la performance de la filiale déçoit → dépréciation directe au P&L (charge non-cash).</p>
      <div class="signal-row"><div class="signal signal-neg"><span class="signal-label">Signal analyste</span>Goodwill / Total Actifs &gt;30% = bilan qui repose massivement sur des paris d'acquisition passés.</div></div>` },
    { fr:"Immobilisations incorporelles nettes", en:"Intangibles, Net", star:2, delta:"FR : « Immobilisations incorporelles ». US : « Intangible Assets » ou « Intangibles ».", body:`<p>Actifs incorporels identifiables et séparables — brevets, marques, licences, technologies, bases clients. Issus d'acquisitions ou développés en interne. Amortis via la D&A. Contrairement au goodwill, peuvent être cédés séparément.</p>` },
    { fr:"Participations long terme", en:"Long Term Investments", star:1, body:`<p>Prises de participation dans d'autres sociétés détenues sur le long terme.</p>
      <p>Traitement comptable selon le niveau de détention :</p>
      <ul><li>&lt;20% → valeur de marché (investissement financier)</li><li>20-50% → mise en équivalence (quote-part du résultat intégrée au P&L)</li><li>&gt;50% → consolidation intégrale</li></ul>
      <div class="signal-row"><div class="signal signal-pos"><span class="signal-label">Signal analyste</span>Des participations importantes peuvent cacher de la valeur non reflétée dans le cours.</div></div>` },
    { fr:"Créances long terme", en:"Note Receivable, Long Term", star:1, body:`<p>Prêts accordés par la boîte à des tiers (filiales, partenaires, clients) remboursables sur plus d'un an.</p>
      <div class="signal-row"><div class="signal signal-neg"><span class="signal-label">Signal analyste</span>Montant élevé peut indiquer que la boîte finance ses clients ou partenaires — risque de crédit à surveiller.</div></div>` },
    { fr:"Autres actifs long terme", en:"Other Long Term Assets, Total", star:1, body:`<p>Fourre-tout — dépôts de garantie long terme, actifs fiscaux différés, droits d'utilisation d'actifs (leasing), autres actifs non courants.</p>` },
    { fr:"Total des actifs", ratios:[
    { name:"ROA", formula:"Net Income / Total Assets", desc:"Rendement sur tous les actifs. Utile pour comparer l'efficacité d'utilisation des actifs entre boîtes du même secteur.", bench:["<5% faible","5-10% correct","10-15% bon",">15% excellent"] },
    { name:"Asset Turnover", formula:"Revenue / Total Assets", desc:"Efficacité d'utilisation des actifs pour générer du CA. Composante du DuPont (ROE = Marge × Asset Turnover × Levier).", bench:["<0.5x asset-heavy","0.5-1x normal","1-2x efficace",">2x asset-light"] },
  ], en:"Total Assets", star:3, total:true, body:`<p><span class="card-formula">= Current Assets + Non-Current Assets</span></p>
      <p>Sert de base à de nombreux ratios : ROA, Asset Turnover.</p>` },
  ]}
];

const BS_LIAB = [
  { group:"Current Liabilities", items:[
    { fr:"Dettes fournisseurs", ratios:[
    { name:"DPO", formula:"Accounts Payable / (COGS / 365)", desc:"Jours moyens pour payer les fournisseurs. DPO élevé = bon pouvoir de négociation, finance le cycle opérationnel gratuitement.", bench:["<30j faible pouvoir","30-60j normal","60-90j bon",">90j très fort"] },
    { name:"Cash Conversion Cycle", formula:"DSO + DIO − DPO", desc:"Jours entre le décaissement cash et l'encaissement cash. CCC négatif = business qui se finance tout seul (Amazon, Zara).", bench:["Négatif = Graal","<30j très efficace","30-60j normal",">90j BFR lourd"] },
  ], en:"Accounts Payable", star:3, delta:"FR : « Dettes fournisseurs » ou « Fournisseurs ». US : « Accounts Payable » (AP).", body:`<p>Ce que la boîte doit à ses fournisseurs pour des achats reçus mais non encore payés. Le miroir des Accounts Receivable, côté passif.</p>
      <p>Plus on négocie des délais de paiement longs avec les fournisseurs, plus l'Accounts Payable est élevé — et moins on a besoin de cash pour financer le cycle opérationnel.</p>
      <p>Ratio clé : <span class="card-formula">DPO = Accounts Payable / (COGS/365)</span></p>` },
    { fr:"Charges à payer", en:"Accrued Expenses", star:2, delta:"FR : « Charges à payer » ou « Charges constatées ». US : « Accrued Expenses » ou « Accrued Liabilities ».", body:`<p>La charge existe déjà économiquement mais la facture n'est pas encore parvenue. Différence avec Accounts Payable : pas de facture reçue, dette estimée.</p>
      <ul><li>Salaires de décembre payés en janvier — à fin décembre la charge existe mais le virement n'est pas parti</li><li>Intérêts sur dette courus mais pas encore dus</li><li>Impôts estimés pas encore payés</li><li>Congés payés accumulés par les salariés</li></ul>` },
    { fr:"Part court terme de la dette LT", en:"Current Portion of LT Debt / Capital Leases", star:2, body:`<p>Fraction de la dette long terme remboursable dans moins de 12 mois — même emprunt que la LT Debt, juste reclassé en courant selon l'échéance. Capital Leases = obligations de leasing financier assimilées à de la dette.</p>
      <div class="signal-row"><div class="signal signal-neg"><span class="signal-label">Signal analyste</span>Augmentation forte = mur de dette à court terme, risque de liquidité — toujours croiser avec le cash disponible.</div></div>` },
    { fr:"Autres dettes courantes", en:"Other Current Liabilities, Total", star:1, body:`<p>Fourre-tout — avances clients reçues, TVA collectée à reverser, dettes sociales diverses, produits constatés d'avance.</p>` },
    { fr:"Total dettes courantes", en:"Total Current Liabilities", star:2, total:true, body:`<p><span class="card-formula">= Accounts Payable + Accrued Expenses + Current Portion LT Debt + Other Current Liabilities</span></p>` },
  ]},
  { group:"Non-Current Liabilities", items:[
    { fr:"Dette long terme", ratios:[
    { name:"Debt / EBITDA", formula:"Dette financière totale / EBITDA", desc:"Combien d'années d'EBITDA pour rembourser toute la dette. Métrique préférée des agences de notation.", bench:["<1x très faible","1-2x confortable","2-3x modéré","3-4x élevé",">4x danger"] },
    { name:"Net Debt / Equity", formula:"(Dette totale − Cash) / Total Equity", desc:"Version réaliste du levier — soustrait le cash disponible. Négatif = créancier net.", bench:["Négatif excellent","0-0.5x faible","0.5-1x modéré",">2x dangereux"] },
    { name:"Interest Coverage", formula:"EBIT / Interest Expense", desc:"Capacité à couvrir les intérêts. Covenant bancaire souvent >3x.", bench:["<1.5x danger","1.5-3x limite","3-5x confortable",">5x solide"] },
  ], en:"Long Term Debt", star:3, delta:"FR : « Dette à long terme » ou « Emprunts ». US : « Long Term Debt » (LTD).", body:`<p>Emprunts et obligations remboursables au-delà de 12 mois. Complément de la Current Portion — ensemble ils forment la dette financière totale.</p>
      <div class="example-box"><span class="ex-label">Exemple GTT</span>88,4M€ LT + 40,3M€ Current = 128,7M€ de dette totale. À mettre en perspective avec le cash (346,9M€) → dette nette négative, GTT est créancière nette.</div>` },
    { fr:"Dette LT totale", en:"Total Long Term Debt", star:1, body:`<p>Même chose, juste le total consolidé si plusieurs lignes de dette.</p>` },
    { fr:"Dette totale", en:"Total Debt", star:2, body:`<p><span class="card-formula">= Current Debt + Long Term Debt</span></p>` },
    { fr:"Impôts différés passifs", en:"Deferred Income Tax", star:2, delta:"FR : « Impôts différés passifs ». US : « Deferred Income Tax » ou « Deferred Tax Liabilities ».", body:`<p>Décalage temporaire entre comptabilité et fiscalité — impôts qui seront dus dans le futur car moins payés aujourd'hui. Ex : amortissement accéléré fiscal vs linéaire comptable.</p>
      <p>Non-cash à court terme mais dette réelle à long terme.</p>
      <div class="signal-row"><div class="signal signal-neg"><span class="signal-label">Signal analyste</span>Montant élevé = la boîte a bénéficié d'avantages fiscaux temporaires qui se retourneront. Souvent lié à une acquisition récente avec amortissement accéléré sur les actifs repris.</div></div>` },
    { fr:"Autres dettes long terme", en:"Other Liabilities, Total", star:1, body:`<p>Fourre-tout des passifs long terme.</p>` },
    { fr:"Intérêts minoritaires (passif)", en:"Minority Interest (Balance Sheet)", star:1, delta:"FR : « Intérêts minoritaires ». US : « Minority Interest » ou « Non-Controlling Interest (NCI) ».", body:`<p>Part des capitaux propres d'une filiale consolidée appartenant aux actionnaires minoritaires.</p>` },
    { fr:"Total des passifs", en:"Total Liabilities", star:2, total:true, body:`<p><span class="card-formula">= Current Liabilities + Non-Current Liabilities</span></p>` },
  ]},
  { group:"Equity", items:[
    { fr:"Capital social", en:"Common Stock, Total", star:1, delta:"FR : « Capital social ». US : « Common Stock » ou « Share Capital ».", body:`<p>Ce que les actionnaires ont apporté à l'origine. Souvent très faible car le nominal est fixé arbitrairement (quelques centimes par action). Ne reflète pas la valeur de marché.</p>` },
    { fr:"Prime d'émission", en:"Additional Paid-In Capital (APIC)", star:1, delta:"FR : « Prime d'émission » ou « Prime d'apport ». US : « Additional Paid-In Capital » (APIC) — acronyme quasi systématique.", body:`<p>Différence entre le prix d'émission des actions et leur valeur nominale. Représente ce que les actionnaires ont payé en plus du nominal — lors de l'IPO, des augmentations de capital, ou de l'exercice de stock-options.</p>` },
    { fr:"Résultats reportés", en:"Retained Earnings (Accumulated Deficit)", star:3, delta:"FR : « Résultats reportés » ou « Report à nouveau ». US : « Retained Earnings » — si négatif, US affiche « Accumulated Deficit ».", body:`<p><span class="card-formula">Retained Earnings_t = Retained Earnings_t-1 + Net Income − Dividendes − Buybacks</span></p>
      <p>Profits cumulés non distribués depuis la création. <strong>≠ Cash</strong> — ils sont investis dans des actifs, du BFR, des acquisitions. C'est le pont direct avec le P&L : le Net Income de l'année vient s'ajouter aux Retained Earnings.</p>` },
    { fr:"Actions propres", en:"Treasury Stock", star:2, delta:"FR : « Actions propres » ou « Auto-détention ». US : « Treasury Stock ».", body:`<p>Actions rachetées par la boîte sur le marché (buyback). Toujours négatif dans l'Equity — représente du cash sorti pour racheter des actions.</p>
      <div class="signal-row"><div class="signal signal-pos"><span class="signal-label">Les effets du buyback</span>Cash diminue à l'actif · Treasury Stock augmente (en négatif) · nombre d'actions en circulation diminue → EPS augmente mécaniquement · cours soutenu.</div></div>` },
    { fr:"Autres éléments des KP", en:"Other Equity, Total", star:1, body:`<p>Fourre-tout des ajustements directs en Equity sans passage par le P&L — écarts de conversion devises (filiales étrangères), gains/pertes latents sur instruments financiers, ajustements actuariels retraites.</p>` },
    { fr:"Total des capitaux propres", ratios:[
    { name:"ROE", formula:"Net Income / Total Equity", desc:"Retour sur capitaux propres. Comparer au Cost of Equity. Décomposer avec DuPont : ROE = Marge nette × Asset Turnover × Levier.", bench:["<10% faible","10-15% correct","15-20% bon",">20% excellent"] },
    { name:"Price / Book", formula:"Cours / (Total Equity / Nb actions)", desc:"Combien le marché paie au-dessus de la valeur comptable. Justifié si ROE > Ke durablement.", bench:["<1x sous-évalué","1-3x normal","3-10x premium",">10x exceptionnel"] },
    { name:"Debt / Equity", formula:"Dette totale / Total Equity", desc:"Mesure le levier financier brut.", bench:["<0.5x faible","0.5-1x modéré","1-2x élevé",">2x dangereux"] },
    { name:"ROCE", formula:"EBIT / Capital Employed", desc:"Capital Employed = Total Assets − Current Liabilities. Rentabilité du capital réellement investi.", bench:["Toujours > WACC pour créer de la valeur"] },
  ], en:"Total Equity", star:3, total:true, delta:"FR : « Capitaux propres » ou « Total des capitaux propres ». US : « Total Equity » ou « Shareholders' Equity ».", body:`<p><span class="card-formula">= Assets − Liabilities</span></p>
      <p>Ce qui appartient aux actionnaires — la valeur nette comptable de la boîte.</p>
      <p><span class="card-formula">= Common Stock + APIC + Retained Earnings − Treasury Stock ± Other Equity</span></p>` },
  ]}
];

const CF_DATA = [
  { group:"Cash Flow from Operations (CFO)", items:[
    { fr:"Net Income", en:"Starting Line — CFO", entry:true, star:2, body:`<p>Le CFO part du <strong>résultat net comptable</strong>, puis le retraite pour annuler les effets non-cash et les décalages de BFR. C'est la méthode indirecte, la plus utilisée en pratique.</p>` },
    { fr:"Dotations aux amortissements", en:"Depreciation & Depletion", star:3, delta:"FR : « Dotations aux amortissements » (dans le CFO). US : « Depreciation & Depletion » ou simplement « D&A ».", body:`<p>On réintègre la D&A car c'est une charge non-cash — elle n'affecte pas les entrées de cash. Négative au P&L, elle est <strong>ajoutée</strong> au CFO pour neutraliser cet effet.</p>` },
    { fr:"Éléments non-cash", en:"Non-Cash Items", star:2, body:`<p>Fourre-tout des ajustements non-cash hors D&A — stock-options, impairments, provisions, gains/pertes latents. Tous réintégrés dans le CFO pour neutraliser leur impact sur le Net Income.</p>` },
    { fr:"Impôts décaissés", en:"Cash Taxes Paid, Supplemental", star:1, body:`<p>Le montant d'impôts réellement décaissé dans la période. Peut différer de la "Provision for Income Taxes" du P&L à cause du Deferred Tax.</p>` },
    { fr:"Intérêts décaissés", en:"Cash Interest Paid, Supplemental", star:1, body:`<p>Informations complémentaires — montant réellement décaissé pour les intérêts. Permet de vérifier la cohérence avec le P&L.</p>` },
    { fr:"Variation du BFR", en:"Changes in Working Capital", star:3, delta:"FR : « Variation du BFR ». US : « Changes in Working Capital » (souvent abrégé « Changes in WC »).", body:`<p><span class="card-formula">BFR = Stocks + Créances clients − Dettes fournisseurs</span></p>
      <p>Quand le BFR <strong>augmente</strong> → il consomme du cash → <strong>négatif</strong> dans le CFO. Quand le BFR <strong>diminue</strong> → il libère du cash → <strong>positif</strong> dans le CFO. Pont direct entre le bilan et le cash flow.</p>` },
    { fr:"Cash from Operations (CFO)", en:"Cash from Operating Activities", milestone:true, star:3,
  ratios:[
    { name:"FCF Conversion", formula:"FCF / Net Income", desc:"Part du résultat net qui se transforme en cash réel. Valide la qualité des bénéfices comptables.", bench:[">100% exceptionnel","80-100% excellent","60-80% correct","<60% préoccupant"] },
    { name:"FCF Margin", formula:"FCF / Revenue", desc:"Version cash de la marge nette. Plus honnête car non distordue par les charges non-cash.", bench:[">20% excellent","10-20% bon","5-10% correct","<5% faible"] },
  ], delta:"FR : « Flux de trésorerie d'exploitation » ou « Capacité d'autofinancement » (notion proche mais pas identique). US : « Cash Flow from Operations » (CFO).", body:`<p><span class="card-formula">CFO = Net Income − D&A + Non-Cash Items + Cash Taxes + Cash Interest ± Changes in WC</span></p>
      <div class="signal-row"><div class="signal signal-neg"><span class="signal-label">Cas de vigilance</span>Une boîte rentable mais sans cash réel généré est une analyse fondamentale incomplète sans le CFO. C'est lui qui révèle si le résultat de production se traduit vraiment en cash.</div></div>` },
  ]},
  { group:"Cash Flow from Investing (CFI)", items:[
    { fr:"Investissements", ratios:[
    { name:"Capex Intensity", formula:"Capex / Revenue", desc:"Intensité capitalistique du business. Faible = asset-light (royalties, software). Élevé = industriel lourd.", bench:["<5% asset-light","5-10% modéré","10-20% capital-intensif",">20% très intensif"] },
    { name:"Capex / CFO", formula:"Capital Expenditures / Cash from Operations", desc:"Part du cash opérationnel consommée par les investissements.", bench:["<50% confortable","50-80% normal","80-100% tendu",">100% alarme"] },
  ], en:"Capital Expenditures (Capex)", star:3, delta:"FR : « Investissements » ou « Dépenses d'investissement ». US : « Capital Expenditures » — quasi toujours abrégé « Capex ».", body:`<p>Cash dépensé pour acheter ou maintenir des actifs long terme (PP&E). Toujours négatif dans le CFI.</p>
      <p><span class="card-formula">FCF = CFO − Capex</span></p>
      <p>C'est la métrique la plus importante en analyse fondamentale — le cash vraiment disponible après avoir maintenu et développé l'outil de production.</p>
      <p>Ratio <span class="card-formula">Capex/CFO</span> : faible = asset-light (royalties, software). Élevé = capital-intensif (industriel lourd).</p>` },
    { fr:"Autres flux d'investissement", en:"Other Investing Cash Flow Items, Total", star:1, body:`<p>Fourre-tout du CFI hors capex — acquisitions de sociétés, achat/vente de participations, cessions d'actifs, placements financiers LT.</p>
      <div class="signal-row"><div class="signal signal-neg"><span class="signal-label">Signal analyste</span>Montant très négatif = acquisition majeure en cours. Montant positif = cession d'actifs ou de filiales.</div></div>` },
    { fr:"Cash from Investing Activities", en:"CFI — Cash Flow from Investing", milestone:true, star:2, body:`<p><span class="card-formula">CFI = Capex + Other Investing Items</span></p>` },
  ]},
  { group:"Cash Flow from Financing (CFF)", items:[
    { fr:"Éléments de financement divers", en:"Financing Cash Flow Items", star:1, body:`<p>Fourre-tout du CFF — éléments divers de financement qui ne rentrent pas dans les autres lignes.</p>` },
    { fr:"Dividendes versés", ratios:[
    { name:"Dividend Payout Ratio", formula:"Dividendes / Net Income", desc:"Part du résultat net distribuée aux actionnaires.", bench:["<30% croissance","30-60% équilibré","60-80% mature",">100% alarme"] },
    { name:"FCF Payout", formula:"Dividendes / FCF", desc:"Version cash du payout — plus fiable. Si FCF Payout >> Dividend Payout = qualité des bénéfices faible.", bench:["<50% très confortable","50-80% soutenable","80-100% tendu",">100% alarme"] },
    { name:"Dividend Yield", formula:"Dividende par action / Cours", desc:"Rendement du dividende pour l'actionnaire. Comparer au taux sans risque.", bench:["<1% faible","1-3% normal","3-5% élevé",">5% suspect ou déclin"] },
  ], en:"Total Cash Dividends Paid", star:3, delta:"FR : « Dividendes versés ». US : « Total Cash Dividends Paid ».", body:`<p>Cash réellement décaissé pour payer les actionnaires. Toujours négatif. Lien avec le P&L : Dividend Per Share × nombre d'actions = montant total. Lien avec le bilan : les dividendes réduisent les Retained Earnings.</p>` },
    { fr:"Variation nette de la dette", en:"Issuance (Retirement) of Debt, Net", star:2, delta:"FR : pas de terme unique standard, souvent « Variation des emprunts ». US : « Issuance (Retirement) of Debt, Net ».", body:`<p><strong>Positif</strong> = la boîte a emprunté plus qu'elle n'a remboursé (levée de dette). <strong>Négatif</strong> = la boîte a remboursé plus qu'elle n'a emprunté (désendettement).</p>
      <p>Pont avec le bilan : cette variation se retrouve dans la LT Debt et la Current Portion.</p>` },
    { fr:"Cash from Financing Activities", en:"CFF — Cash Flow from Financing", milestone:true, star:2, body:`<p><span class="card-formula">CFF = Financing Items + Dividendes + Variation nette de la dette</span></p>` },
  ]},
  { group:"Synthèse & FCF", items:[
    { fr:"Effets de change", en:"Foreign Exchange Effects", star:1, body:`<p>Impact de la variation des taux de change sur les éléments financiers d'une boîte multidevise. Quand une filiale étrangère génère du cash en dollars et que la boîte consolide en euros, la fluctuation EUR/USD crée mécaniquement un gain ou une perte de change. Positif si la devise étrangère s'apprécie contre l'euro.</p>` },
    { fr:"Variation nette de trésorerie", en:"Net Change in Cash", star:3, delta:"FR : « Variation de trésorerie ». US : « Net Change in Cash ».", body:`<p><span class="card-formula">Net Change in Cash = CFO + CFI + CFF + FX Effects</span></p>
      <p>C'est le pont entre le cash flow et le bilan : ce montant vient s'ajouter (ou se soustraire) à la ligne Cash &amp; Equivalents de l'actif en début de période pour donner le cash en fin de période.</p>
      <div class="signal-row">
        <div class="signal signal-pos"><span class="signal-label">Positif</span>La boîte a généré plus de cash qu'elle n'en a consommé.</div>
        <div class="signal signal-neg"><span class="signal-label">Négatif</span>Elle a consommé plus de cash qu'elle n'en a généré — pas nécessairement alarmant si dû à une acquisition.</div>
      </div>` },
    { fr:"Free Cash Flow to the Firm", en:"FCFF", star:3, delta:"Terme « FCFF » utilisé tel quel en FR comme en US dans le milieu professionnel — pas de traduction standard utilisée en pratique.", body:`<p><span class="card-formula">FCFF = CFO − Capex</span></p>
      <p>Cash disponible pour <strong>tous</strong> les apporteurs de capitaux — actionnaires et créanciers. Base du DCF Enterprise Value : <span class="card-formula">EV = Σ FCFF / (1+WACC)^n</span></p>` },
    { fr:"Free Cash Flow to Equity", en:"FCFE", star:2, delta:"Terme « FCFE » utilisé tel quel en FR comme en US — comme pour le FCFF, l'acronyme anglais est la norme dans les deux langues.", body:`<p><span class="card-formula">FCFE = FCFF − Interest Expense × (1 − Tax Rate) + Net Borrowing</span></p>
      <p>Cash disponible uniquement pour les <strong>actionnaires</strong>, après les créanciers. Base du DCF Equity Value direct.</p>
      <p>On multiplie l'Interest Expense par (1 − Tax Rate) car les intérêts sont déductibles fiscalement — c'est le <strong>tax shield</strong> de la dette : le coût net réel pour l'actionnaire est inférieur au montant brut payé.</p>
      <div class="example-box"><span class="ex-label">Mapping IBKR</span>FCFF = Cash from Op. Act. − Capital Expenditures. Interest Expense = Cash Interest Paid, Supplemental. Net Borrowing = Issuance (Retirement) of Debt, Net.</div>` },
  ]}
];

const RATIO_CATS = [
  { id:"marges", title:"Marges (P&L)", color:"#4A72B0", items:[
    { fr:"Marge brute", frName:"Gross Margin", formula:"Gross Profit / Revenue", star:3,
      desc:"% du CA restant après les coûts directs de production. Mesure la qualité intrinsèque du business model.",
      bench:[["Software / Royalties","&gt;70%"],["Pharma","60-80%"],["Retail","20-40%"],["Industriel","20-45%"]],
      pos:"Expansion dans le temps = pricing power, économies d'échelle, ou amélioration du mix produit.",
      neg:"Compression = pression concurrentielle, hausse des coûts d'input (matières premières, énergie), ou mix produit défavorable.",
      detail:`<h4>Comment l'interpréter</h4>
<p>La marge brute te dit si le <strong>produit lui-même</strong> est rentable — avant même de payer les frais généraux. Une marge brute élevée signifie que la boîte a du pricing power : elle peut vendre ses produits bien au-dessus de leur coût de revient.</p>
<h4>Signe et direction</h4>
<ul>
<li><strong>Toujours positive</strong> sauf cas exceptionnel (boîte qui vend à perte pour prendre des parts de marché — ex : Amazon dans ses débuts, certains SaaS en hypercroissance).</li>
<li><strong>Qui monte</strong> → mix produit plus premium, négociation fournisseurs, économies d'échelle. Signal très positif.</li>
<li><strong>Qui baisse</strong> → surveiller si c'est temporaire (choc matières premières) ou structurel (pression concurrentielle). Une baisse de 200-300 bps sur 3 ans mérite investigation.</li>
</ul>
<h4>Signal analyste</h4>
<p>Comparer la marge brute de la boîte à ses pairs sectoriels sur 5 ans. Si elle est systématiquement plus haute = avantage compétitif réel (brevet, marque, effets de réseau). Si elle converge vers la moyenne = le moat s'érode.</p>
<div class="ex"><strong>Exemple GTT :</strong> 97% de marge brute. Exceptionnel — business de royalties où le coût de production (ingénieurs) est quasi nul par rapport au CA. Confirme l'avantage compétitif de la technologie membrane.</div>
<div class="tip">Ne jamais comparer la marge brute entre secteurs différents — comparer un retailer (25%) à une boîte SaaS (80%) n'a aucun sens. Toujours intra-sectoriel.</div>` },

    { fr:"Marge EBITDA", frName:"EBITDA Margin", formula:"EBITDA / Revenue", star:3,
      desc:"Efficacité opérationnelle avant amortissement. Base de l'EV/EBITDA — neutralise les différences de politique d'amortissement.",
      bench:[["Software / Royalties","&gt;30%"],["Pharma","25-40%"],["Retail","5-12%"],["Industriel","10-20%"]],
      pos:"Expansion = levier opérationnel (revenus croissent plus vite que les coûts fixes).",
      neg:"Compression = OpEx qui dérapent, embauche massive, ou investissements marketing — à contexualiser.",
      detail:`<h4>Comment l'interpréter</h4>
<p>La marge EBITDA est la métrique de comparaison sectorielle standard en analyse buy-side. Elle neutralise deux biais : les différences d'amortissement (politique comptable variable) et les différences de structure financière (intérêts). Elle te dit combien la boîte génère pour chaque euro de CA, avant les choix comptables et financiers.</p>
<h4>Signe et direction</h4>
<ul>
<li><strong>Peut être négative</strong> pour des boîtes en forte croissance qui investissent massivement (R&D, marketing). Pas nécessairement alarmant si le CA croît vite et que la trajectoire pointe vers la rentabilité.</li>
<li><strong>Positive et croissante</strong> = levier opérationnel : les coûts fixes sont absorbés par la croissance du CA. C'est la signature d'un bon business scalable.</li>
<li><strong>Positive mais décroissante</strong> = attention. Soit la boîte investit pour sa croissance future (OK si justifié), soit ses coûts dérapent (problème).</li>
</ul>
<h4>Lien avec EV/EBITDA</h4>
<p>L'EBITDA est le dénominateur de l'EV/EBITDA — le multiple de valorisation le plus utilisé. Une marge EBITDA élevée combinée à une forte croissance justifie un multiple élevé.</p>
<div class="warn"><strong>Limite importante :</strong> l'EBITDA ignore le capex. Une boîte industrielle avec 20% de marge EBITDA mais 15% de capex intensity a en réalité une FCF Margin de seulement 5%. L'EBITDA peut être flatteur — toujours croiser avec le FCF.</div>
<div class="ex"><strong>Warren Buffett :</strong> "EBITDA is not earnings, interest, taxes, and depreciation — those are real costs." À utiliser pour comparer, pas pour valoriser seul.</div>` },

    { fr:"Marge opérationnelle", frName:"Operating Margin / EBIT Margin", formula:"EBIT / Revenue", star:3,
      desc:"Efficacité opérationnelle pure, avant intérêts et impôts. Permet de comparer deux boîtes indépendamment de leur structure de capital.",
      bench:[["Software","20-40%"],["Pharma","15-30%"],["Retail","2-8%"],["Industriel","8-15%"]],
      pos:"Expansion = levier opérationnel. Revenus croissent plus vite que les coûts fixes.",
      neg:"Compression = OpEx dérapent ou pricing power qui s'érode. Surveiller si structurel.",
      detail:`<h4>Comment l'interpréter</h4>
<p>La marge opérationnelle mesure l'<strong>efficacité globale de la gestion</strong> — elle intègre les coûts de production ET les frais généraux. C'est la marge "avant les décisions de financement" : tu peux comparer deux boîtes même si l'une est très endettée et l'autre pas, car les intérêts ne sont pas inclus.</p>
<h4>Signe et direction</h4>
<ul>
<li><strong>Toujours inférieure à la marge brute</strong> — l'écart représente le poids des OpEx (SG&A + R&D + D&A).</li>
<li><strong>Marge brute haute mais marge EBIT faible</strong> : la boîte dépense massivement en frais généraux ou R&D. Peut être stratégique (investissement), ou un problème de structure de coûts.</li>
<li><strong>Marge EBIT qui améliore plus vite que marge brute</strong> : levier opérationnel pur — les frais généraux croissent moins vite que le CA. Signal positif fort.</li>
</ul>
<div class="ex"><strong>Exemple concret :</strong> boîte SaaS avec marge brute 80%, marge EBIT 5%. Elle dépense 75% du CA en R&D + marketing pour croître. En phase de maturité, cette marge EBIT converge vers 30-40%. C'est le "margin expansion story" que les investisseurs growth paient cher.</div>
<div class="tip"><strong>DuPont en pratique :</strong> Marge opérationnelle × Asset Turnover × Levier = ROE. Si tu sais décomposer d'où vient le ROE, tu sais si la rentabilité est réelle ou artificielle.</div>` },

    { fr:"Marge nette", frName:"Net Margin", formula:"Net Income / Revenue", star:2,
      desc:"Ce qui reste pour les actionnaires après tout. Moins utile pour comparer deux boîtes car intègre la structure de capital et la fiscalité.",
      bench:[["Software","20-35%"],["Pharma","15-25%"],["Retail","1-5%"],["Industriel","5-12%"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>La marge nette est la métrique la plus médiatisée mais aussi la moins fiable pour la comparaison. Elle intègre trois éléments qui n'ont rien à voir avec l'efficacité opérationnelle : la structure de financement (intérêts), la fiscalité (taux d'IS variable selon les pays et les optimisations), et les éléments non-cash (D&A, impairments).</p>
<h4>Quand elle peut induire en erreur</h4>
<ul>
<li><strong>Marge nette négative ≠ forcément problème</strong> : si c'est dû à un goodwill impairment (non-cash), la boîte peut très bien générer du cash. Toujours retraiter.</li>
<li><strong>Marge nette élevée grâce à un taux d'IS faible</strong> : certaines boîtes bénéficient d'optimisations fiscales temporaires. La marge "normalisée" serait plus basse.</li>
<li><strong>Comparaison internationale</strong> : une boîte américaine (IS 21%) vs française (IS 25%) aura mécaniquement une marge nette plus haute, toutes choses égales par ailleurs.</li>
</ul>
<div class="tip">Utiliser l'EBIT margin pour la comparaison opérationnelle, et la marge nette uniquement pour mesurer ce qui revient réellement à l'actionnaire.</div>` },
  ]},

  { id:"valo", title:"Valorisation", color:"#9C7A2E", items:[
    { fr:"P/E", frName:"PER — Price Earnings Ratio (identique FR/US)", formula:"Cours / EPS dilué = Market Cap / Net Income", star:3,
      desc:"Combien le marché paie pour 1€ de bénéfice. Toujours utiliser l'EPS dilué normalisé. Trailing = 12 derniers mois réels. Forward = estimations analystes.",
      bench:[["Tech","25-40x"],["Industriel","15-25x"],["Énergie","10-20x"],["Banques","8-15x"]],
      neg:"Limites : ignore la croissance (→ PEG = P/E / taux de croissance) et sensible aux charges non-cash et exceptionnelles.",
      detail:`<h4>Comment l'interpréter</h4>
<p>Le P/E te dit combien d'années de bénéfices actuels tu paies pour acheter la boîte. Un P/E de 20x signifie que si les bénéfices restent constants, tu récupères ta mise en 20 ans. Mais le marché ne price jamais des bénéfices constants — il price une <strong>trajectoire</strong>.</p>
<h4>Trailing vs Forward</h4>
<ul>
<li><strong>P/E Trailing (TTM)</strong> : basé sur les 12 derniers mois réels. Fiable mais regarde en arrière. Utile pour valider que le P/E actuel est justifié par l'historique.</li>
<li><strong>P/E Forward</strong> : basé sur les estimations analystes pour les 12 prochains mois. Plus pertinent car le marché price l'avenir, mais dépend de la qualité des estimations. Si les analystes se trompent systématiquement à la hausse, le P/E forward est biaisé.</li>
<li><strong>Signal : Forward &lt; Trailing</strong> = les bénéfices sont attendus en hausse. Positif. <strong>Forward &gt; Trailing</strong> = bénéfices attendus en baisse. Négatif ou secteur en transition.</li>
</ul>
<h4>Cas particuliers</h4>
<ul>
<li><strong>P/E négatif</strong> : Net Income négatif. Le ratio n'est pas pertinent — utiliser EV/Sales ou EV/EBITDA si disponible.</li>
<li><strong>P/E très élevé (&gt;100x)</strong> : soit une boîte en hypercroissance où le marché price un forte expansion des bénéfices futurs, soit une anomalie comptable (bénéfice très faible cette année pour raison exceptionnelle). Toujours normaliser.</li>
<li><strong>P/E très bas (&lt;8x)</strong> : soit une boîte réellement bon marché (value trap à identifier), soit un secteur en déclin, soit un risque majeur non identifié. Creuser pourquoi le marché est si peu optimiste.</li>
</ul>
<div class="ex"><strong>PEG Ratio = P/E / Taux de croissance bénéfices.</strong> Corrige le P/E pour la croissance. Un P/E de 40x avec 40% de croissance donne un PEG de 1 — considéré comme juste prix. PEG &lt;1 = potentiellement sous-évalué, PEG &gt;2 = cher même en tenant compte de la croissance.</div>
<div class="warn">Le P/E est distordu par les charges non-cash (D&A massive, impairments) et les éléments exceptionnels. Toujours utiliser l'EPS <strong>dilué normalisé</strong> — IBKR l'affiche sous "Diluted Normalized EPS".</div>` },

    { fr:"EV/EBITDA", frName:"VE/EBITDA — Valeur d'Entreprise / EBITDA", formula:"Enterprise Value / EBITDA", star:3,
      desc:"EV = Market Cap + Dette nette. Métrique préférée des analystes buy-side — indépendante de la structure de capital et de la fiscalité.",
      bench:[["Software/Royalties","20-40x"],["Pharma","15-25x"],["Industriel","8-15x"],["Énergie","6-12x"]],
      neg:"Limite : ignore le capex → compléter avec EV/EBIT ou EV/FCF.",
      detail:`<h4>Comment l'interpréter</h4>
<p>L'EV/EBITDA est le multiple de référence pour la valorisation d'entreprise en buy-side, M&A et private equity. Il répond à la question : "combien d'années d'EBITDA paie-t-on pour acheter la boîte entière (dette incluse) ?"</p>
<h4>Pourquoi c'est le meilleur multiple de comparaison</h4>
<ul>
<li><strong>Indépendant de la structure de capital</strong> : l'EBITDA est avant intérêts → une boîte endettée et une boîte sans dette peuvent être comparées.</li>
<li><strong>Indépendant de la fiscalité</strong> : avant impôts → pas de biais selon le pays ou les optimisations fiscales.</li>
<li><strong>Neutralise la politique d'amortissement</strong> : deux boîtes avec des durées d'amortissement différentes auront des EBITDA comparables.</li>
</ul>
<h4>Comment calculer l'EV</h4>
<p><strong>EV = Market Cap + Dette financière totale − Cash And Equivalents</strong></p>
<p>Si la dette nette est négative (boîte créancière nette comme GTT), l'EV est inférieur à la Market Cap — la boîte "paye" pour être achetée avec son propre cash.</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>EBITDA négatif</strong> : le ratio n'est pas calculable. Utiliser EV/Sales.</li>
<li><strong>Très faible (&lt;6x)</strong> : soit sous-évalué, soit secteur en déclin, soit EBITDA gonflé par des ajustements comptables agressifs — vérifier les "adjusted EBITDA" vs EBITDA comptable.</li>
<li><strong>Très élevé (&gt;40x)</strong> : croissance forte pricée, ou boîte avec EBITDA encore faible mais qui va croître. Justifié uniquement si les projections sont crédibles.</li>
</ul>
<div class="warn"><strong>Piège de l'EBITDA ajusté :</strong> beaucoup de boîtes publient un "adjusted EBITDA" en excluant des coûts "non-récurrents" qui reviennent pourtant chaque année (restructurations, stock-options). Toujours utiliser l'EBITDA comptable pour la comparaison.</div>` },

    { fr:"EV/EBIT", frName:"VE/EBIT — Valeur d'Entreprise / EBIT", formula:"Enterprise Value / EBIT", star:2,
      desc:"Tient compte de l'amortissement contrairement à l'EV/EBITDA — plus pertinent pour les boîtes capital-intensives.",
      bench:[["Software","25-50x"],["Industriel","12-20x"],["Énergie","8-15x"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>L'EV/EBIT est plus conservateur que l'EV/EBITDA car il intègre la D&A — qui représente la consommation réelle des actifs. Pour les boîtes capital-intensives, ignorer la D&A (comme le fait l'EV/EBITDA) donne une image trop flatteuse de la profitabilité.</p>
<h4>Quand utiliser EV/EBIT plutôt que EV/EBITDA</h4>
<ul>
<li>Boîtes avec <strong>capex élevé</strong> (>15% du CA) : industriels, télécoms, utilities. La D&A reflète un vrai coût économique de renouvellement des actifs.</li>
<li>Boîtes avec <strong>amortissement d'intangibles massif</strong> (post-acquisition) : l'EV/EBITDA ignorerait ces charges, l'EV/EBIT les intègre.</li>
</ul>
<h4>Cas particuliers</h4>
<ul>
<li><strong>Écart EV/EBIT très supérieur à EV/EBITDA</strong> : D&A massive → boîte très capital-intensive. Creuser si les actifs seront bientôt à renouveler (capex cycle).</li>
<li><strong>EBIT négatif</strong> : ratio non calculable (ou négatif si EV positif). Utiliser EV/EBITDA ou EV/Sales.</li>
</ul>
<div class="tip">La différence entre EV/EBITDA et EV/EBIT te donne directement le poids de la D&A dans la valorisation. Pour une boîte asset-light comme GTT, les deux sont quasi identiques (D&A faible). Pour Prysmian, l'écart est significatif.</div>` },

    { fr:"P/FCF & FCF Yield", frName:"Cours / FCF & Rendement du FCF", formula:"Market Cap / FCF · FCF Yield = FCF / Market Cap", star:3,
      desc:"Ratio le plus honnête — basé sur le cash réel. FCF Yield = rendement en cash pour chaque euro investi, à comparer au taux sans risque.",
      bench:[["FCF Yield &gt;8%","Potentiellement sous-évalué"],["4-8%","Raisonnable"],["2-4%","Prime de croissance"],["&lt;2%","Très cher"]],
      neg:"FCF peut être distordu sur une année (acquisition, variation BFR) → toujours regarder sur 3-5 ans.",
      detail:`<h4>Comment l'interpréter</h4>
<p>Le P/FCF est le ratio de valorisation préféré des investisseurs value car il est basé sur le cash réellement généré — pas sur un résultat comptable qui peut être manipulé via les politiques d'amortissement ou les éléments non-cash.</p>
<h4>FCF Yield — l'analogie obligataire</h4>
<p>Le FCF Yield fonctionne comme le rendement d'une obligation. Si tu achètes GTT à 185€ et qu'elle génère 3,05€ de FCF par action → FCF Yield de 1,65%. Compare au taux sans risque (OAT 10 ans ~3,5% actuellement) : si FCF Yield &lt; taux sans risque, le marché price une croissance future forte du FCF.</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>FCF négatif</strong> : boîte qui brûle du cash. P/FCF non calculable. Peut être normal pour une boîte en forte croissance qui investit massivement (capex). Pas de signal négatif si temporaire et justifié.</li>
<li><strong>FCF très élevé par rapport au Net Income (FCF &gt; Net Income)</strong> : boîte avec forte D&A ou gestion efficace du BFR. La valeur comptable sous-estime la vraie génération de cash — le P/FCF sera plus bas que le P/E. Signal positif.</li>
<li><strong>Distorsion année d'acquisition</strong> : le capex explose l'année de l'acquisition, le FCF plonge artificiellement. Toujours normaliser sur 3-5 ans.</li>
</ul>
<div class="ex"><strong>Amazon :</strong> a eu un P/E très élevé pendant des années mais un FCF Yield acceptable car son Net Income était artificiellement bas (investissements massifs). Les investisseurs qui utilisaient le P/FCF voyaient la vraie valeur mieux que ceux qui utilisaient le P/E.</div>` },

    { fr:"Price / Book", frName:"Cours / Valeur comptable (P/B)", formula:"Cours / (Total Equity / Nb actions)", star:2,
      desc:"Combien le marché paie au-dessus de la valeur comptable. Lié au ROE : justifié uniquement si ROE &gt; Cost of Equity durablement.",
      bench:[["&lt;1x","Sous-évalué ou déclin"],["1-3x","Normal"],["3-10x","Premium"],["&gt;10x","Exceptionnel"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>Le P/Book mesure la prime que le marché attribue au-dessus de la valeur liquidative de la boîte. Un P/Book de 3x signifie que si la boîte vendait tous ses actifs et remboursait ses dettes, tu ne récupèrerais qu'un tiers de ce que tu as payé.</p>
<h4>Le lien fondamental avec le ROE</h4>
<p>La relation théorique : <strong>P/Book = ROE / Cost of Equity (Ke)</strong></p>
<p>Si ROE = 20% et Ke = 10% → P/Book justifié = 2x. Si la boîte se paye à 5x avec ces chiffres, le marché anticipe que le ROE va augmenter, ou que Ke va baisser.</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>P/Book &lt; 1x</strong> : soit réelle opportunité value (boîte qui vaut moins que ses actifs nets), soit piège — les actifs sont surévalués, la boîte détruit de la valeur (ROE &lt; Ke), ou le secteur est en déclin structurel.</li>
<li><strong>P/Book négatif</strong> : Total Equity négatif (plus de dettes que d'actifs). Signal de danger — boîte techniquement insolvable selon la comptabilité.</li>
<li><strong>P/Book très élevé (&gt;10x)</strong> : business asset-light avec fort ROE durable (LVMH, Microsoft). Justifié si le ROE est structurellement supérieur au Ke.</li>
</ul>
<div class="tip"><strong>Tangible Book Value :</strong> Total Equity − Goodwill − Intangibles. Donne une image plus conservatrice pour les boîtes ayant fait beaucoup d'acquisitions. Le P/Tangible Book est souvent plus pertinent pour les banques.</div>` },

    { fr:"EV / Sales", frName:"VE / Chiffre d'affaires", formula:"Enterprise Value / Revenue", star:1,
      desc:"Ratio de dernier recours — utilisé quand les autres sont impossibles (boîte non profitable).",
      bench:[["&lt;1x","Faible / déclin"],["1-3x","Normal"],["3-10x","Premium"],["&gt;10x","Hypercroissance"]],
      neg:"Ignore totalement la profitabilité — à utiliser en dernier recours uniquement.",
      detail:`<h4>Quand l'utiliser</h4>
<p>Uniquement quand l'EBITDA et le Net Income sont négatifs, rendant EV/EBITDA et P/E inutilisables. Typique pour : startups en hypercroissance, biotech pré-revenu, boîtes en restructuration.</p>
<h4>Limite principale</h4>
<p>Il ignore complètement la profitabilité. Deux boîtes avec 1Md$ de CA ont le même EV/Sales = 3x, mais l'une a 40% de marge EBITDA et l'autre −20%. Elles ne valent pas la même chose. L'EV/Sales masque cette différence.</p>
<div class="tip">Toujours compléter par la trajectoire de marge : est-ce que la boîte converge vers la rentabilité ? Si oui à quel horizon ? C'est ça que le marché price réellement, pas le ratio en lui-même.</div>` },

    { fr:"EV / FCF", frName:"VE / FCF", formula:"Enterprise Value / FCF", star:2,
      desc:"Version enterprise du P/FCF — indépendant de la structure de capital. À préférer quand les boîtes comparées ont des niveaux d'endettement très différents.",
      bench:[["&lt;15x","Sous-évalué"],["15-25x","Raisonnable"],["25-40x","Premium"],["&gt;40x","Très cher"]],
      detail:`<h4>P/FCF vs EV/FCF — quelle différence ?</h4>
<ul>
<li><strong>P/FCF</strong> = Market Cap / FCF → point de vue actionnaire uniquement. Ignoré de la dette.</li>
<li><strong>EV/FCF</strong> = Enterprise Value / FCF → point de vue tous les apporteurs de capital (dette + equity).</li>
</ul>
<p>Préférer EV/FCF quand tu compares des boîtes avec des niveaux d'endettement très différents — sinon le P/FCF avantage les boîtes endettées (leur Market Cap est plus basse).</p>
<div class="tip">L'EV/FCF est la version la plus pure pour valoriser un business opérationnel — elle combine l'indépendance de la structure de capital (via l'EV) et l'honnêteté du cash réel (via le FCF).</div>` },
  ]},

  { id:"liq", title:"Liquidité", color:"var(--green)", items:[
    { fr:"Current Ratio", frName:"Ratio de liquidité générale", formula:"Total Current Assets / Total Current Liabilities", star:3,
      desc:"Capacité à couvrir les dettes court terme avec les actifs court terme.",
      bench:[["&lt;1","Danger — ne peut pas couvrir ses dettes CT"],["1-1,5","Limite acceptable"],["1,5-3","Confortable"],["&gt;3","Capital mal alloué — trop de cash immobilisé"]],
      neg:"Inclut les stocks, peu liquides → compléter avec le Quick Ratio si stocks significatifs.",
      detail:`<h4>Comment l'interpréter</h4>
<p>Le Current Ratio mesure si la boîte peut faire face à ses obligations court terme (&lt;12 mois) avec ses actifs court terme. Un ratio de 2x signifie qu'elle a 2€ d'actifs courants pour chaque 1€ de dette courante.</p>
<h4>Signe et valeurs extrêmes</h4>
<ul>
<li><strong>&lt;1</strong> : situation de stress de liquidité. La boîte ne peut pas couvrir ses dettes court terme avec ses actifs courants. Pas nécessairement fatal si elle a accès à des lignes de crédit, mais signal d'alarme à investiguer.</li>
<li><strong>&gt;3</strong> : trop de cash immobilisé en actifs courants peu productifs. Management peu efficient dans l'allocation du capital.</li>
<li><strong>Sectoriel</strong> : le retail peut fonctionner avec un ratio &lt;1 (clients paient comptant, fournisseurs à 60 jours). Les boîtes industrielles ont besoin d'un ratio plus élevé (stocks importants).</li>
</ul>
<h4>Évolution dans le temps</h4>
<p>Un Current Ratio qui <strong>baisse fortement</strong> sur 2-3 ans est un signal d'alerte même si la boîte reste au-dessus de 1 — ça peut signifier une dégradation du BFR, une dette courante qui monte, ou un cash qui fond.</p>
<div class="ex"><strong>Amazon :</strong> Current Ratio historiquement &lt;1. Possible car les clients paient immédiatement (e-commerce) mais Amazon paie ses fournisseurs à 60-90 jours. DPO élevé + DSO très bas = BFR négatif structurel.</div>` },

    { fr:"Quick Ratio", frName:"Ratio de liquidité immédiate", formula:"(Current Assets − Inventory) / Current Liabilities", star:2,
      desc:"Version conservatrice du Current Ratio, exclut les stocks. Plus pertinent pour les boîtes avec beaucoup de stocks.",
      bench:[["&lt;0,5","Danger"],["0,5-1","Limite"],["&gt;1","Confortable"]],
      neg:"Si Quick Ratio &lt;&lt; Current Ratio → la boîte dépend de la liquidation de ses stocks pour payer ses dettes.",
      detail:`<h4>Pourquoi exclure les stocks ?</h4>
<p>Les stocks sont l'actif courant le moins liquide — ils doivent être vendus avant de devenir du cash. En cas de stress (récession, rupture de demande), les stocks peuvent ne pas se vendre rapidement ou devoir être bradés. Le Quick Ratio donne une image de la liquidité dans un scénario de stress.</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>Boîtes tech/SaaS</strong> : stocks quasi nuls → Quick Ratio ≈ Current Ratio. Le ratio n'apporte pas d'information supplémentaire.</li>
<li><strong>Retailers / industriels</strong> : stocks massifs → Quick Ratio bien inférieur au Current Ratio. Si Quick Ratio &lt;0,5, la boîte est dépendante de la rotation de ses stocks pour survivre.</li>
</ul>` },
  ]},

  { id:"solv", title:"Solvabilité", color:"#C2685A", items:[
    { fr:"Debt / Equity", frName:"Dette / Capitaux propres", formula:"Dette financière totale / Total Equity", star:2,
      desc:"Mesure le levier financier brut. Dette faible ≠ toujours optimal — sous-endettement = capital mal optimisé.",
      bench:[["&lt;0,5x","Très faible"],["0,5-1x","Modéré"],["1-2x","Élevé"],["&gt;2x","Dangereux"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>Le Debt/Equity mesure la proportion de financement par dette vs capitaux propres. Un ratio de 1x signifie que la boîte a autant de dette que de capitaux propres.</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>Debt/Equity négatif</strong> : Equity négatif (capitaux propres négatifs). Signal de danger — la boîte a accumulé plus de pertes que de capital. Pas nécessairement fatal si le business génère du cash (cas de certaines boîtes très endettées qui ont racheté leurs actions massivement).</li>
<li><strong>Secteurs à levier naturel élevé</strong> : banques, utilities, immobilier fonctionnent avec des ratios &gt;2x par nature de leur business. Comparer intra-sectoriel.</li>
<li><strong>Limite importante</strong> : utilise la valeur comptable des KP, pas la valeur de marché. Une boîte avec beaucoup de goodwill peut avoir des KP comptables gonflés qui surestiment la solidité réelle.</li>
</ul>
<div class="tip">Préférer le <strong>Net Debt/Equity</strong> qui soustrait le cash — plus réaliste car la boîte pourrait théoriquement rembourser sa dette avec son cash disponible.</div>` },

    { fr:"Debt / EBITDA", frName:"Dette / EBITDA (identique FR/US)", formula:"Dette financière totale / EBITDA", star:3,
      desc:"Combien d'années d'EBITDA pour rembourser toute la dette. Métrique préférée des agences de notation et des covenants bancaires.",
      bench:[["&lt;1x","Très faible"],["1-2x","Confortable"],["2-3x","Modéré, acceptable"],["3-4x","Élevé, surveiller"],["&gt;4x","Dangereux — zone de défaut potentiel"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>C'est la métrique de solvabilité la plus utilisée par les professionnels. Elle répond à une question simple : en combien d'années la boîte pourrait-elle rembourser toute sa dette avec son EBITDA annuel, en supposant zéro capex et zéro dividende ?</p>
<h4>Covenants bancaires</h4>
<p>Les banques fixent souvent des covenants (clauses contractuelles) sur le Debt/EBITDA. Un dépassement du seuil (ex : >4x) peut déclencher un "event of default" forçant le remboursement anticipé. Surveiller ce ratio dans les notes annexes des rapports annuels.</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>EBITDA négatif</strong> : ratio non calculable (ou négatif si dette positive) — situation critique.</li>
<li><strong>Ratio qui monte rapidement</strong> : soit la dette augmente (acquisition, dividendes financés par dette), soit l'EBITDA se dégrade. Les deux sont des signaux à investiguer.</li>
<li><strong>Ratio qui descend naturellement</strong> : désendettement organique — la boîte rembourse sa dette avec son EBITDA croissant. Signal positif fort pour un prêteur.</li>
</ul>
<div class="ex"><strong>Leverage buyout (LBO) :</strong> après une acquisition par dette, il est normal de voir le Debt/EBITDA monter à 4-6x. Le PE fund prévoit un désendettement sur 3-5 ans pour revendre à un multiple plus bas. C'est le "deleverage story".</div>` },

    { fr:"Net Debt / Equity", frName:"Dette nette / Capitaux propres", formula:"(Dette totale − Cash And Equivalents) / Total Equity", star:3,
      desc:"Version réaliste du D/E — soustrait le cash disponible. Négatif = boîte créancière nette.",
      bench:[["Négatif","Excellent — la boîte est créancière nette"],["0-0,5x","Très faible endettement"],["0,5-1x","Modéré"],["1-2x","Élevé"],["&gt;2x","Dangereux"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>La dette nette soustrait le cash car théoriquement, la boîte pourrait rembourser sa dette immédiatement avec son cash disponible. C'est une image plus réaliste que la dette brute.</p>
<h4>Dette nette négative — ce que ça signifie</h4>
<p>Une dette nette négative signifie que la boîte a plus de cash que de dette financière — elle est "créancière nette". Elle reçoit des intérêts au lieu d'en payer. C'est le cas de GTT (346,9M€ de cash vs 128,7M€ de dette = dette nette de −218M€).</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>Boîtes tech cash-rich</strong> (Apple, Microsoft, GTT) : dette nette fortement négative. Peuvent s'endetter massivement sans stress si elles veulent faire une acquisition.</li>
<li><strong>Piège</strong> : une boîte peut avoir une dette brute élevée ET un cash élevé sans que ce soit équivalent à une dette nette faible. Si le cash est dans des filiales étrangères ou est "trapped" (contrôle des changes), il n'est pas librement accessible pour rembourser la dette.</li>
</ul>
<div class="tip">C'est le ratio à utiliser dans le calcul de l'EV : <strong>EV = Market Cap + Dette nette</strong>. Si la dette nette est négative, l'EV est inférieur à la Market Cap.</div>` },

    { fr:"Interest Coverage", frName:"Ratio de couverture des intérêts", formula:"EBIT / Interest Expense", star:3,
      desc:"Nombre de fois que la boîte peut couvrir ses charges d'intérêts. Métrique clé des agences de notation.",
      bench:[["&lt;1,5x","Dangereux — peine à payer ses intérêts"],["1,5-3x","Limite acceptable"],["3-5x","Confortable"],["&gt;5x","Très solide"],["&gt;10x","Quasi aucun risque de défaut"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>L'Interest Coverage mesure le coussin de sécurité entre le résultat opérationnel et les charges financières. Un ratio de 3x signifie que l'EBIT pourrait baisser de 66% avant que la boîte ne puisse plus payer ses intérêts.</p>
<h4>&lt;1x — signal critique</h4>
<p>Si l'EBIT est inférieur aux charges d'intérêts, la boîte ne génère pas assez opérationnellement pour payer ses créanciers. Elle doit puiser dans sa trésorerie ou se refinancer. C'est un signal de détresse financière imminente.</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>Interest Income positif</strong> : si la boîte a plus de cash que de dette, elle reçoit des intérêts. Le ratio sera très élevé ou n'a pas de sens (diviser par un intérêt net négatif).</li>
<li><strong>Boîtes cycliques</strong> : l'Interest Coverage peut plonger en bas de cycle (EBIT qui chute). Il faut regarder le ratio en cycle normal, pas au pic.</li>
<li><strong>Agences de notation</strong> : Moody's et S&P utilisent ce ratio pour évaluer le risque de crédit. Un intrest coverage &lt;2x pousse généralement vers du "High Yield" (notation &lt;BBB-).</li>
</ul>` },
  ]},

  { id:"eff", title:"Efficacité (cycle d'exploitation)", color:"var(--blue)", items:[
    { fr:"DSO", frName:"Délai de paiement clients / Days Sales Outstanding", formula:"Accounts Receivable / (Revenue / 365)", star:3,
      desc:"Jours moyens pour encaisser les créances clients après facturation.",
      bench:[["&lt;30j","Excellent — clients paient rapidement"],["30-60j","Normal"],["60-90j","À surveiller"],["&gt;90j","Élevé — risque de BFR ou de créances douteuses"]],
      neg:"DSO qui monte = clients qui paient plus lentement, risque de liquidité ou de recouvrement.",
      detail:`<h4>Comment l'interpréter</h4>
<p>Le DSO mesure combien de jours en moyenne s'écoulent entre la facturation et l'encaissement. C'est une composante clé du BFR : <strong>BFR = Stocks + Créances clients − Dettes fournisseurs</strong>. Plus le DSO est élevé, plus il faut de cash pour financer le cycle opérationnel.</p>
<h4>Signaux analyste</h4>
<ul>
<li><strong>DSO qui monte sur 2-3 trimestres</strong> : signal que les clients paient plus lentement. Peut indiquer des difficultés chez les clients, ou que la boîte force ses ventes en accordant des délais plus longs (reconnaissance de revenu agressive).</li>
<li><strong>DSO très bas (&lt;15j)</strong> : clients qui paient d'avance ou comptant (SaaS annuel, e-commerce). Génère un BFR négatif — excellent signal.</li>
<li><strong>DSO qui baisse</strong> : meilleure gestion du recouvrement ou mix client plus favorable. Libère du cash.</li>
</ul>
<h4>Cas particuliers</h4>
<ul>
<li><strong>GTT (334j)</strong> : DSO énorme mais cohérent avec le business model. Les chantiers navals paient par tranches sur des contrats pluriannuels. À contextualiser avec le secteur.</li>
<li><strong>Hausse soudaine du DSO + CA en forte croissance</strong> : potentiel signal de "channel stuffing" — la boîte pousse des ventes en fin de trimestre avec des conditions de paiement généreuses. Signal d'alerte comptable.</li>
</ul>` },

    { fr:"DIO", frName:"Délai de rotation des stocks / Days Inventory Outstanding", formula:"Inventory / (COGS / 365)", star:2,
      desc:"Jours moyens avant qu'un stock soit vendu. Pertinent uniquement pour les boîtes avec stocks significatifs.",
      bench:[["&lt;30j","Excellent"],["30-60j","Normal"],["60-90j","Acceptable"],["&gt;90j","Élevé — risque d'obsolescence"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>Le DIO mesure la vitesse de rotation des stocks. Un DIO faible signifie que les produits se vendent rapidement. Un DIO élevé peut indiquer une demande qui ralentit, une surestimation de la demande, ou des produits qui s'accumulent.</p>
<h4>Signaux analyste</h4>
<ul>
<li><strong>DIO qui monte fortement</strong> tout en maintenant la croissance du CA = la boîte anticipe une forte demande (stockage stratégique) — à confirmer avec le management.</li>
<li><strong>DIO qui monte ET CA qui baisse</strong> = les ventes ralentissent et les stocks s'accumulent. Signal négatif sérieux. Risque de dépréciation de stocks et de promotions futures qui écraseront les marges.</li>
<li><strong>Non applicable aux boîtes asset-light</strong> (SaaS, royalties) : le DIO sera très élevé ou non pertinent car le COGS est quasi nul.</li>
</ul>` },

    { fr:"DPO", frName:"Délai de paiement fournisseurs / Days Payable Outstanding", formula:"Accounts Payable / (COGS / 365)", star:2,
      desc:"Jours moyens pour payer les fournisseurs. DPO élevé = bon pouvoir de négociation.",
      bench:[["&lt;30j","Faible pouvoir de négociation"],["30-60j","Standard"],["60-90j","Bon pouvoir"],["&gt;90j","Très fort pouvoir ou risque fournisseur"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>Le DPO mesure combien de temps la boîte garde le cash de ses achats avant de payer ses fournisseurs. Un DPO élevé est favorable — la boîte finance son cycle opérationnel gratuitement grâce aux délais de paiement.</p>
<h4>Signaux analyste</h4>
<ul>
<li><strong>DPO très élevé (&gt;90j)</strong> : deux lectures opposées. Soit la boîte a un pouvoir de négociation exceptionnel (Walmart, Amazon imposent leurs conditions). Soit elle peine à payer ses fournisseurs et étire les délais par nécessité — signal de tension de trésorerie à croiser avec le Current Ratio.</li>
<li><strong>DPO qui monte brusquement</strong> sans explication commerciale = signal potentiel de difficultés de paiement. Les fournisseurs peuvent couper les approvisionnements.</li>
</ul>` },

    { fr:"Cash Conversion Cycle", frName:"Cycle de conversion de trésorerie", formula:"DSO + DIO − DPO", star:3,
      desc:"Jours entre le décaissement cash (achat matières) et l'encaissement (vente produit fini). CCC négatif = le Graal.",
      bench:[["Négatif","Le Graal — business se finance tout seul"],["0-30j","Excellent"],["30-60j","Normal"],["&gt;90j","BFR lourd"]],
      neg:"CCC qui monte = BFR qui se dégrade, consomme du cash.",
      detail:`<h4>Comment l'interpréter</h4>
<p>Le CCC est la métrique synthétique de l'efficacité opérationnelle du cycle d'exploitation. Il mesure combien de jours s'écoulent entre le moment où la boîte dépense du cash (achats) et le moment où elle en reçoit (ventes encaissées).</p>
<h4>CCC négatif — le Graal</h4>
<p>Un CCC négatif signifie que la boîte encaisse ses clients AVANT de payer ses fournisseurs. Elle se finance gratuitement sur le dos de ses partenaires commerciaux. C'est le cas d'Amazon (clients paient comptant, fournisseurs à 60j+), Zara (rotation stock très rapide + délais fournisseurs), et toutes les boîtes SaaS avec abonnements annuels.</p>
<h4>Lien avec le DCF</h4>
<p>Un CCC négatif en amélioration génère du cash de façon structurelle — ce cash apparaît dans les "Changes in Working Capital" du CFO comme un flux positif. C'est une source de valeur souvent sous-estimée dans les modèles DCF.</p>
<div class="ex"><strong>Dell dans les années 2000 :</strong> CCC de −40 jours. Collectait l'argent des clients avant de commander les composants aux fournisseurs. Avec la croissance explosive, ce modèle générait des dizaines de milliards de cash "gratuit".</div>` },
  ]},

  { id:"rent", title:"Rentabilité", color:"var(--green)", items:[
    { fr:"ROE", frName:"Rentabilité des capitaux propres / Return on Equity", formula:"Net Income / Total Equity", star:3,
      desc:"Retour généré pour les actionnaires sur les capitaux investis. À comparer au Cost of Equity (CAPM).",
      bench:[["&lt;10%","Faible"],["10-15%","Correct"],["15-20%","Bon"],["&gt;20%","Excellent — moat potentiel"]],
      neg:"Peut être gonflé artificiellement par la dette (levier). Toujours décomposer avec DuPont.",
      detail:`<h4>Comment l'interpréter</h4>
<p>Le ROE mesure l'efficacité avec laquelle le management utilise les capitaux des actionnaires pour générer des bénéfices. C'est la métrique de rentabilité la plus regardée par les actionnaires.</p>
<h4>La règle fondamentale : ROE vs Cost of Equity</h4>
<p><strong>ROE > Ke (Cost of Equity) = création de valeur</strong></p>
<p><strong>ROE &lt; Ke = destruction de valeur</strong></p>
<p>Le Cost of Equity se calcule avec le CAPM : <strong>Ke = Rf + β × (Rm − Rf)</strong>. Rf = taux sans risque (~3,5% actuellement). β = sensibilité au marché. Si le ROE est systématiquement supérieur au Ke, la boîte crée de la valeur — c'est ce qui justifie un P/Book > 1.</p>
<h4>Décomposition DuPont</h4>
<p><strong>ROE = Marge nette × Asset Turnover × Levier financier</strong></p>
<ul>
<li>ROE élevé grâce à la <strong>marge nette</strong> → qualité opérationnelle réelle (pricing power). Durable.</li>
<li>ROE élevé grâce à l'<strong>Asset Turnover</strong> → efficacité d'utilisation des actifs. Durable si le modèle est scalable.</li>
<li>ROE élevé grâce au <strong>levier</strong> → artificiel et risqué. La dette amplifie le ROE mais amplifie aussi le risque de défaut.</li>
</ul>
<h4>Cas particuliers</h4>
<ul>
<li><strong>ROE négatif</strong> : Net Income négatif. La boîte détruit de la valeur comptable cette année.</li>
<li><strong>Equity négatif</strong> : le ROE devient incalculable ou trompeur. Boîte très endettée (ou ayant beaucoup racheté ses actions en dette) avec des KP négatifs.</li>
<li><strong>ROE très élevé (&gt;40%) de façon stable</strong> : signe de moat fort. Chercher quelle barrière à l'entrée l'explique (brevet, marque, réseau, switching costs).</li>
</ul>` },

    { fr:"ROA", frName:"Rentabilité des actifs / Return on Assets", formula:"Net Income / Total Assets", star:2,
      desc:"Rendement généré sur l'ensemble des actifs, indépendamment de la structure de financement.",
      bench:[["&lt;5%","Faible"],["5-10%","Correct"],["10-15%","Bon"],["&gt;15%","Excellent"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>Le ROA mesure l'efficacité avec laquelle la boîte utilise TOUS ses actifs (financés par dette ET equity) pour générer des bénéfices. Contrairement au ROE, il n'est pas influencé par le levier financier.</p>
<h4>ROE vs ROA — l'écart te dit tout</h4>
<p><strong>ROE − ROA = l'effet de levier de la dette</strong></p>
<p>Si ROE = 25% et ROA = 12%, l'écart de 13 points vient de l'endettement. Le levier amplifie le ROE. Si ROA > coût de la dette (ex : ROA 12% > taux d'emprunt 4%) → la dette crée de la valeur. Si ROA &lt; coût de la dette → la dette détruit de la valeur.</p>
<h4>Cas particuliers</h4>
<ul>
<li><strong>Boîtes avec beaucoup de cash</strong> (GTT) : le cash "dilue" le ROA car il est peu productif. Un ROA de 11% pour GTT sous-estime la vraie rentabilité opérationnelle — si on exclut le cash, le ROA opérationnel serait bien plus élevé.</li>
<li><strong>Banques et institutions financières</strong> : actifs massifs par nature (bilan bancaire = portefeuille de prêts). ROA de 1-2% est excellent pour une banque. Ne pas comparer avec une boîte industrielle.</li>
</ul>` },

    { fr:"ROCE", frName:"Rentabilité des capitaux employés / Return on Capital Employed", formula:"EBIT / (Total Assets − Current Liabilities)", star:3,
      desc:"Rentabilité du capital réellement investi dans le business long terme. Favori de Buffett.",
      bench:[["Toujours comparer au WACC","",""],["ROCE &gt; WACC","Création de valeur",""],["ROCE &lt; WACC","Destruction de valeur",""]],
      pos:"ROCE > WACC durablement = moat fort, avantage compétitif réel.",
      neg:"ROCE < WACC = la boîte aurait mieux fait de redistribuer son capital aux actionnaires.",
      detail:`<h4>Pourquoi le ROCE est supérieur au ROE et au ROA</h4>
<ul>
<li><strong>vs ROE</strong> : exclut l'effet artificiel de la dette. Mesure la vraie rentabilité opérationnelle.</li>
<li><strong>vs ROA</strong> : exclut les dettes courantes (fournisseurs, charges à payer) qui financent le cycle opérationnel sans coût. Se concentre sur le capital à long terme réellement investi.</li>
</ul>
<h4>Capital Employed = Total Assets − Current Liabilities</h4>
<p>Le "capital employé" représente ce qui est financé par la dette long terme ET les capitaux propres — les ressources stables. Les dettes courantes (fournisseurs, charges à payer) sont exclues car elles financent le cycle d'exploitation, pas les investissements structurels.</p>
<h4>La règle Buffett : ROCE vs WACC</h4>
<p>Warren Buffett utilise le ROCE comme principal critère de sélection. Une boîte qui maintient un ROCE de 20%+ sur 10 ans avec un WACC de 8% crée 12 points de valeur par an — c'est l'essence d'un "wonderful business at a fair price".</p>
<div class="ex"><strong>ROCE et acquisitions :</strong> après une acquisition, le ROCE peut chuter si la boîte a surpayé (goodwill élevé qui gonfle le capital employé). Surveiller si le ROCE revient au niveau pré-acquisition sur 3-5 ans — c'est le test ultime de la qualité de l'acquisition.</div>
<div class="tip"><strong>ROIC (Return on Invested Capital)</strong> = variante encore plus précise : NOPAT / Invested Capital. NOPAT = EBIT × (1 − taux IS). Très utilisé en buy-side avancé car il neutralise aussi l'effet fiscal.</div>` },
  ]},

  { id:"cf", title:"Cash Flow", color:"#9C7A2E", items:[
    { fr:"FCF Conversion", frName:"Taux de conversion du FCF", formula:"FCF / Net Income", star:3,
      desc:"Part du résultat net qui se transforme en cash réel. Métrique clé pour valider la qualité des bénéfices.",
      bench:[["&gt;100%","Exceptionnel — génère plus de cash que de bénéfices"],["80-100%","Excellent"],["60-80%","Correct"],["&lt;60%","Préoccupant"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>La FCF Conversion valide si les bénéfices comptables se traduisent en cash réel. Une conversion élevée signifie que les bénéfices sont "de qualité" — peu distordus par des charges non-cash ou des décalages de BFR.</p>
<h4>&gt;100% — exceptionnel</h4>
<p>Possible quand : D&A élevée (réintégrée dans le CFO), BFR qui se contracte (libère du cash), ou remboursements d'impôts différés. Signifie que la boîte génère plus de cash que ce qu'indique le Net Income.</p>
<h4>&lt;60% — signal d'alerte</h4>
<ul>
<li>BFR qui gonfle (créances qui montent, stocks qui s'accumulent)</li>
<li>Capex de maintenance élevé non reflété dans la D&A</li>
<li>Bénéfices de qualité comptable douteuse (revenus reconnus trop tôt)</li>
</ul>
<div class="warn">Si la FCF Conversion baisse structurellement sur 3-4 ans, c'est un signal que quelque chose ne va pas dans la qualité des bénéfices — même si le Net Income croît.</div>` },

    { fr:"FCF Margin", frName:"Marge de FCF / FCF Margin", formula:"FCF / Revenue", star:3,
      desc:"Part du CA qui se transforme en cash réel. Version honnête de la marge nette.",
      bench:[["&gt;20%","Excellent — business asset-light"],["10-20%","Bon"],["5-10%","Correct"],["&lt;5%","Faible ou capital-intensif"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>La FCF Margin est la métrique de profitabilité la plus honnête. Contrairement à la marge nette, elle n'est pas distordue par les charges non-cash ou les optimisations comptables. Si FCF Margin ≈ Marge nette → les bénéfices sont de haute qualité. Si FCF Margin &lt;&lt; Marge nette → il faut comprendre pourquoi.</p>
<h4>FCF Margin vs Marge nette</h4>
<ul>
<li><strong>FCF Margin &gt; Marge nette</strong> : D&A élevée réintégrée dans le CFO, ou BFR qui se contracte. Signal positif.</li>
<li><strong>FCF Margin &lt;&lt; Marge nette</strong> : capex intensif, BFR qui gonfle, ou bénéfices comptables de qualité douteuse.</li>
</ul>` },

    { fr:"Capex Intensity", frName:"Intensité capitalistique", formula:"Capex / Revenue", star:2,
      desc:"Part du CA réinvestie en actifs. Faible = asset-light, élevé = capital-intensif.",
      bench:[["&lt;5%","Asset-light (royalties, software, services)"],["5-10%","Modéré"],["10-20%","Capital-intensif (industriel)"],["&gt;20%","Très intensif (utilities, télécoms)"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>Le Capex Intensity te dit combien la boîte doit investir pour maintenir et développer son outil de production. Un ratio faible = business scalable où la croissance ne nécessite pas beaucoup d'investissements supplémentaires. C'est pour ça que les boîtes asset-light sont valorisées plus cher.</p>
<h4>Maintenance vs Growth Capex</h4>
<p>Le Capex total n'est jamais décomposé dans les états financiers, mais tu peux l'estimer :</p>
<ul>
<li><strong>Maintenance Capex ≈ D&A</strong> : si Capex &lt; D&A, la boîte sous-investit (actifs qui vieillissent).</li>
<li><strong>Growth Capex = Capex total − Maintenance Capex</strong> : investissements pour la croissance future.</li>
</ul>
<div class="tip">Buffett appelle les "owner earnings" = Net Income + D&A − Maintenance Capex. C'est le vrai cash disponible pour les actionnaires après maintien de l'outil de production — plus précis que le FCF si le growth capex est élevé.</div>` },

    { fr:"Capex / CFO", frName:"Capex / Flux d'exploitation", formula:"Capital Expenditures / Cash from Operations", star:3,
      desc:"Part du cash opérationnel consommée par les investissements.",
      bench:[["&lt;25%","Asset-light — fort potentiel de FCF"],["25-50%","Confortable"],["50-80%","Normal pour l'industriel"],["80-100%","Tendu"],["&gt;100%","Alarme — ne s'autofinance plus"]],
      neg:"&gt;100% durablement = la boîte brûle du cash net, dépendance au financement externe.",
      detail:`<h4>Comment l'interpréter</h4>
<p>Ce ratio mesure l'autonomie financière de la boîte : génère-t-elle assez de cash opérationnel pour financer ses investissements ? Un ratio &lt;50% signifie qu'elle génère le double de ce qu'elle investit — le FCF est abondant.</p>
<h4>Signaux analyste</h4>
<ul>
<li><strong>Ratio qui monte vers 100%</strong> sur plusieurs années : la boîte investit de plus en plus (phase d'expansion) ou l'EBITDA se dégrade. Surveiller si c'est un choix stratégique ou une contrainte.</li>
<li><strong>&gt;100% ponctuellement</strong> : peut être normal lors d'une phase d'investissement (nouveau site, expansion capacité). Non perturbant si temporaire et financé.</li>
<li><strong>&gt;100% structurellement</strong> : la boîte brûle du cash et doit s'endetter ou lever des fonds pour survivre. Red flag.</li>
</ul>` },

    { fr:"Dividend Payout Ratio", frName:"Taux de distribution", formula:"Dividendes versés / Net Income", star:2,
      desc:"Part du résultat net distribuée aux actionnaires en dividendes.",
      bench:[["&lt;30%","Boîte de croissance — réinvestit massivement"],["30-60%","Équilibré"],["60-80%","Boîte mature — income stock"],["&gt;100%","Alarme — distribue plus qu'elle ne gagne"]],
      detail:`<h4>Comment l'interpréter</h4>
<p>Le payout ratio mesure l'équilibre entre distribution aux actionnaires et réinvestissement dans le business. Un ratio faible ne signifie pas que la boîte est "avare" — elle réinvestit ses bénéfices pour créer de la valeur future (approche Buffett).</p>
<h4>&gt;100% — signal critique</h4>
<p>La boîte distribue plus qu'elle ne gagne. Possible temporairement (bénéfice bas une année exceptionnelle), mais structurellement insoutenable. La boîte devra soit réduire son dividende, soit s'endetter pour le maintenir.</p>
<div class="warn">Préférer le <strong>FCF Payout Ratio</strong> au Dividend Payout classique — le Net Income peut être biaisé par des éléments non-cash. Un payout ratio de 60% sur le Net Income peut cacher un FCF Payout de 120% si les bénéfices sont de mauvaise qualité.</div>` },

    { fr:"FCF Payout", frName:"Taux de distribution sur FCF", formula:"Total Cash Dividends Paid / FCF", star:3,
      desc:"Version cash du payout ratio — plus fiable car basée sur le cash réellement généré.",
      bench:[["&lt;50%","Très confortable — dividende sécurisé"],["50-80%","Soutenable"],["80-100%","Tendu — peu de marge"],["&gt;100%","Alarme critique — dividende potentiellement en danger"]],
      neg:"Si FCF Payout >> Dividend Payout = qualité des bénéfices faible, dividende fragile malgré une apparence saine.",
      detail:`<h4>Comment l'interpréter</h4>
<p>Le FCF Payout est la vraie mesure de la soutenabilité du dividende. Il répond à la question : "avec le cash réellement généré, la boîte peut-elle se permettre de verser ce dividende ?"</p>
<h4>FCF Payout vs Dividend Payout classique</h4>
<p>Si <strong>FCF Payout &gt;&gt; Dividend Payout</strong> : les bénéfices comptables sont de mauvaise qualité (charges non-cash élevées, BFR qui gonfle). La boîte affiche un payout ratio raisonnable sur le Net Income mais verse en réalité plus que son FCF. Le dividende est fragile.</p>
<h4>Signal pour les investisseurs income</h4>
<p>Pour les investisseurs qui cherchent des dividendes stables (retraite, income portfolios), le FCF Payout est LA métrique à surveiller. Un FCF Payout &lt;50% stable sur 5 ans = dividende très sécurisé même en récession.</p>
<div class="ex"><strong>Cas GTT :</strong> FCF Payout ~65% (74M€ dividendes / 113M€ FCF). Soutenable. Avec un carnet de commandes en croissance et un FCF qui devrait augmenter, ce ratio devrait s'améliorer dans les prochaines années.</div>` },
  ]}
];

const RATIO_ORDER_NOTE = `Ordre de préférence d'un analyste buy-side pour la valorisation : <strong>EV/EBITDA</strong> (comparaison sectorielle) → <strong>EV/EBIT</strong> (boîtes capital-intensives) → <strong>P/FCF + FCF Yield</strong> (cash réel) → <strong>P/E</strong> (grand public, moins fiable). Toujours utiliser plusieurs ratios simultanément — une divergence entre eux est un signal à investiguer.`;
