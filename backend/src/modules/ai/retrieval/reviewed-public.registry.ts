export const DOCS: Readonly<Record<string,{label:string;path:string}>> = {
  "ECO-CANCER-SEIN": {
    "label": "Cancer du sein",
    "path": "/cancer-sein.html"
  },
  "ECO-CANCER-COL-UTERUS": {
    "label": "Cancer du col de l’utérus",
    "path": "/cancer-col-uterus.html"
  },
  "ECO-CANCER-COLORECTAL": {
    "label": "Cancer colorectal",
    "path": "/cancer-colorectal.html"
  },
  "ECO-CANCER-PROSTATE": {
    "label": "Cancer de la prostate",
    "path": "/cancer-prostate.html"
  },
  "ECO-CANCER-POUMON": {
    "label": "Cancer du poumon",
    "path": "/cancer-poumon.html"
  },
  "ECO-CANCER-ENDOMETRE": {
    "label": "Cancer de l’endomètre",
    "path": "/cancer-endometre.html"
  },
  "ECO-CANCER-OVAIRE": {
    "label": "Cancer de l’ovaire",
    "path": "/cancer-ovaire.html"
  },
  "ECO-CANCER-ESTOMAC": {
    "label": "Cancer de l’estomac",
    "path": "/cancer-estomac.html"
  },
  "ECO-CANCER-FOIE": {
    "label": "Cancer du foie",
    "path": "/cancer-foie.html"
  },
  "ECO-CANCER-OESOPHAGE": {
    "label": "Cancer de l’œsophage",
    "path": "/cancer-oesophage.html"
  },
  "ECO-CANCER-PANCREAS": {
    "label": "Cancer du pancréas",
    "path": "/cancer-pancreas.html"
  },
  "ECO-CANCER-REIN": {
    "label": "Cancer du rein",
    "path": "/cancer-rein.html"
  },
  "ECO-CANCER-VESSIE": {
    "label": "Cancer de la vessie",
    "path": "/cancer-vessie.html"
  },
  "ECO-CANCER-TESTICULE": {
    "label": "Cancer du testicule",
    "path": "/cancer-testicule.html"
  },
  "ECO-CANCER-THYROIDE": {
    "label": "Cancer de la thyroïde",
    "path": "/cancer-thyroide.html"
  },
  "ECO-CANCERS-PEAU": {
    "label": "Cancers de la peau",
    "path": "/cancers-peau.html"
  },
  "ECO-CANCERS-ORL": {
    "label": "Cancers ORL",
    "path": "/cancers-orl.html"
  },
  "ECO-CANCERS-ENFANT": {
    "label": "Cancers de l’enfant",
    "path": "/cancers-enfant.html"
  },
  "ECO-CANCERS-RARES": {
    "label": "Cancers rares",
    "path": "/cancers-rares.html"
  },
  "ECO-LEUCEMIES": {
    "label": "Leucémies",
    "path": "/leucemies.html"
  },
  "ECO-LYMPHOMES": {
    "label": "Lymphomes",
    "path": "/lymphomes.html"
  },
  "ECO-MYELOME": {
    "label": "Myélome",
    "path": "/myelome.html"
  },
  "ECO-SARCOMES": {
    "label": "Sarcomes",
    "path": "/sarcomes.html"
  },
  "ECO-TUMEURS-CERVEAU": {
    "label": "Tumeurs cérébrales",
    "path": "/tumeurs-cerveau.html"
  },
  "ECO-ANTECEDENTS-FAMILIAUX": {
    "label": "Antécédents familiaux",
    "path": "/antecedents-familiaux.html"
  },
  "ECO-COMPRENDRE": {
    "label": "Comprendre les cancers",
    "path": "/comprendre.html"
  },
  "ECO-DEPISTAGE": {
    "label": "Dépistage",
    "path": "/depistage.html"
  },
  "ECO-PREPARER-CONSULTATION": {
    "label": "Préparer une consultation",
    "path": "/preparer-consultation.html"
  },
  "ECO-PREVENTION": {
    "label": "Prévention",
    "path": "/prevention.html"
  },
  "ECO-SOUTIEN": {
    "label": "Soutien",
    "path": "/soutien.html"
  }
};
export type Pin = {documentId:string;theme:string;contentSha256:string;sourceSha256:string;evidenceMappingStatus:string};
export const PINS: Readonly<Record<string,Pin>> = {
  "ECO-CANCER-SEIN-C001": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "dde4cd819545d28e15e2cbdacb6ae28bded2bb1f91ffbcd7604f7e104ecdb835",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-SEIN-C002": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "DEFINITION",
    "contentSha256": "82b3ebe403acc0568fb632aa567e2ffbe5fe498bfeb9089d2fb9783876d5148c",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "PRELIMINARY_SUPPORT"
  },
  "ECO-CANCER-SEIN-C003": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "c147b62d0f7c28ef1912b1325b6174dd9e0ace662dd3aabb88e502d7ebeaee22",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "PRELIMINARY_SUPPORT"
  },
  "ECO-CANCER-SEIN-C004": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "DIAGNOSIS",
    "contentSha256": "c47e8e1d8e757e78e2e5b2ee5c7dd907e916926df78dae1f6d7c951856f4c75e",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-SEIN-C005": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "DEFINITION",
    "contentSha256": "193ec585fe71f011b19bcb4b29a5e78aeb2b4d9055ea4253290a447411e3e5a7",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-SEIN-C006": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "TREATMENT",
    "contentSha256": "8230e6868d57eb54443cabdfc1fd6eae0823c32171e061dda85a0f9b510932d7",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "PRELIMINARY_SUPPORT"
  },
  "ECO-CANCER-SEIN-C007": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "SCREENING",
    "contentSha256": "b2614860e400c89610a0501b5e8f11d4ad7a5e823eb46cff7c929f8c4cf1b99c",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-SEIN-C008": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "STAGING",
    "contentSha256": "eff0c94b2c12b0b6f5b33cd6d5936e85bc5dfbff4671ffd66ba636fb3df96880",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-SEIN-C009": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "d5d765a355b9a791469ae86ebd12b75f49b54932851aac4ae4ec5364676faca6",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-SEIN-C010": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "STAGING",
    "contentSha256": "9acf5ae4736442f9d6f31d4370d0bf4cb44710122842da5df4006c8602581efb",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-SEIN-C011": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "b8413ddd800d2aaf565576fe4225e8daa6b89cd752592e71dc7d55870be26727",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-SEIN-C012": {
    "documentId": "ECO-CANCER-SEIN",
    "theme": "CONSULTATION",
    "contentSha256": "5240fbce6030ebacf8272b0a2db62f242f1f690be6f47bda14cedf3fcb6e8197",
    "sourceSha256": "01157f5f35f68abfcd4f75ae3ef8cc07496bd7c064621bb7500308ba38ac20b5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COL-UTERUS-C001": {
    "documentId": "ECO-CANCER-COL-UTERUS",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "1ebc2b0cba182184cb7544175a6e77282ac85bf13d43b782065e78ad333de1d4",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COL-UTERUS-C002": {
    "documentId": "ECO-CANCER-COL-UTERUS",
    "theme": "DEFINITION",
    "contentSha256": "5b8604582cde0fcf84a28a15d4d6fe403bb439ac86a3885362004a2d04ff0ef6",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "evidenceMappingStatus": "PRELIMINARY_SUPPORT"
  },
  "ECO-CANCER-COL-UTERUS-C004": {
    "documentId": "ECO-CANCER-COL-UTERUS",
    "theme": "SYMPTOMS",
    "contentSha256": "679f54586e76bf305c507e70295f9a3f0492f0771403903315fbfb576e3334ae",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "evidenceMappingStatus": "PRELIMINARY_SUPPORT"
  },
  "ECO-CANCER-COL-UTERUS-C006": {
    "documentId": "ECO-CANCER-COL-UTERUS",
    "theme": "DEFINITION",
    "contentSha256": "38bc79f3a2bfb94fba9e2bf2cf664d72260033e5d2311e67b39ff185bf51a017",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COL-UTERUS-C007": {
    "documentId": "ECO-CANCER-COL-UTERUS",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "4a6a8df9737c82d23bca93d147b59c993c150766830a2d1a7a9e7bcf6f688eb1",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "evidenceMappingStatus": "PRELIMINARY_SUPPORT"
  },
  "ECO-CANCER-COL-UTERUS-C008": {
    "documentId": "ECO-CANCER-COL-UTERUS",
    "theme": "SCREENING",
    "contentSha256": "b2614860e400c89610a0501b5e8f11d4ad7a5e823eb46cff7c929f8c4cf1b99c",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COL-UTERUS-C009": {
    "documentId": "ECO-CANCER-COL-UTERUS",
    "theme": "STAGING",
    "contentSha256": "c6c35f63f3f2dbf4c48894a0dd903f63d639a2616ca87c7fb047b1c765be964c",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COL-UTERUS-C010": {
    "documentId": "ECO-CANCER-COL-UTERUS",
    "theme": "CONSULTATION",
    "contentSha256": "5240fbce6030ebacf8272b0a2db62f242f1f690be6f47bda14cedf3fcb6e8197",
    "sourceSha256": "613d40cb1a9194e38896e84f351b53809baf46857a98014228a5a713c634fc51",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ENDOMETRE-C001": {
    "documentId": "ECO-CANCER-ENDOMETRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "fafbf98be90fb9a5ac07fa5619257777b01b49da7ac7e83878464f67cebb205e",
    "sourceSha256": "6415540c9b2e7b752948a9a282370b326cd3a20eb4ba0360be022e4d86688735",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ENDOMETRE-C002": {
    "documentId": "ECO-CANCER-ENDOMETRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "c4a94497f4eeff7ed82aa4b7896763f2c6bf59da599a4071715bf1f5f680d970",
    "sourceSha256": "6415540c9b2e7b752948a9a282370b326cd3a20eb4ba0360be022e4d86688735",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ENDOMETRE-C003": {
    "documentId": "ECO-CANCER-ENDOMETRE",
    "theme": "SYMPTOMS",
    "contentSha256": "2e628bb0462823695baa736e73b3dbd2fb7d94c8e974f643e2c07572e914f1c4",
    "sourceSha256": "6415540c9b2e7b752948a9a282370b326cd3a20eb4ba0360be022e4d86688735",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ENDOMETRE-C004": {
    "documentId": "ECO-CANCER-ENDOMETRE",
    "theme": "DIAGNOSIS",
    "contentSha256": "37a43b12ed8e87d1a7694463233f091e377e750188f24403273af27e53d98f83",
    "sourceSha256": "6415540c9b2e7b752948a9a282370b326cd3a20eb4ba0360be022e4d86688735",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ENDOMETRE-C005": {
    "documentId": "ECO-CANCER-ENDOMETRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "dff605271b6effeaa5c4cb5572bf7f3def759604605d5e50cc6f2fbf31f52ec0",
    "sourceSha256": "6415540c9b2e7b752948a9a282370b326cd3a20eb4ba0360be022e4d86688735",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ENDOMETRE-C006": {
    "documentId": "ECO-CANCER-ENDOMETRE",
    "theme": "TREATMENT",
    "contentSha256": "52c8102447d9d5e85bd8c3c66678f6bdfe45254c22ac0b647c1ecf5cc83c4fa5",
    "sourceSha256": "6415540c9b2e7b752948a9a282370b326cd3a20eb4ba0360be022e4d86688735",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ENDOMETRE-C007": {
    "documentId": "ECO-CANCER-ENDOMETRE",
    "theme": "CONSULTATION",
    "contentSha256": "06f52a2c1d70dfdfcffc29849dfe775c9fb792593199e5fabe2661e936c72070",
    "sourceSha256": "6415540c9b2e7b752948a9a282370b326cd3a20eb4ba0360be022e4d86688735",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OVAIRE-C001": {
    "documentId": "ECO-CANCER-OVAIRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "73c9d9950499e01be12be6f28ccf4ef19a3dc997f693eabbcf7e375d64c41e4d",
    "sourceSha256": "217b33f57db53db9f9a2fc3ca57ed84ef957f51b76e40e78eb4e1e91733eabbb",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OVAIRE-C002": {
    "documentId": "ECO-CANCER-OVAIRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "120bc145583c345181dfd874b2de06c0b31c1ed243d53058e10e0a1dac0a0c6f",
    "sourceSha256": "217b33f57db53db9f9a2fc3ca57ed84ef957f51b76e40e78eb4e1e91733eabbb",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OVAIRE-C003": {
    "documentId": "ECO-CANCER-OVAIRE",
    "theme": "SYMPTOMS",
    "contentSha256": "673a615b2c275258373ce582d5eb70de9100bc956c36d27ac8aede413a02534d",
    "sourceSha256": "217b33f57db53db9f9a2fc3ca57ed84ef957f51b76e40e78eb4e1e91733eabbb",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OVAIRE-C004": {
    "documentId": "ECO-CANCER-OVAIRE",
    "theme": "DIAGNOSIS",
    "contentSha256": "ddd42c6b28dbf26da328ba2b8ec27756bd83134559657a83e09bcb08071847ff",
    "sourceSha256": "217b33f57db53db9f9a2fc3ca57ed84ef957f51b76e40e78eb4e1e91733eabbb",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OVAIRE-C005": {
    "documentId": "ECO-CANCER-OVAIRE",
    "theme": "STAGING",
    "contentSha256": "b4a09738bf2c392995b983ac5416de3773055e41ca36eca5acd53a81b5838c83",
    "sourceSha256": "217b33f57db53db9f9a2fc3ca57ed84ef957f51b76e40e78eb4e1e91733eabbb",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OVAIRE-C006": {
    "documentId": "ECO-CANCER-OVAIRE",
    "theme": "TREATMENT",
    "contentSha256": "945739dc7cb490c4657b397c7e77d98baeb4db4a0f37cd4436524e4730f60603",
    "sourceSha256": "217b33f57db53db9f9a2fc3ca57ed84ef957f51b76e40e78eb4e1e91733eabbb",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OVAIRE-C007": {
    "documentId": "ECO-CANCER-OVAIRE",
    "theme": "CONSULTATION",
    "contentSha256": "06f52a2c1d70dfdfcffc29849dfe775c9fb792593199e5fabe2661e936c72070",
    "sourceSha256": "217b33f57db53db9f9a2fc3ca57ed84ef957f51b76e40e78eb4e1e91733eabbb",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C001": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "1ebc2b0cba182184cb7544175a6e77282ac85bf13d43b782065e78ad333de1d4",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C002": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "DEFINITION",
    "contentSha256": "512dd93306d9340ee32ffc5bb2da61b817833fe5c71183bd3405d3d975ce93c1",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C004": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "SYMPTOMS",
    "contentSha256": "530ccbbf77659278d7f6395dc664f046f0e1dca7ef532931ca55e3eb69f3223a",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C005": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "DIAGNOSIS",
    "contentSha256": "5479216b56f6741f26d2fc227f8962ebc7f255d53dacfe3a0484d927626b95f5",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C006": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "d13dd469109cffc87b6ead4bf5c1d7c9e03d3031b0209ca85e0acd3c92fbe978",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C007": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "0b9e753c66f42dcc1ed1f6de59e1b1675c7271b99fda70649121b6507fdfce43",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C008": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "SCREENING",
    "contentSha256": "b2614860e400c89610a0501b5e8f11d4ad7a5e823eb46cff7c929f8c4cf1b99c",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C009": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "STAGING",
    "contentSha256": "c6c35f63f3f2dbf4c48894a0dd903f63d639a2616ca87c7fb047b1c765be964c",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-COLORECTAL-C010": {
    "documentId": "ECO-CANCER-COLORECTAL",
    "theme": "CONSULTATION",
    "contentSha256": "5240fbce6030ebacf8272b0a2db62f242f1f690be6f47bda14cedf3fcb6e8197",
    "sourceSha256": "271ef72eac99855c33657bc0eec889e394e3f242b2268669ae150278c16dde98",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ESTOMAC-C001": {
    "documentId": "ECO-CANCER-ESTOMAC",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "e70dad2764630a962a6ff18f2490844708a9801d010b3516eae06b824b64c8ca",
    "sourceSha256": "810820ccc3a013cfb9ba7070bdb362b67c8564468ae0412550e11a28bd6701cc",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ESTOMAC-C002": {
    "documentId": "ECO-CANCER-ESTOMAC",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "413013e71457e7e99abc21764e450bfa300f30c90ebdbd9d6457179baabac081",
    "sourceSha256": "810820ccc3a013cfb9ba7070bdb362b67c8564468ae0412550e11a28bd6701cc",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ESTOMAC-C003": {
    "documentId": "ECO-CANCER-ESTOMAC",
    "theme": "SYMPTOMS",
    "contentSha256": "576a72919d6c55c1ecc0259702250272c0c5a95ddce1f92e1adeb919667373fe",
    "sourceSha256": "810820ccc3a013cfb9ba7070bdb362b67c8564468ae0412550e11a28bd6701cc",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ESTOMAC-C004": {
    "documentId": "ECO-CANCER-ESTOMAC",
    "theme": "DIAGNOSIS",
    "contentSha256": "2b68a57c2a00d08676760f9b4c2113348da421badfbda36c5e1e63c81e24b265",
    "sourceSha256": "810820ccc3a013cfb9ba7070bdb362b67c8564468ae0412550e11a28bd6701cc",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ESTOMAC-C005": {
    "documentId": "ECO-CANCER-ESTOMAC",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "347ababbc88428b53ed49072b2ec08ed421cb2011df69e0dc63016f37c304e84",
    "sourceSha256": "810820ccc3a013cfb9ba7070bdb362b67c8564468ae0412550e11a28bd6701cc",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ESTOMAC-C006": {
    "documentId": "ECO-CANCER-ESTOMAC",
    "theme": "TREATMENT",
    "contentSha256": "795395970b686fdb6c3e452b55997dad247bfe5614b99ea71e2707a6a4dd7ba6",
    "sourceSha256": "810820ccc3a013cfb9ba7070bdb362b67c8564468ae0412550e11a28bd6701cc",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-ESTOMAC-C007": {
    "documentId": "ECO-CANCER-ESTOMAC",
    "theme": "CONSULTATION",
    "contentSha256": "f11ac78bbae5af6c56f70342d232f1a1902cbb79a72bdaacb9f91af875708607",
    "sourceSha256": "810820ccc3a013cfb9ba7070bdb362b67c8564468ae0412550e11a28bd6701cc",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-FOIE-C001": {
    "documentId": "ECO-CANCER-FOIE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "8e623e284309b81601f0838169a8faa1b7e6b4f9d821d471c9cd8f9215db6b82",
    "sourceSha256": "99b02f8e4aa3e57b3a6ca292162f0a53134bbf018ce35fa102a534bdd0e1e141",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-FOIE-C002": {
    "documentId": "ECO-CANCER-FOIE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "fd50c74dd78bbce30edaa3c4faa0ac2b968bc742d3e24acac0c5ecb347af1bd9",
    "sourceSha256": "99b02f8e4aa3e57b3a6ca292162f0a53134bbf018ce35fa102a534bdd0e1e141",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-FOIE-C003": {
    "documentId": "ECO-CANCER-FOIE",
    "theme": "SYMPTOMS",
    "contentSha256": "51a150ada8a9ac4f69c0ad9453d4e3051976965c9f5a0302ceb0824d6eb4c37e",
    "sourceSha256": "99b02f8e4aa3e57b3a6ca292162f0a53134bbf018ce35fa102a534bdd0e1e141",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-FOIE-C004": {
    "documentId": "ECO-CANCER-FOIE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "838f71159cd0d264d0158dc4684b00fd45f047cc156a2fa2281755a9aafb203a",
    "sourceSha256": "99b02f8e4aa3e57b3a6ca292162f0a53134bbf018ce35fa102a534bdd0e1e141",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-FOIE-C005": {
    "documentId": "ECO-CANCER-FOIE",
    "theme": "STAGING",
    "contentSha256": "2db6492108ac1508ad0f0ccccd4052d2e43f59d417015085c44b2dc71c155989",
    "sourceSha256": "99b02f8e4aa3e57b3a6ca292162f0a53134bbf018ce35fa102a534bdd0e1e141",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-FOIE-C006": {
    "documentId": "ECO-CANCER-FOIE",
    "theme": "TREATMENT",
    "contentSha256": "dfd9f1f6ac2a1d1cb3ef9aec79efcab2ac749dfc60d0ae16dc5b6dbd6758d3a7",
    "sourceSha256": "99b02f8e4aa3e57b3a6ca292162f0a53134bbf018ce35fa102a534bdd0e1e141",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-FOIE-C007": {
    "documentId": "ECO-CANCER-FOIE",
    "theme": "CONSULTATION",
    "contentSha256": "f11ac78bbae5af6c56f70342d232f1a1902cbb79a72bdaacb9f91af875708607",
    "sourceSha256": "99b02f8e4aa3e57b3a6ca292162f0a53134bbf018ce35fa102a534bdd0e1e141",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OESOPHAGE-C001": {
    "documentId": "ECO-CANCER-OESOPHAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "874b5eddbbfe03c9a561a9cfdca532a2042f5719f4154364f12f8204b44b8e97",
    "sourceSha256": "c04db0cd24386f9496f606e1a7729f68f4f093266d41bd64d5075df2af47f096",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OESOPHAGE-C002": {
    "documentId": "ECO-CANCER-OESOPHAGE",
    "theme": "DEFINITION",
    "contentSha256": "545c08c375f44c6230f2b665165c1208f484782eca623d1a8eecdaf61c641574",
    "sourceSha256": "c04db0cd24386f9496f606e1a7729f68f4f093266d41bd64d5075df2af47f096",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OESOPHAGE-C003": {
    "documentId": "ECO-CANCER-OESOPHAGE",
    "theme": "SYMPTOMS",
    "contentSha256": "24d130dd9262cae16ddfee155f3a6f02e34eea6649f93dc46d76d9339262ef45",
    "sourceSha256": "c04db0cd24386f9496f606e1a7729f68f4f093266d41bd64d5075df2af47f096",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OESOPHAGE-C004": {
    "documentId": "ECO-CANCER-OESOPHAGE",
    "theme": "DIAGNOSIS",
    "contentSha256": "19582394e6959dd6f7e685c8fb23ebafd7e2d9a394807296db0505ca70325dcd",
    "sourceSha256": "c04db0cd24386f9496f606e1a7729f68f4f093266d41bd64d5075df2af47f096",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OESOPHAGE-C005": {
    "documentId": "ECO-CANCER-OESOPHAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "a597544443166087d99fd5274f039d0ec5532aed7efc64bac67b2a9b9058b7bf",
    "sourceSha256": "c04db0cd24386f9496f606e1a7729f68f4f093266d41bd64d5075df2af47f096",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OESOPHAGE-C006": {
    "documentId": "ECO-CANCER-OESOPHAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "81699211bef73243e4ac48d04f3aa08a62319e68ca47d6c7cca92b7d7fe69c5b",
    "sourceSha256": "c04db0cd24386f9496f606e1a7729f68f4f093266d41bd64d5075df2af47f096",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-OESOPHAGE-C007": {
    "documentId": "ECO-CANCER-OESOPHAGE",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "c04db0cd24386f9496f606e1a7729f68f4f093266d41bd64d5075df2af47f096",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PANCREAS-C001": {
    "documentId": "ECO-CANCER-PANCREAS",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "9bab205a19ee39ba691d90670a5599c98ef668624bd1083cc2c588c2906cdb37",
    "sourceSha256": "47c225334ddd3eedb413721b20a3f9d93b3e7678183562a11c7abb6914bf555c",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PANCREAS-C002": {
    "documentId": "ECO-CANCER-PANCREAS",
    "theme": "DIAGNOSIS",
    "contentSha256": "1f1a8954f235c3f23a9b45f3ff2847e1358b69d06a0d89dfada1615f9d06b58e",
    "sourceSha256": "47c225334ddd3eedb413721b20a3f9d93b3e7678183562a11c7abb6914bf555c",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PANCREAS-C003": {
    "documentId": "ECO-CANCER-PANCREAS",
    "theme": "SYMPTOMS",
    "contentSha256": "0ca96d26bee049accf7c64d7d1003832d35671de0f5934b5bacc5307f8515b51",
    "sourceSha256": "47c225334ddd3eedb413721b20a3f9d93b3e7678183562a11c7abb6914bf555c",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PANCREAS-C004": {
    "documentId": "ECO-CANCER-PANCREAS",
    "theme": "DIAGNOSIS",
    "contentSha256": "30e80f9b455f939357154e644ebfdb7b0b283a4d35bf8dee5511b8fd3fdafd88",
    "sourceSha256": "47c225334ddd3eedb413721b20a3f9d93b3e7678183562a11c7abb6914bf555c",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PANCREAS-C005": {
    "documentId": "ECO-CANCER-PANCREAS",
    "theme": "STAGING",
    "contentSha256": "3d775f1746f590dc3aea8027dd2354444c6e835e80c6e3cce459192ab9ae17db",
    "sourceSha256": "47c225334ddd3eedb413721b20a3f9d93b3e7678183562a11c7abb6914bf555c",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PANCREAS-C007": {
    "documentId": "ECO-CANCER-PANCREAS",
    "theme": "CONSULTATION",
    "contentSha256": "70f979cffdfa3656235e7617bac43f31fd408ab63c3a7ece63a67772527f40c8",
    "sourceSha256": "47c225334ddd3eedb413721b20a3f9d93b3e7678183562a11c7abb6914bf555c",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PROSTATE-C001": {
    "documentId": "ECO-CANCER-PROSTATE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "dde4cd819545d28e15e2cbdacb6ae28bded2bb1f91ffbcd7604f7e104ecdb835",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PROSTATE-C002": {
    "documentId": "ECO-CANCER-PROSTATE",
    "theme": "DEFINITION",
    "contentSha256": "55800ac20396910fdfc24699539b4cf26b8f2663eb1d54d4d7040476c2b62b22",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PROSTATE-C003": {
    "documentId": "ECO-CANCER-PROSTATE",
    "theme": "SYMPTOMS",
    "contentSha256": "202dc4fa5f8e9a22857f128e53987ef273a2b667b4e78b8cdf89bd36ed294c04",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PROSTATE-C004": {
    "documentId": "ECO-CANCER-PROSTATE",
    "theme": "DIAGNOSIS",
    "contentSha256": "0a2cc786a9b300d4b7bddbbb33ea4bd7c9fdd7f0cb065b006e7818a09a07516e",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PROSTATE-C005": {
    "documentId": "ECO-CANCER-PROSTATE",
    "theme": "STAGING",
    "contentSha256": "b8b8369b4aaeb05e3541b6f6c0c2bf84d5f700068dad1e2e0f03054c98abae21",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PROSTATE-C006": {
    "documentId": "ECO-CANCER-PROSTATE",
    "theme": "TREATMENT",
    "contentSha256": "f9d3eaeed3f871659714f105bea2d0cf3e49aa40131bac86ee6832b3fc75f717",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PROSTATE-C007": {
    "documentId": "ECO-CANCER-PROSTATE",
    "theme": "STAGING",
    "contentSha256": "c6c35f63f3f2dbf4c48894a0dd903f63d639a2616ca87c7fb047b1c765be964c",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-PROSTATE-C008": {
    "documentId": "ECO-CANCER-PROSTATE",
    "theme": "CONSULTATION",
    "contentSha256": "5240fbce6030ebacf8272b0a2db62f242f1f690be6f47bda14cedf3fcb6e8197",
    "sourceSha256": "116c5ce593eba72cf66b543431c08724de1632a84a28996524cf6e08d2340904",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-REIN-C001": {
    "documentId": "ECO-CANCER-REIN",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "40fb57fc3d39ae0f04d879618530a1a089c4a0d8256a1ab49064248a1ba8cd19",
    "sourceSha256": "3eac68c4bfe116c6a2c0903b1e49036a7ca37026320b0327762464ab22f7a5c5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-REIN-C002": {
    "documentId": "ECO-CANCER-REIN",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "857475ab43afb5bd6b1c9499e28a5f9f7068b57bdc54e9efc11f9e0cd9ec668c",
    "sourceSha256": "3eac68c4bfe116c6a2c0903b1e49036a7ca37026320b0327762464ab22f7a5c5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-REIN-C003": {
    "documentId": "ECO-CANCER-REIN",
    "theme": "SYMPTOMS",
    "contentSha256": "8f24aab11db3559049a47d64d2e66ff53eccd3cb767104c85d85a61474903a9d",
    "sourceSha256": "3eac68c4bfe116c6a2c0903b1e49036a7ca37026320b0327762464ab22f7a5c5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-REIN-C004": {
    "documentId": "ECO-CANCER-REIN",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "c0bdc1137323478f25194281874807b3bed75a237b5fc1e199dcdc9dcbde6f6e",
    "sourceSha256": "3eac68c4bfe116c6a2c0903b1e49036a7ca37026320b0327762464ab22f7a5c5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-REIN-C005": {
    "documentId": "ECO-CANCER-REIN",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "225feb2394d3c4df4cf2f1e57f379c54120ef2073ee6e7ccf9a7fce0488a38dd",
    "sourceSha256": "3eac68c4bfe116c6a2c0903b1e49036a7ca37026320b0327762464ab22f7a5c5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-REIN-C006": {
    "documentId": "ECO-CANCER-REIN",
    "theme": "TREATMENT",
    "contentSha256": "3f4434506556a6ce8c7ea3be15d5fadd3f5d1b9c845200419b4e4896839c7fa0",
    "sourceSha256": "3eac68c4bfe116c6a2c0903b1e49036a7ca37026320b0327762464ab22f7a5c5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-REIN-C007": {
    "documentId": "ECO-CANCER-REIN",
    "theme": "CONSULTATION",
    "contentSha256": "70f979cffdfa3656235e7617bac43f31fd408ab63c3a7ece63a67772527f40c8",
    "sourceSha256": "3eac68c4bfe116c6a2c0903b1e49036a7ca37026320b0327762464ab22f7a5c5",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-VESSIE-C001": {
    "documentId": "ECO-CANCER-VESSIE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "5319a1dd0bc7e0b0a02eef11e7f61241a4414f1bf60130a1c9dc36320cc06955",
    "sourceSha256": "5f67b69dac8e9ed2584fc07c6e97da6e43a7a2ab53fff8a6f48866efc50c0e7e",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-VESSIE-C002": {
    "documentId": "ECO-CANCER-VESSIE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "1c80856791175d513943522845ce57231167b6a32934112a320e10de9b3eb224",
    "sourceSha256": "5f67b69dac8e9ed2584fc07c6e97da6e43a7a2ab53fff8a6f48866efc50c0e7e",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-VESSIE-C003": {
    "documentId": "ECO-CANCER-VESSIE",
    "theme": "SYMPTOMS",
    "contentSha256": "6b532cdd328883fa839d54b606a8ae0e786725acb4570e30db83788e8f8ef63f",
    "sourceSha256": "5f67b69dac8e9ed2584fc07c6e97da6e43a7a2ab53fff8a6f48866efc50c0e7e",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-VESSIE-C004": {
    "documentId": "ECO-CANCER-VESSIE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "4dc9aa81a3a8b915afc2eefa2888a7e47d3720fa6d348dc613240bb2b42a5e7c",
    "sourceSha256": "5f67b69dac8e9ed2584fc07c6e97da6e43a7a2ab53fff8a6f48866efc50c0e7e",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-VESSIE-C005": {
    "documentId": "ECO-CANCER-VESSIE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "8cd78163719c544e55ac3d3ef763af09378d62625dda923aab15bbed5878f649",
    "sourceSha256": "5f67b69dac8e9ed2584fc07c6e97da6e43a7a2ab53fff8a6f48866efc50c0e7e",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-VESSIE-C006": {
    "documentId": "ECO-CANCER-VESSIE",
    "theme": "TREATMENT",
    "contentSha256": "9980638a2b76d26cb6303c881cf4d90a92a6bc3e214fb1ecbe3838ae9dd9bc61",
    "sourceSha256": "5f67b69dac8e9ed2584fc07c6e97da6e43a7a2ab53fff8a6f48866efc50c0e7e",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-VESSIE-C007": {
    "documentId": "ECO-CANCER-VESSIE",
    "theme": "CONSULTATION",
    "contentSha256": "fe9e35683b26174b2e12a8453095417f88163cd007727cd81d47ddc4a0285a55",
    "sourceSha256": "5f67b69dac8e9ed2584fc07c6e97da6e43a7a2ab53fff8a6f48866efc50c0e7e",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-TESTICULE-C001": {
    "documentId": "ECO-CANCER-TESTICULE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "363643818e357207bd74d21bccaae84fa62155bd27db027c35bdbe3578a85fa5",
    "sourceSha256": "c61a98d3a6595e1433f28f769fd2b4965c1172f507bf49cf399299e0b507a7d4",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-TESTICULE-C002": {
    "documentId": "ECO-CANCER-TESTICULE",
    "theme": "DIAGNOSIS",
    "contentSha256": "033826b6cc6fc094d7b3ca58321bd501e85393d33a41ade1b86ac547a23ff2d0",
    "sourceSha256": "c61a98d3a6595e1433f28f769fd2b4965c1172f507bf49cf399299e0b507a7d4",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-TESTICULE-C003": {
    "documentId": "ECO-CANCER-TESTICULE",
    "theme": "SYMPTOMS",
    "contentSha256": "6b76012eb542f704f68a77ff2c399ae76472bc6f76af2fcb6ae111d75d496e30",
    "sourceSha256": "c61a98d3a6595e1433f28f769fd2b4965c1172f507bf49cf399299e0b507a7d4",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-TESTICULE-C004": {
    "documentId": "ECO-CANCER-TESTICULE",
    "theme": "DIAGNOSIS",
    "contentSha256": "0898665b007c3bfdf6760155320b52ef2c493c16ca73a91e990eea5eb0d0f5dd",
    "sourceSha256": "c61a98d3a6595e1433f28f769fd2b4965c1172f507bf49cf399299e0b507a7d4",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-TESTICULE-C005": {
    "documentId": "ECO-CANCER-TESTICULE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "2e42de13797a75d0c2e46984a43868149e8793beceee78e4f882428667aa77f9",
    "sourceSha256": "c61a98d3a6595e1433f28f769fd2b4965c1172f507bf49cf399299e0b507a7d4",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-TESTICULE-C006": {
    "documentId": "ECO-CANCER-TESTICULE",
    "theme": "TREATMENT",
    "contentSha256": "9b9a24bd6fa7e819481ece747435cb852bc14088155c8c812fe4cd3e7f651c27",
    "sourceSha256": "c61a98d3a6595e1433f28f769fd2b4965c1172f507bf49cf399299e0b507a7d4",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-TESTICULE-C007": {
    "documentId": "ECO-CANCER-TESTICULE",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "c61a98d3a6595e1433f28f769fd2b4965c1172f507bf49cf399299e0b507a7d4",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-POUMON-C001": {
    "documentId": "ECO-CANCER-POUMON",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "1ebc2b0cba182184cb7544175a6e77282ac85bf13d43b782065e78ad333de1d4",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-POUMON-C002": {
    "documentId": "ECO-CANCER-POUMON",
    "theme": "DEFINITION",
    "contentSha256": "535a6cd78d3061291bc3cf220e82ad12e8215005a18ecc8c8b14e5de3d415ff6",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-POUMON-C004": {
    "documentId": "ECO-CANCER-POUMON",
    "theme": "SYMPTOMS",
    "contentSha256": "23fcff9e78b4f6d69d5e0d3378eefec000e804b288128a52770a745178d783f6",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-POUMON-C005": {
    "documentId": "ECO-CANCER-POUMON",
    "theme": "DIAGNOSIS",
    "contentSha256": "aea309edd235b1e9c11f4ba6a63393b57800426c8fffaa341573ffccb364491f",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-POUMON-C006": {
    "documentId": "ECO-CANCER-POUMON",
    "theme": "STAGING",
    "contentSha256": "ce0df172a82079fb35cc4931e02e09510f732f8b497b2dacf8888d3311a0b2a8",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-POUMON-C007": {
    "documentId": "ECO-CANCER-POUMON",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "a929541e1fca3b27dc3ffa1ec576c996d023391e0be64476bd8f1fa62d2810b3",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-POUMON-C008": {
    "documentId": "ECO-CANCER-POUMON",
    "theme": "STAGING",
    "contentSha256": "c6c35f63f3f2dbf4c48894a0dd903f63d639a2616ca87c7fb047b1c765be964c",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-POUMON-C009": {
    "documentId": "ECO-CANCER-POUMON",
    "theme": "CONSULTATION",
    "contentSha256": "5240fbce6030ebacf8272b0a2db62f242f1f690be6f47bda14cedf3fcb6e8197",
    "sourceSha256": "0fc06fe554fa23891181a202b1818550aa690ce8adc559abd767c5ce22e22986",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-THYROIDE-C001": {
    "documentId": "ECO-CANCER-THYROIDE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "2a2d22684d73cad84f6962f381b86123b65837feb0dc3f1ac3368586769a2b29",
    "sourceSha256": "374aad11155fd921792083b95c3e8d84b357f69769da7c7a4b9f42d9ff7728e7",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-THYROIDE-C002": {
    "documentId": "ECO-CANCER-THYROIDE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "4440d1afc591daffdc6bb5481a576ea2a3373dcdf801312da176b87ae67094bf",
    "sourceSha256": "374aad11155fd921792083b95c3e8d84b357f69769da7c7a4b9f42d9ff7728e7",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-THYROIDE-C003": {
    "documentId": "ECO-CANCER-THYROIDE",
    "theme": "SYMPTOMS",
    "contentSha256": "f00d95a193961720563862f6c6fd68d17f67ac7b9d5d08e5f49a25b40385f0d7",
    "sourceSha256": "374aad11155fd921792083b95c3e8d84b357f69769da7c7a4b9f42d9ff7728e7",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-THYROIDE-C004": {
    "documentId": "ECO-CANCER-THYROIDE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "852b6858f06e53ab45dd8b24ad9b34672363ac94157a83eadc63d8dc3530399f",
    "sourceSha256": "374aad11155fd921792083b95c3e8d84b357f69769da7c7a4b9f42d9ff7728e7",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-THYROIDE-C005": {
    "documentId": "ECO-CANCER-THYROIDE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "635a4f76a0bf6ce3a576d1adfaaca4ec5dab3b45ab4957292bc841437a130515",
    "sourceSha256": "374aad11155fd921792083b95c3e8d84b357f69769da7c7a4b9f42d9ff7728e7",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-THYROIDE-C006": {
    "documentId": "ECO-CANCER-THYROIDE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "6ba86a5e5b51b131ba9214c7c245c5ca3d44c423c6ef7888d00acecc07b90310",
    "sourceSha256": "374aad11155fd921792083b95c3e8d84b357f69769da7c7a4b9f42d9ff7728e7",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCER-THYROIDE-C007": {
    "documentId": "ECO-CANCER-THYROIDE",
    "theme": "CONSULTATION",
    "contentSha256": "fe9e35683b26174b2e12a8453095417f88163cd007727cd81d47ddc4a0285a55",
    "sourceSha256": "374aad11155fd921792083b95c3e8d84b357f69769da7c7a4b9f42d9ff7728e7",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-PEAU-C001": {
    "documentId": "ECO-CANCERS-PEAU",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "b68890a6091204048989115e14ed7908c3d9b7ee91cd2974d8e9b7af25743c80",
    "sourceSha256": "b018cf680ec07792f34750f5d456e3ac6a49b1c85c26f6de603065073edb032a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-PEAU-C002": {
    "documentId": "ECO-CANCERS-PEAU",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "70a3f682b38d935cd53aa497612643d586c3bf936f31b7a6f26284c9878bd3a8",
    "sourceSha256": "b018cf680ec07792f34750f5d456e3ac6a49b1c85c26f6de603065073edb032a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-PEAU-C003": {
    "documentId": "ECO-CANCERS-PEAU",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "44b67bef0a0c155eb708dc14a5c563b46960303f8d7ddf28d11385d85a0ed834",
    "sourceSha256": "b018cf680ec07792f34750f5d456e3ac6a49b1c85c26f6de603065073edb032a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-PEAU-C004": {
    "documentId": "ECO-CANCERS-PEAU",
    "theme": "DIAGNOSIS",
    "contentSha256": "b80f183249a2485eff554798b0334d3c6c44380c5fdae074705c5dabb7a235ea",
    "sourceSha256": "b018cf680ec07792f34750f5d456e3ac6a49b1c85c26f6de603065073edb032a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-PEAU-C005": {
    "documentId": "ECO-CANCERS-PEAU",
    "theme": "STAGING",
    "contentSha256": "c34c4e4302038ed9b5e1c0107432060c7d6dc4404e842933b930530666cbd458",
    "sourceSha256": "b018cf680ec07792f34750f5d456e3ac6a49b1c85c26f6de603065073edb032a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-PEAU-C006": {
    "documentId": "ECO-CANCERS-PEAU",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "689baed557eb8d32958f1215271b9e9746e59425872ed70c75ed4aca7a7c74af",
    "sourceSha256": "b018cf680ec07792f34750f5d456e3ac6a49b1c85c26f6de603065073edb032a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-PEAU-C007": {
    "documentId": "ECO-CANCERS-PEAU",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "b018cf680ec07792f34750f5d456e3ac6a49b1c85c26f6de603065073edb032a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ORL-C001": {
    "documentId": "ECO-CANCERS-ORL",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "2d39d0c8dbd66019b2618b1603a4d80e5586010e77c4547f0a4849fb8ca87c97",
    "sourceSha256": "9baca0ae8847f0981020562e7a062d8a2eea1e753121a8dc790b24a1ff330b79",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ORL-C002": {
    "documentId": "ECO-CANCERS-ORL",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "dd7059bc094be8b911466f8cabb8998efb7116e80c051dd66db9c028fdbbf7f8",
    "sourceSha256": "9baca0ae8847f0981020562e7a062d8a2eea1e753121a8dc790b24a1ff330b79",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ORL-C003": {
    "documentId": "ECO-CANCERS-ORL",
    "theme": "SYMPTOMS",
    "contentSha256": "13194f1f0f52e875fa9805184c8964548b7b809371815d74a9e9a00d5c9838c4",
    "sourceSha256": "9baca0ae8847f0981020562e7a062d8a2eea1e753121a8dc790b24a1ff330b79",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ORL-C004": {
    "documentId": "ECO-CANCERS-ORL",
    "theme": "DIAGNOSIS",
    "contentSha256": "93870599414d11b20db741dbaca581edc546c41429b93110bc1521d029768344",
    "sourceSha256": "9baca0ae8847f0981020562e7a062d8a2eea1e753121a8dc790b24a1ff330b79",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ORL-C005": {
    "documentId": "ECO-CANCERS-ORL",
    "theme": "DEFINITION",
    "contentSha256": "b3e428ad19fd9a5205452566ac032a4c7e948ff87e10d114fb887fffdf391655",
    "sourceSha256": "9baca0ae8847f0981020562e7a062d8a2eea1e753121a8dc790b24a1ff330b79",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ORL-C006": {
    "documentId": "ECO-CANCERS-ORL",
    "theme": "SUPPORT",
    "contentSha256": "b6fe81c043f810eb885722bbd35cacf65eb9d4c3e898bf53bc13bbe11a29c01c",
    "sourceSha256": "9baca0ae8847f0981020562e7a062d8a2eea1e753121a8dc790b24a1ff330b79",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ORL-C007": {
    "documentId": "ECO-CANCERS-ORL",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "9baca0ae8847f0981020562e7a062d8a2eea1e753121a8dc790b24a1ff330b79",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ENFANT-C001": {
    "documentId": "ECO-CANCERS-ENFANT",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "27923af7df92f30149523d98479d932bb81828c1a7fa35c7545cb332cd74d1ef",
    "sourceSha256": "13d90efb99950e41723dc05172ebb36585bdda887712a0cafbf7186a9e8aec5a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ENFANT-C002": {
    "documentId": "ECO-CANCERS-ENFANT",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "d84d7e7f486f5c7db8649a5952270808b6f30723a3c8e00306287e56f6816f97",
    "sourceSha256": "13d90efb99950e41723dc05172ebb36585bdda887712a0cafbf7186a9e8aec5a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ENFANT-C003": {
    "documentId": "ECO-CANCERS-ENFANT",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "a2470ac49aa37c896b7ad8892f85d3f6f0c6b60245531eeaee5605ae33bdcf7c",
    "sourceSha256": "13d90efb99950e41723dc05172ebb36585bdda887712a0cafbf7186a9e8aec5a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ENFANT-C004": {
    "documentId": "ECO-CANCERS-ENFANT",
    "theme": "DIAGNOSIS",
    "contentSha256": "3901048aa79ed1cdf60498365ce92dc098c23b165bbcdfffa750de4e772ab32e",
    "sourceSha256": "13d90efb99950e41723dc05172ebb36585bdda887712a0cafbf7186a9e8aec5a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ENFANT-C005": {
    "documentId": "ECO-CANCERS-ENFANT",
    "theme": "STAGING",
    "contentSha256": "92c4e161ab6846af3a77ce9357eb2cacddedfad27e7ec5583eb6d8e3fd8b84ac",
    "sourceSha256": "13d90efb99950e41723dc05172ebb36585bdda887712a0cafbf7186a9e8aec5a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ENFANT-C006": {
    "documentId": "ECO-CANCERS-ENFANT",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "ec29ff040597d2cb13dbbf77fb6721f94853b670e52858630952a550c4cc577f",
    "sourceSha256": "13d90efb99950e41723dc05172ebb36585bdda887712a0cafbf7186a9e8aec5a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-ENFANT-C007": {
    "documentId": "ECO-CANCERS-ENFANT",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "13d90efb99950e41723dc05172ebb36585bdda887712a0cafbf7186a9e8aec5a",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-RARES-C001": {
    "documentId": "ECO-CANCERS-RARES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "321bc80263e8e238886009838eb58c5293c474944e6d1ef42ea941bc0521e697",
    "sourceSha256": "788b995730573c40972fa2525ea5789525989bc89486577fcd9f1971c6b11727",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-RARES-C002": {
    "documentId": "ECO-CANCERS-RARES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "66560e81a42eed986571fff176bbf374788304ad905019109ddb4aa9c1db1106",
    "sourceSha256": "788b995730573c40972fa2525ea5789525989bc89486577fcd9f1971c6b11727",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-RARES-C003": {
    "documentId": "ECO-CANCERS-RARES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "594145aab6d01fa0940085751fe96ea50347edc64ea72fa06d8dc01f46a4152c",
    "sourceSha256": "788b995730573c40972fa2525ea5789525989bc89486577fcd9f1971c6b11727",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-RARES-C004": {
    "documentId": "ECO-CANCERS-RARES",
    "theme": "CONSULTATION",
    "contentSha256": "22f456d0dbd699e1b4ffa5d5fa8e21c302a1dc403c8625ce3758db0b9e15c4f5",
    "sourceSha256": "788b995730573c40972fa2525ea5789525989bc89486577fcd9f1971c6b11727",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-RARES-C005": {
    "documentId": "ECO-CANCERS-RARES",
    "theme": "DEFINITION",
    "contentSha256": "8e6818fef0c222fd937b5cb8818a68de42f22d755259e4e3ed0a4bcefdf0c4d0",
    "sourceSha256": "788b995730573c40972fa2525ea5789525989bc89486577fcd9f1971c6b11727",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-RARES-C006": {
    "documentId": "ECO-CANCERS-RARES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "33c500694da17f28697bf36c30ace1a57e7458e2a0d5403b0490b806a6e6ffe6",
    "sourceSha256": "788b995730573c40972fa2525ea5789525989bc89486577fcd9f1971c6b11727",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-CANCERS-RARES-C007": {
    "documentId": "ECO-CANCERS-RARES",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "788b995730573c40972fa2525ea5789525989bc89486577fcd9f1971c6b11727",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LEUCEMIES-C001": {
    "documentId": "ECO-LEUCEMIES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "36855ed8cab9a1b9d98624d4297dea64dab2d4d28eca9bd7ef0651df2f873b5f",
    "sourceSha256": "cd37af8bf36a9f2a241be3a2680f6e79f0d96760e32245e830e7ab531027601f",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LEUCEMIES-C002": {
    "documentId": "ECO-LEUCEMIES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "4d9fb38700f9cd2ba7d8127b89db0ed1ead7298d2e0d37b62ad10e4bef7a5698",
    "sourceSha256": "cd37af8bf36a9f2a241be3a2680f6e79f0d96760e32245e830e7ab531027601f",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LEUCEMIES-C003": {
    "documentId": "ECO-LEUCEMIES",
    "theme": "SYMPTOMS",
    "contentSha256": "d09485bd31c0face0eb04fdcd5d59eda6ffc3209bb9041d0e5e0a550b7a9c00f",
    "sourceSha256": "cd37af8bf36a9f2a241be3a2680f6e79f0d96760e32245e830e7ab531027601f",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LEUCEMIES-C004": {
    "documentId": "ECO-LEUCEMIES",
    "theme": "DIAGNOSIS",
    "contentSha256": "163103275c8338accf774233f18ead7304d73968b0a2c36a043ffd2f53b73951",
    "sourceSha256": "cd37af8bf36a9f2a241be3a2680f6e79f0d96760e32245e830e7ab531027601f",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LEUCEMIES-C005": {
    "documentId": "ECO-LEUCEMIES",
    "theme": "STAGING",
    "contentSha256": "a7277bfb2d235502351af4d32f75e2c628a4dc98d4f15d3a9ed5a9fd711851ce",
    "sourceSha256": "cd37af8bf36a9f2a241be3a2680f6e79f0d96760e32245e830e7ab531027601f",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LEUCEMIES-C006": {
    "documentId": "ECO-LEUCEMIES",
    "theme": "TREATMENT",
    "contentSha256": "2e8cbd3eae4ecca37c662fa9e7001c67c591cabb2fcf551a54a5ee017f08ec31",
    "sourceSha256": "cd37af8bf36a9f2a241be3a2680f6e79f0d96760e32245e830e7ab531027601f",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LEUCEMIES-C007": {
    "documentId": "ECO-LEUCEMIES",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "cd37af8bf36a9f2a241be3a2680f6e79f0d96760e32245e830e7ab531027601f",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LYMPHOMES-C001": {
    "documentId": "ECO-LYMPHOMES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "d72b7a639392b19583874c2560e7aa6347d4624cc43b592ae3a46731e36c0acf",
    "sourceSha256": "40749d0dbcd434071af0e9be3c53e1ef23a05e6718cdc0b6a74ed3fe17076106",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LYMPHOMES-C002": {
    "documentId": "ECO-LYMPHOMES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "1925b816dc7472a7981c39efda32ba95a9c44842bff2ba4d7f7814a460296491",
    "sourceSha256": "40749d0dbcd434071af0e9be3c53e1ef23a05e6718cdc0b6a74ed3fe17076106",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LYMPHOMES-C003": {
    "documentId": "ECO-LYMPHOMES",
    "theme": "SYMPTOMS",
    "contentSha256": "03a1bb362f1abb604a086aaab59df7554d031b082e0fce6179b4b2ec1acf50e2",
    "sourceSha256": "40749d0dbcd434071af0e9be3c53e1ef23a05e6718cdc0b6a74ed3fe17076106",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LYMPHOMES-C004": {
    "documentId": "ECO-LYMPHOMES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "1b3e9eecec426f623f203676c33502f3893a6b5cd1ce91593f7870e005c09fb8",
    "sourceSha256": "40749d0dbcd434071af0e9be3c53e1ef23a05e6718cdc0b6a74ed3fe17076106",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LYMPHOMES-C005": {
    "documentId": "ECO-LYMPHOMES",
    "theme": "STAGING",
    "contentSha256": "fd16760409716a9054c5904987aff798f1b5d1eb151197f0020fc85e5a03c3e8",
    "sourceSha256": "40749d0dbcd434071af0e9be3c53e1ef23a05e6718cdc0b6a74ed3fe17076106",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LYMPHOMES-C006": {
    "documentId": "ECO-LYMPHOMES",
    "theme": "TREATMENT",
    "contentSha256": "21ba2ecd660d4424ca4aab9ee8069d67462aec1660455c71d800c90ff1330eac",
    "sourceSha256": "40749d0dbcd434071af0e9be3c53e1ef23a05e6718cdc0b6a74ed3fe17076106",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-LYMPHOMES-C007": {
    "documentId": "ECO-LYMPHOMES",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "40749d0dbcd434071af0e9be3c53e1ef23a05e6718cdc0b6a74ed3fe17076106",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-MYELOME-C001": {
    "documentId": "ECO-MYELOME",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "489334ee1be3659e16d725b275aa8098782f6302069accbfdcf99cb2a6ffe56e",
    "sourceSha256": "4fec177d95bdb97b17c7585156b9b898bf879f8180ce1935b63649423dea62b3",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-MYELOME-C002": {
    "documentId": "ECO-MYELOME",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "fa39c42c03288a76a2bcbbe5c46a94bd7ca9a9374f7735565e49ae885af359f6",
    "sourceSha256": "4fec177d95bdb97b17c7585156b9b898bf879f8180ce1935b63649423dea62b3",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-MYELOME-C003": {
    "documentId": "ECO-MYELOME",
    "theme": "SYMPTOMS",
    "contentSha256": "5a86854bf33832a63df5ba46ba4bb8d811339b3a04a73113c27f8d16413f225e",
    "sourceSha256": "4fec177d95bdb97b17c7585156b9b898bf879f8180ce1935b63649423dea62b3",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-MYELOME-C004": {
    "documentId": "ECO-MYELOME",
    "theme": "DIAGNOSIS",
    "contentSha256": "9f090a6e0d7ef546a716508959df466a946e9dcf8cb993196d7e48caa8079e7f",
    "sourceSha256": "4fec177d95bdb97b17c7585156b9b898bf879f8180ce1935b63649423dea62b3",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-MYELOME-C005": {
    "documentId": "ECO-MYELOME",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "b74aabb50ec1d310cf093da9f226f0e8f71bfa69a7732546421ab23810c27e19",
    "sourceSha256": "4fec177d95bdb97b17c7585156b9b898bf879f8180ce1935b63649423dea62b3",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-MYELOME-C006": {
    "documentId": "ECO-MYELOME",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "889a8af565356c35836234b0c3d5442e435a0c2be7211a09923e95b671193493",
    "sourceSha256": "4fec177d95bdb97b17c7585156b9b898bf879f8180ce1935b63649423dea62b3",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-MYELOME-C007": {
    "documentId": "ECO-MYELOME",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "4fec177d95bdb97b17c7585156b9b898bf879f8180ce1935b63649423dea62b3",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-SARCOMES-C001": {
    "documentId": "ECO-SARCOMES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "24376435a9502f4fd4972df10f572a18f736c98995d26be6720c60d7de8fea1e",
    "sourceSha256": "623cb02ed4f76b988fc1d85888cace5eb7802c5629a3eb8a1d408d33bfbdd4a2",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-SARCOMES-C002": {
    "documentId": "ECO-SARCOMES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "7f28efb01fa6aea9f62a3c8a6b79f4e0fab7fae5ec2ee04c9f254bc29da40082",
    "sourceSha256": "623cb02ed4f76b988fc1d85888cace5eb7802c5629a3eb8a1d408d33bfbdd4a2",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-SARCOMES-C003": {
    "documentId": "ECO-SARCOMES",
    "theme": "SYMPTOMS",
    "contentSha256": "f5624416950f3e87e722bbd11e72384d9c8c6a5157db8ccc10b5bd2c2d4657e2",
    "sourceSha256": "623cb02ed4f76b988fc1d85888cace5eb7802c5629a3eb8a1d408d33bfbdd4a2",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-SARCOMES-C004": {
    "documentId": "ECO-SARCOMES",
    "theme": "DIAGNOSIS",
    "contentSha256": "e18246e8bcf528c47803287a36293ae1cf4fe9d35f9b8d8bace18763639afc6b",
    "sourceSha256": "623cb02ed4f76b988fc1d85888cace5eb7802c5629a3eb8a1d408d33bfbdd4a2",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-SARCOMES-C005": {
    "documentId": "ECO-SARCOMES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "5371b4ffc3bad61cd4170b1d7e489d65c7faa0eef8e6b7611f964fe4c758af03",
    "sourceSha256": "623cb02ed4f76b988fc1d85888cace5eb7802c5629a3eb8a1d408d33bfbdd4a2",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-SARCOMES-C006": {
    "documentId": "ECO-SARCOMES",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "d0d79e17c1029d8e505fc522a875bbbe74f68a7f01e3b08e87be52c050847c2a",
    "sourceSha256": "623cb02ed4f76b988fc1d85888cace5eb7802c5629a3eb8a1d408d33bfbdd4a2",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-SARCOMES-C007": {
    "documentId": "ECO-SARCOMES",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "623cb02ed4f76b988fc1d85888cace5eb7802c5629a3eb8a1d408d33bfbdd4a2",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-TUMEURS-CERVEAU-C001": {
    "documentId": "ECO-TUMEURS-CERVEAU",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "ae79c4190b145a8f85be65860fbb9aad0286d6c59baa9fee66ad28cf42ad42c6",
    "sourceSha256": "99f71d66093c48fea1bbbdbba540437d88479d6cfce4fd009348d1e21052aa42",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-TUMEURS-CERVEAU-C002": {
    "documentId": "ECO-TUMEURS-CERVEAU",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "baa0a69051cea6ee87bbd2da3e2c9e574d3482cd3d3f5eaf68d2558e51bd18fe",
    "sourceSha256": "99f71d66093c48fea1bbbdbba540437d88479d6cfce4fd009348d1e21052aa42",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-TUMEURS-CERVEAU-C003": {
    "documentId": "ECO-TUMEURS-CERVEAU",
    "theme": "SYMPTOMS",
    "contentSha256": "4d05814b98d72eade64bbb31ff228a6a763bb98761434705ffba5fa8f4dfa84e",
    "sourceSha256": "99f71d66093c48fea1bbbdbba540437d88479d6cfce4fd009348d1e21052aa42",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-TUMEURS-CERVEAU-C004": {
    "documentId": "ECO-TUMEURS-CERVEAU",
    "theme": "DIAGNOSIS",
    "contentSha256": "894f4fdb9513edbb61b7441f9771d2a808cc3207f47bfd0d89221109543292ed",
    "sourceSha256": "99f71d66093c48fea1bbbdbba540437d88479d6cfce4fd009348d1e21052aa42",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-TUMEURS-CERVEAU-C005": {
    "documentId": "ECO-TUMEURS-CERVEAU",
    "theme": "STAGING",
    "contentSha256": "1e27057b1280853e019ef3addbaa898e61d7cc3ee09eabee452eb0b9817c5481",
    "sourceSha256": "99f71d66093c48fea1bbbdbba540437d88479d6cfce4fd009348d1e21052aa42",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-TUMEURS-CERVEAU-C006": {
    "documentId": "ECO-TUMEURS-CERVEAU",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "d91c901b38322573050750a426994ca85c51d5b66adf173e0a23006d2b59628b",
    "sourceSha256": "99f71d66093c48fea1bbbdbba540437d88479d6cfce4fd009348d1e21052aa42",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-TUMEURS-CERVEAU-C007": {
    "documentId": "ECO-TUMEURS-CERVEAU",
    "theme": "CONSULTATION",
    "contentSha256": "a2cc75eec9cb4238f6bd901d499fadb7f9f4a33d6b67c544f5ccb42fe24f76d0",
    "sourceSha256": "99f71d66093c48fea1bbbdbba540437d88479d6cfce4fd009348d1e21052aa42",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-COMPRENDRE-C002": {
    "documentId": "ECO-COMPRENDRE",
    "theme": "DEFINITION",
    "contentSha256": "2a2737a0236a297b2ba6ed1b38e1b49e35f4357f9e02f049c02f8c6f99382aba",
    "sourceSha256": "e373a9ebe5c4cfcee3696f2e9db7f4ab633a957ac4181140ce1aa93a5e7d5c7d",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-COMPRENDRE-C003": {
    "documentId": "ECO-COMPRENDRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "3639e4650f346e826e844ba6a3efc16e7400451102595e0050a73a9e2fbac7a7",
    "sourceSha256": "e373a9ebe5c4cfcee3696f2e9db7f4ab633a957ac4181140ce1aa93a5e7d5c7d",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-COMPRENDRE-C005": {
    "documentId": "ECO-COMPRENDRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "b9319bdc0a2fff685d565c89f741687de9687f36d5e9182e9e8a7836138834f2",
    "sourceSha256": "e373a9ebe5c4cfcee3696f2e9db7f4ab633a957ac4181140ce1aa93a5e7d5c7d",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-COMPRENDRE-C009": {
    "documentId": "ECO-COMPRENDRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "5abd248b468bb6b6eb6af78edd26f0837a38d03e9362d596d5a27f36b08cac34",
    "sourceSha256": "e373a9ebe5c4cfcee3696f2e9db7f4ab633a957ac4181140ce1aa93a5e7d5c7d",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-COMPRENDRE-C013": {
    "documentId": "ECO-COMPRENDRE",
    "theme": "SCREENING",
    "contentSha256": "2326fe69b8cf9e2e0703ef111250ce37d710a721bdccf0338d1b74b27fd7f1f5",
    "sourceSha256": "e373a9ebe5c4cfcee3696f2e9db7f4ab633a957ac4181140ce1aa93a5e7d5c7d",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-COMPRENDRE-C014": {
    "documentId": "ECO-COMPRENDRE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "48aa67d301d6496eed238a4b2884bb55beb15d73c70a1bb818ae4c90f5c588b5",
    "sourceSha256": "e373a9ebe5c4cfcee3696f2e9db7f4ab633a957ac4181140ce1aa93a5e7d5c7d",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-PREVENTION-C002": {
    "documentId": "ECO-PREVENTION",
    "theme": "PREVENTION",
    "contentSha256": "0717984ea55e7dd0a2bdd9adf15e296bc46298be5bfe199df519ecc098b6be84",
    "sourceSha256": "16e977e1a58ab191fb20826178d6f50cc3b7ccc24e686d65f33406ab86a1d2d9",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-PREVENTION-C007": {
    "documentId": "ECO-PREVENTION",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "325a444a22dcb4f632ae96b36f57d11399b5ca334b1776f91f62ff4f687a83e0",
    "sourceSha256": "16e977e1a58ab191fb20826178d6f50cc3b7ccc24e686d65f33406ab86a1d2d9",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-PREVENTION-C008": {
    "documentId": "ECO-PREVENTION",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "aa4f865cba0a6e8c1e7120da1a18421d854b190b6283d4d38737d0fbcd64ddeb",
    "sourceSha256": "16e977e1a58ab191fb20826178d6f50cc3b7ccc24e686d65f33406ab86a1d2d9",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-PREVENTION-C009": {
    "documentId": "ECO-PREVENTION",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "9c49c691025eb405d258120e6defe1b217b0253cc6919971d25f948df8006db8",
    "sourceSha256": "16e977e1a58ab191fb20826178d6f50cc3b7ccc24e686d65f33406ab86a1d2d9",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C003": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "PREVENTION",
    "contentSha256": "75fea0dc017af397c3d92d9e8c2cd202ceb36bf9ece78b4513620044113bf0c7",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C005": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "DIAGNOSIS",
    "contentSha256": "beadb4b9d0de93fc39675c8b7eaea40268c4b05048d37b69e4cce2d001d363db",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C006": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "DIAGNOSIS",
    "contentSha256": "6580d21e033908f07e205f2affd3c4ab8315917106b5c04abf579f55a6b9f323",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C007": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "1db87fe827984f230ca305a1c17dfd5d83a962b8e613dec1342d2f08d6fbdddb",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C009": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "eb47c23545c88b5cca681d72809d64c4cf821ef6ce2a5891f64c10d8d912ff4a",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C010": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "69111206b58dd5df37efced38f80eb034aa789396a0b59c1bcbdbc090128882f",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C011": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "eb19fc2b56d46dd7f399f684774ba9d417ebe380f229843cb44cb2e7544b98cf",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C012": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "1d0180c96823fd41232807b1588a67ffe0ad98f0856f41a4c0c0de138ccf9127",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C013": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "b07e990562cc8ec8be2a61447b5ddf4a992ae258edf5547c2920f121f4f649ae",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C015": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "e1289d079e9ff6f38d3f9d42d64abd2e9916a5cdac8111c32b6c3abb5b7f7990",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C016": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "4a90ba309ce5de1075fe1a5c2d7a813a6966cf34ee5a5dbf218c9bd41126097b",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C017": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "a301fd3d7c9f9d96761656e84e6104b2c240b692984914529c6e6dc7714886fc",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C018": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "b62d28c44ad5e5b9c69c8972319920b38c7e47ab169bf04dfb3942c1a045613b",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C019": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "9c7e4a9913101915e68ac40f3d4c0856576ec88cbd7c1e1b00fb0a3590b66ddb",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C020": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "65b6c08d82ff841fe78903e28f19ba2f8323f7e0d755b747bf774d8c5bef9b77",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C021": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "8216897789aaf737fcad7a9049cb50b0db4081c16fa74c58cb1b10bde96ff2e3",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C022": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "26a0a07796366d84fc0344edea13ae721d94640c04c20d90d4c97c41724f3cbb",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C024": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "034108b4b6316dd9dbf789a321b97ec9690db5db6417debfc1ebc57be2e54dd3",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C025": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "3a61a4c82dcf37afb16b0519decb3b9e75f016d098c9c2fcde7e2be3b139e293",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C026": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "65b27c8afb9999e813edf4adbb89be5beaefd6977f296cad33f3e5a51244ff2a",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C027": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "GENERAL_INFORMATION",
    "contentSha256": "0f8db0624c82ef9e8bda11c2c07449af8b26616a0ba178dd92d0ffb7f5109111",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  },
  "ECO-DEPISTAGE-C028": {
    "documentId": "ECO-DEPISTAGE",
    "theme": "CONSULTATION",
    "contentSha256": "7ead688af75de94e9271e7e85997c4891f8f2a39188785263c61590de2c905f9",
    "sourceSha256": "176eed92cd96a2a0fc6036fb17efa628407f8e12de9a1f90b462a89bec640425",
    "evidenceMappingStatus": "CANDIDATES_ONLY"
  }
};
