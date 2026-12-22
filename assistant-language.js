(function () {
    "use strict";
    // Closed grammar. Never transmit, persist or echo free text.
    const aliases = {
        "ECO-CANCER-SEIN":["cancer du sein","cancer de sein","cancer mammaire","sein"],
        "ECO-CANCER-COL-UTERUS":["cancer du col de l'utérus","cancer du col utérin","cancer du col","col de l'utérus","col utérin"],
        "ECO-CANCER-COLORECTAL":["cancer colorectal","cancer du côlon","cancer du rectum","côlon","rectum"],
        "ECO-CANCER-PROSTATE":["cancer de la prostate","cancer prostate","prostate"],
        "ECO-CANCER-POUMON":["cancer du poumon","cancer pulmonaire","poumon"],
        "ECO-CANCER-ENDOMETRE":["cancer de l'endomètre","cancer endométrial","endomètre"],
        "ECO-CANCER-OVAIRE":["cancer de l'ovaire","cancer des ovaires","cancer ovarien","ovaire","ovaires"],
        "ECO-CANCER-ESTOMAC":["cancer de l'estomac","cancer gastrique","estomac"],
        "ECO-CANCER-FOIE":["cancer du foie","cancer hépatique","foie"],
        "ECO-CANCER-OESOPHAGE":["cancer de l'œsophage","cancer de l'oesophage","œsophage"],
        "ECO-CANCER-PANCREAS":["cancer du pancréas","cancer pancréatique","pancréas"],
        "ECO-CANCER-REIN":["cancer du rein","cancer rénal","rein"],
        "ECO-CANCER-VESSIE":["cancer de la vessie","vessie"],
        "ECO-CANCER-TESTICULE":["cancer du testicule","cancer des testicules","testicule"],
        "ECO-CANCER-THYROIDE":["cancer de la thyroïde","cancer thyroïdien","thyroïde"],
        "ECO-CANCERS-PEAU":["cancers de la peau","cancer de la peau","cancer cutané","peau"],
        "ECO-CANCERS-ORL":["cancers orl","cancer orl","orl"],
        "ECO-CANCERS-ENFANT":["cancers de l'enfant","cancer de l'enfant","cancers pédiatriques","cancer pédiatrique"],
        "ECO-CANCERS-RARES":["cancers rares","cancer rare"],
        "ECO-LEUCEMIES":["leucémie","leucémies","cancer du sang leucémie"],
        "ECO-LYMPHOMES":["lymphome","lymphomes"],
        "ECO-MYELOME":["myélome","myélome multiple"],
        "ECO-SARCOMES":["sarcome","sarcomes"],
        "ECO-TUMEURS-CERVEAU":["tumeurs cérébrales","tumeur cérébrale","cancer du cerveau","tumeurs du cerveau","cerveau"],
        "ECO-ANTECEDENTS-FAMILIAUX":["antécédents familiaux","histoire familiale du cancer"],
        "ECO-COMPRENDRE":["cancer","cancers","comprendre les cancers"],
        "ECO-DEPISTAGE":["dépistage du cancer","dépistage des cancers","dépistage"],
        "ECO-PREPARER-CONSULTATION":["préparer une consultation","préparation à la consultation","consultation"],
        "ECO-PREVENTION":["prévention du cancer","prévention des cancers","prévention"],
        "ECO-SOUTIEN":["soutien","accompagnement des malades","soutien aux patients"]
    };
    const phrases = {
        overview:["informations générales","présentation","parle moi","parlez moi","explique moi","présente moi","informations","en savoir plus","tout savoir"],
        definition:["définition","définir","c'est quoi","qu'est ce que","qu'est ce qu'un","qu'est ce qu'une","que signifie","quel est","quelle est"],
        symptoms:["symptômes","signes","signes et symptômes","quels sont les symptômes","quels sont les signes","quels sont les signes et symptômes","quels symptômes","comment reconnaître","comment se manifeste"],
        diagnosis:["diagnostic","examens","examens de diagnostic","comment diagnostiquer","comment est diagnostiqué","comment est diagnostiquée","quels sont les examens","quels examens","comment se fait le diagnostic"],
        screening:["dépistage","comment dépister","comment se fait le dépistage","quels sont les tests de dépistage","quels tests de dépistage"],
        prevention:["prévention","comment prévenir","comment éviter","comment réduire le risque","comment réduire le risque de développer"],
        risks:["facteurs de risque","quels sont les facteurs de risque","quels facteurs de risque","causes","quelles sont les causes","quelles causes"],
        staging:["stades","quels sont les stades","quels stades","classification","stades du cancer"],
        treatment:["traitement","traitements","quels sont les traitements","quels traitements","comment traiter","comment est traité","comment est traitée","options de traitement","comment soigne t on"],
        consultation:["préparer une consultation","préparation à la consultation","questions à poser au médecin"],
        support:["accompagnement","soutien","comment accompagner","comment soutenir"]
    };
    function normalize(value) {
        if(typeof value!=="string" || value.length>160 || /[\r\n\d@:/<>{}\[\]\\]/u.test(value))return null;
        return value.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/œ/g,"oe")
            .replace(/[’'\-]/g," ").replace(/[?!.,]+$/g,"")
            .replace(/\s+/g," ").trim();
    }
    const topics=new Map();
    for(const [id,list] of Object.entries(aliases))for(const label of list)topics.set(normalize(label),id);
    const prefix=[];
    for(const [intent,list] of Object.entries(phrases))for(const label of list)prefix.push([normalize(label),intent]);
    prefix.sort((a,b)=>b[0].length-a[0].length);
    const connectors=["de la ","de l ","des ","du ","de ","sur le ","sur la ","sur l ","sur les ","sur ","le ","la ","l ","les ","un ","une "];
    function getTopic(text){
        if(topics.has(text))return topics.get(text);
        for(const c of connectors){
            if(text.startsWith(c)&&topics.has(text.slice(c.length)))return topics.get(text.slice(c.length));
        }
        return null;
    }
    function parseQuestion(raw, previous=null) {
        let q=normalize(raw);
        if(!q)return {status:"UNSUPPORTED"};
        q=q.replace(/^(bonjour|bonsoir) /,"").replace(/ s il vous plait$/,"").replace(/ s il te plait$/,"");
        // First, accept explicit educational queries, in a closed grammar.
        const byTopic=getTopic(q);
        if(byTopic)return {status:"MATCH",documentId:byTopic,intent:"overview"};
        for(const [phrase,intent] of prefix){
            if(q.startsWith(phrase+" ")){
                const id=getTopic(q.slice(phrase.length+1));
                if(id)return {status:"MATCH",documentId:id,intent};
            }
            if(q.endsWith(" "+phrase)){
                const id=getTopic(q.slice(0,-phrase.length-1));
                if(id)return {status:"MATCH",documentId:id,intent};
            }
        }
        const short=q.replace(/^(et |alors )/,"").replace(/^(les |le |la |l )/,"");
        for(const [phrase,intent] of prefix) {
            if(short===phrase){
                return previous&&Object.hasOwn(aliases,previous)
                    ?{status:"MATCH",documentId:previous,intent}
                    :{status:"NEED_TOPIC"};
            }
        }
        const followups={
            "comment le diagnostiquer":"diagnosis","comment la diagnostiquer":"diagnosis",
            "comment le traiter":"treatment","comment la traiter":"treatment",
            "comment le depister":"screening","comment la depister":"screening",
            "comment le prevenir":"prevention","comment la prevenir":"prevention"
        };
        if(Object.hasOwn(followups,short))return previous&&Object.hasOwn(aliases,previous)
            ?{status:"MATCH",documentId:previous,intent:followups[short]}:{status:"NEED_TOPIC"};
        // Any other input is refused, not sent to an API or echoed in the conversation.
        return {status:"UNSUPPORTED"};
    }
    if(typeof module!=="undefined" && module.exports){module.exports={parseQuestion,aliases};return;}
    const form=document.getElementById("language-form");
    const input=document.getElementById("language-question");
    const status=document.getElementById("language-status");
    const doc=document.getElementById("reviewed-doc");
    const intent=document.getElementById("reviewed-intent");
    const button=document.getElementById("reviewed-open");
    const reset=document.getElementById("reset");
    if(!form||!input||!status||!doc||!intent||!button||!reset)return;
    let previous=null;
    button.addEventListener("click",()=>{if(Object.hasOwn(aliases,doc.value))previous=doc.value;});
    reset.addEventListener("click",()=>{previous=null;input.value="";status.textContent="";});
    form.addEventListener("submit",event=>{
        event.preventDefault();
        const result=parseQuestion(input.value,previous);
        input.value="";
        if(result.status==="NEED_TOPIC"){
            status.textContent="Précisez le type de cancer ou choisissez un sujet dans la liste.";
            return;
        }
        if(result.status!=="MATCH"){
            status.textContent="Question non reconnue ou trop personnelle. Reformulez en question générale, par exemple : « Quels sont les symptômes du cancer du poumon ? ». Pour une situation personnelle, consultez un professionnel de santé.";
            return;
        }
        const oldDoc=doc.value, oldIntent=intent.value;
        doc.value=result.documentId;
        intent.value=result.intent;
        doc.dispatchEvent(new Event("change"));
        if(button.disabled){
            doc.value=oldDoc;intent.value=oldIntent;doc.dispatchEvent(new Event("change"));
            status.textContent="Une recherche est en cours. Réessayez après sa réponse.";
            return;
        }
        previous=result.documentId;
        status.textContent="";
        button.click();
    });
})();
