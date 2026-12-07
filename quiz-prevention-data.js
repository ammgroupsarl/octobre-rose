"use strict";

window.EchoRoseQuizData = [
    {
        id: "sein",
        title: "Cancer du sein",
        description: "Comprendre la maladie et les changements à surveiller.",
        icon: "01",
        link: "cancer-sein.html",
        source: "https://www.who.int/fr/news-room/fact-sheets/detail/breast-cancer",
        questions: [
            {
                q: "Les hommes peuvent-ils développer un cancer du sein ?",
                a: ["Oui", "Non", "Uniquement après 60 ans"],
                c: 0,
                e: "Le cancer du sein peut aussi toucher les hommes, même s'il est beaucoup moins fréquent."
            },
            {
                q: "Une masse dans le sein signifie-t-elle toujours un cancer ?",
                a: ["Oui", "Non", "Uniquement si elle est douloureuse"],
                c: 1,
                e: "Une masse peut avoir différentes causes. Une évaluation médicale est nécessaire pour en déterminer la nature."
            },
            {
                q: "Un cancer du sein peut-il se développer sans douleur ?",
                a: ["Non", "Uniquement chez les femmes âgées", "Oui"],
                c: 2,
                e: "L'absence de douleur n'exclut pas un cancer. Un changement inhabituel mérite une consultation."
            },
            {
                q: "Quel examen est couramment utilisé pour le dépistage du cancer du sein ?",
                a: ["Électrocardiogramme", "Mammographie", "Test auditif"],
                c: 1,
                e: "La mammographie permet de rechercher certaines anomalies mammaires. Son indication dépend de la situation médicale."
            },
            {
                q: "Que faire lorsqu'un changement inhabituel du sein apparaît ?",
                a: ["Consulter un professionnel", "Attendre systématiquement plusieurs mois", "Se diagnostiquer soi-même"],
                c: 0,
                e: "Une consultation permet d'évaluer le changement et de déterminer si des examens sont nécessaires."
            },
            {
                q: "L'absence d'antécédents familiaux exclut-elle un cancer du sein ?",
                a: ["Oui", "Oui, avant 50 ans", "Non"],
                c: 2,
                e: "Un cancer du sein peut survenir sans antécédent familial connu."
            }
        ]
    },
    {
        id: "col",
        title: "Cancer du col de l'utérus",
        description: "Découvrir le HPV, la vaccination et le dépistage.",
        icon: "02",
        link: "cancer-col-uterus.html",
        source: "https://www.who.int/fr/news-room/fact-sheets/detail/cervical-cancer",
        questions: [
            {
                q: "Quel virus est principalement associé au cancer du col de l'utérus ?",
                a: ["Virus de la grippe", "Papillomavirus humain (HPV)", "Virus de la rougeole"],
                c: 1,
                e: "Une infection persistante par certains HPV à haut risque est la principale cause de ce cancer."
            },
            {
                q: "Existe-t-il un vaccin permettant de prévenir certaines infections à HPV ?",
                a: ["Oui", "Non", "Uniquement après un cancer"],
                c: 0,
                e: "La vaccination contre le HPV protège contre plusieurs types de virus associés aux cancers."
            },
            {
                q: "Un test HPV positif signifie-t-il automatiquement un cancer ?",
                a: ["Oui", "Toujours après 30 ans", "Non"],
                c: 2,
                e: "Un résultat positif indique la présence du virus recherché, pas nécessairement un cancer."
            },
            {
                q: "Après vaccination contre le HPV, le dépistage reste-t-il important ?",
                a: ["Non", "Oui", "Uniquement en cas de douleur"],
                c: 1,
                e: "La vaccination ne remplace pas le dépistage recommandé."
            },
            {
                q: "Le dépistage peut-il détecter des lésions avant qu'elles deviennent cancéreuses ?",
                a: ["Oui", "Non", "Uniquement après une opération"],
                c: 0,
                e: "Certaines lésions précancéreuses peuvent être identifiées et traitées avant leur progression."
            },
            {
                q: "Un saignement vaginal inhabituel mérite-t-il une consultation ?",
                a: ["Non", "Seulement après vaccination", "Oui"],
                c: 2,
                e: "Un saignement inhabituel peut avoir plusieurs causes et doit être évalué médicalement."
            }
        ]
    },
    {
        id: "risques",
        title: "Facteurs de risque",
        description: "Comprendre les habitudes et les facteurs associés aux cancers.",
        icon: "03",
        link: "prevention.html",
        source: "https://www.who.int/fr/news-room/fact-sheets/detail/cancer",
        questions: [
            {
                q: "Le tabagisme augmente-t-il le risque de plusieurs cancers ?",
                a: ["Non", "Seulement celui du poumon", "Oui"],
                c: 2,
                e: "Le tabac est associé à plusieurs cancers, et pas uniquement au cancer du poumon."
            },
            {
                q: "L'activité physique régulière peut-elle contribuer à la prévention de certains cancers ?",
                a: ["Oui", "Non", "Elle élimine tous les risques"],
                c: 0,
                e: "L'activité physique contribue à réduire le risque de certains cancers, sans garantir une protection totale."
            },
            {
                q: "La consommation d'alcool peut-elle augmenter le risque de cancer ?",
                a: ["Non", "Oui", "Uniquement pour les alcools forts"],
                c: 1,
                e: "L'alcool est associé à plusieurs cancers. Réduire sa consommation contribue à réduire ce risque."
            },
            {
                q: "Une alimentation équilibrée garantit-elle de ne jamais avoir de cancer ?",
                a: ["Oui", "Oui, avec des vitamines", "Non"],
                c: 2,
                e: "Une alimentation équilibrée favorise la santé, mais aucun mode de vie ne supprime entièrement le risque de cancer."
            },
            {
                q: "Certaines infections peuvent-elles contribuer au développement de cancers ?",
                a: ["Oui", "Non", "Uniquement les infections respiratoires"],
                c: 0,
                e: "Certaines infections, notamment par le HPV ou les virus des hépatites B et C, peuvent favoriser certains cancers."
            },
            {
                q: "Tous les facteurs de risque sont-ils modifiables ?",
                a: ["Oui", "Non", "Uniquement par le sport"],
                c: 1,
                e: "Certains facteurs, comme l'âge ou certaines prédispositions génétiques, ne peuvent pas être modifiés."
            }
        ]
    },
    {
        id: "depistage",
        title: "Comprendre le dépistage",
        description: "Connaître les examens, leurs objectifs et leurs limites.",
        icon: "04",
        link: "depistage.html",
        source: "https://www.cancer.gov/about-cancer/screening/screening-tests",
        questions: [
            {
                q: "Quel est l'objectif principal du dépistage ?",
                a: ["Remplacer les traitements", "Rechercher des anomalies avant les symptômes", "Guérir tous les cancers"],
                c: 1,
                e: "Le dépistage vise à identifier certaines anomalies précocement chez des personnes sans symptômes."
            },
            {
                q: "Un résultat de dépistage anormal confirme-t-il toujours un cancer ?",
                a: ["Non", "Oui", "Oui, si le test est sanguin"],
                c: 0,
                e: "Des examens diagnostiques complémentaires peuvent être nécessaires pour comprendre le résultat."
            },
            {
                q: "Un résultat normal exclut-il absolument un cancer ?",
                a: ["Oui", "Oui, pendant toute la vie", "Non"],
                c: 2,
                e: "Un examen peut manquer certaines anomalies. Des symptômes inhabituels nécessitent une consultation."
            },
            {
                q: "Tous les cancers disposent-ils d'un dépistage systématique recommandé ?",
                a: ["Oui", "Non", "Uniquement chez les adultes"],
                c: 1,
                e: "Les examens recommandés varient selon le cancer et la population concernée."
            },
            {
                q: "Quel examen peut être utilisé pour le dépistage colorectal ?",
                a: ["Test immunologique fécal", "Test auditif", "Électrocardiogramme"],
                c: 0,
                e: "Le test immunologique fécal recherche du sang dans les selles. Il peut faire partie d'une stratégie de dépistage colorectal."
            },
            {
                q: "Faut-il attendre un dépistage de routine lorsqu'un symptôme inhabituel apparaît ?",
                a: ["Oui", "Toujours attendre le prochain contrôle", "Non"],
                c: 2,
                e: "La présence d'un symptôme justifie une évaluation médicale sans attendre un dépistage de routine."
            }
        ]
    },
    {
        id: "mythes",
        title: "Mythes et réalités",
        description: "Déconstruire les idées reçues et lutter contre la stigmatisation.",
        icon: "05",
        link: "cancers.html",
        source: "https://www.cancer.gov/about-cancer/causes-prevention/risk/myths",
        questions: [
            {
                q: "Peut-on attraper un cancer en serrant la main d'un patient ?",
                a: ["Oui", "Non", "Seulement pendant le traitement"],
                c: 1,
                e: "Le cancer ne se transmet pas par les contacts sociaux ordinaires."
            },
            {
                q: "Tous les cancers sont-ils nécessairement mortels ?",
                a: ["Non", "Oui", "Oui, après un certain âge"],
                c: 0,
                e: "Certains cancers peuvent être guéris. Les perspectives dépendent notamment du type, du stade et des traitements disponibles."
            },
            {
                q: "Supprimer entièrement le sucre permet-il de guérir un cancer ?",
                a: ["Oui", "Oui, avec du sport", "Non"],
                c: 2,
                e: "Aucune preuve ne montre que supprimer le sucre suffit à guérir un cancer."
            },
            {
                q: "Les plantes médicinales peuvent-elles remplacer un traitement anticancéreux prescrit ?",
                a: ["Oui", "Non", "Toujours si elles sont naturelles"],
                c: 1,
                e: "Ne remplacez pas un traitement prescrit par des plantes. Certaines peuvent interagir avec les médicaments."
            },
            {
                q: "Un cancer chez un membre de la famille signifie-t-il que tous ses proches auront un cancer ?",
                a: ["Non", "Oui", "Uniquement les enfants"],
                c: 0,
                e: "Des antécédents familiaux peuvent modifier certains risques, mais ne rendent pas la maladie inévitable."
            },
            {
                q: "Une attitude positive suffit-elle à guérir un cancer ?",
                a: ["Oui", "Toujours avec de la volonté", "Non"],
                c: 2,
                e: "Le soutien émotionnel peut aider à vivre avec la maladie, mais ne remplace pas les soins médicaux."
            }
        ]
    }
];