export interface DepartmentMeta {
  key: string;
  instituteSlug: string;
  slug: string;
  officialUrl: string;
  headUk: string;
  addressUk: string;
  emails: string[];
  phones: string[];
  socials: { label: string; url: string }[];
  summaryUk: string;
}

export const DEPARTMENTS_META: Record<string, DepartmentMeta> = {
  "/ikni/asu": {
    "key": "/ikni/asu",
    "instituteSlug": "/ikni",
    "slug": "asu",
    "officialUrl": "https://lpnu.ua/asu",
    "headUk": "д.т.н., проф. Теслюк Василь Миколайович",
    "addressUk": "вул. С. Бандери 28а, 5-й навчальний корпус, кім. 801",
    "emails": [
      "asu.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-47"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/ACSDepartment"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/asu_lpnu"
      }
    ],
    "summaryUk": ""
  },
  "/ikni/ism": {
    "key": "/ikni/ism",
    "instituteSlug": "/ikni",
    "slug": "ism",
    "officialUrl": "https://lpnu.ua/ism",
    "headUk": "д.т.н., проф. Досин Дмитро Григорович",
    "addressUk": "вул. Митрополита Андрея 5, 4 -й н.к., кім. 122а",
    "emails": [
      "ism.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-38",
      "(032) 258-26-38"
    ],
    "socials": [
      {
        "label": "ism.lpnu.ua",
        "url": "http://ism.lpnu.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/isn.department/?pnref=story"
      },
      {
        "label": "vandrunyk.github.io",
        "url": "https://vandrunyk.github.io/ICM-360/"
      },
      {
        "label": "agiliway.com",
        "url": "https://www.agiliway.com/uk-ua/golovna/"
      },
      {
        "label": "lpnu.ua",
        "url": "https://lpnu.ua/news/lvivska-politekhnika-zadaie-novyi-trend-v-osviti"
      }
    ],
    "summaryUk": "Вступники Львівської політехніки 2026 року, які отримали 200 балів на НМТ або мають перемоги в олімпіадах, МАН чи конкурсі InventorUA, отримали спеціальну можливість фінансової підтримки на перший рік навчання згідно ініціативи TALENT BOOST: FUTURE MAKERS Благодійного фонду «Львівська політехніка: Майбутнє». В межах цієї ініціативи ІТ-Компанія Agiliway започатковує 2 стипенді ї для вступників освітніх програм кафедри ICM: • “Системний аналіз та наука про дані” (1 стипендія) • “Розподілені інформаційні системи та технології“ (1 стипендія) Детальніше про ініціативу та як стати її учасником."
  },
  "/ikni/itvs": {
    "key": "/ikni/itvs",
    "instituteSlug": "/ikni",
    "slug": "itvs",
    "officialUrl": "https://lpnu.ua/itvs",
    "headUk": "к.т.н., доцент, Кустра Наталія Омельянівна",
    "addressUk": "вул. С. Бандери 28а, 5-й н.к., кім. 913",
    "emails": [
      "itvs.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-79"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/ITVSDepartment"
      }
    ],
    "summaryUk": ""
  },
  "/ikni/nnvts": {
    "key": "/ikni/nnvts",
    "instituteSlug": "/ikni",
    "slug": "nnvts",
    "officialUrl": "https://lpnu.ua/nnvts",
    "headUk": "",
    "addressUk": "",
    "emails": [],
    "phones": [],
    "socials": [],
    "summaryUk": ""
  },
  "/ikni/pz": {
    "key": "/ikni/pz",
    "instituteSlug": "/ikni",
    "slug": "pz",
    "officialUrl": "https://lpnu.ua/pz",
    "headUk": "к.т.н., доц.  Сенів Максим Михайлович",
    "addressUk": "79013, м. Львів, вул. C. Бандери, 28a 5-й навчальний корпус, кім. 811",
    "emails": [
      "pz.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-78",
      "(032) 258-23-77"
    ],
    "socials": [
      {
        "label": "pz.lpnu.ua",
        "url": "https://pz.lpnu.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/SoftwareDepartmentNULP"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/pz_lpnu/?hl=uk"
      }
    ],
    "summaryUk": ""
  },
  "/ikni/prl": {
    "key": "/ikni/prl",
    "instituteSlug": "/ikni",
    "slug": "prl",
    "officialUrl": "https://lpnu.ua/prl",
    "headUk": "д.філол.н., проф. Левченко Олена Петрівна",
    "addressUk": "вул. Степана Бандери 30, 5-й н.к., кім. 407",
    "emails": [
      "pl.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-00",
      "(032) 258-21-38",
      "(032) 258-23-28"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/share/1A3XYVgvkk/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/pl_lpnu?igsh=MWMzaG1zOHZuenNucQ%3D%3D"
      }
    ],
    "summaryUk": ""
  },
  "/ikni/sap": {
    "key": "/ikni/sap",
    "instituteSlug": "/ikni",
    "slug": "sap",
    "officialUrl": "https://lpnu.ua/sap",
    "headUk": "д.т.н., проф. Мельник Михайло Романович",
    "addressUk": "вул. Митрополита Андрея 3, 4 -й н.к., кім. 324",
    "emails": [
      "sap.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-74"
    ],
    "socials": [
      {
        "label": "cad.lpnu.ua",
        "url": "https://cad.lpnu.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/departmentCDS"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/cad_nulp/"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UC5k442CPOLDKtxbqZWJrY1g"
      }
    ],
    "summaryUk": ""
  },
  "/ikni/svr": {
    "key": "/ikni/svr",
    "instituteSlug": "/ikni",
    "slug": "svr",
    "officialUrl": "https://lpnu.ua/svr",
    "headUk": "к.т.н., доц. Марікуца Уляна Богданівна",
    "addressUk": "вул.Князя Романа 5, 20 -й н.к., кім. 203",
    "emails": [
      "VRS.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-31-07"
    ],
    "socials": [
      {
        "label": "xr.net.ua",
        "url": "https://xr.net.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/profile.php?id=61571870073004"
      }
    ],
    "summaryUk": ""
  },
  "/ikni/sshi": {
    "key": "/ikni/sshi",
    "instituteSlug": "/ikni",
    "slug": "sshi",
    "officialUrl": "https://lpnu.ua/sshi",
    "headUk": "доктор філософії Басистюк Олег Андрійович",
    "addressUk": "кім. 126, 20-й навчальний корпус вул. Князя Романа, 5, м. Львів, 79005",
    "emails": [
      "ai.dept@lpnu.ua"
    ],
    "phones": [
      "(0322) 25-83-110"
    ],
    "socials": [
      {
        "label": "aidept.com.ua",
        "url": "https://aidept.com.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/share/1A48b66KhS/?mibextid=wwXIfr"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/ai_lpnu?igsh=MWNhMTI4M2Z0Mmdwag"
      },
      {
        "label": "LinkedIn",
        "url": "https://linkedin.com/in/ai-lviv"
      },
      {
        "label": "YouTube",
        "url": "https://youtu.be/ng2SFLNYtj"
      },
      {
        "label": "tiktok.com",
        "url": "https://www.tiktok.com/@ai_lpnu?_r=1&amp;_t=ZM-91uj4OQPIIG"
      }
    ],
    "summaryUk": ""
  },
  "/ikta/bit": {
    "key": "/ikta/bit",
    "instituteSlug": "/ikta",
    "slug": "bit",
    "officialUrl": "https://lpnu.ua/bit",
    "headUk": "д.т.н., проф., проф.  Журавель Ігор Михайлович",
    "addressUk": "вул. Кн. Романа 1, м. Львів, 79013; 19-й н.к., кімн. 219",
    "emails": [
      "bit.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-30-77"
    ],
    "socials": [],
    "summaryUk": "Кафедра безпеки інформаційних технологій створена на початку 2010 р. на основі кафедри захисту інформації Національного університету «Львівська політехніка» ."
  },
  "/ikta/eom": {
    "key": "/ikta/eom",
    "instituteSlug": "/ikta",
    "slug": "eom",
    "officialUrl": "https://lpnu.ua/eom",
    "headUk": "д.т.н., Рудик Юрій Іванович",
    "addressUk": "вул. Ст. Бандери 28а, 5-й н.к., кім. 503",
    "emails": [
      "eom.dept@lpnu.ua",
      "yurii.i.rudyk@lpnu.ua"
    ],
    "phones": [
      "(032) 258-24-57",
      "(032) 258-21-96"
    ],
    "socials": [
      {
        "label": "eom.lpnu.ua",
        "url": "https://eom.lpnu.ua/"
      }
    ],
    "summaryUk": ""
  },
  "/ikta/zi": {
    "key": "/ikta/zi",
    "instituteSlug": "/ikta",
    "slug": "zi",
    "officialUrl": "https://lpnu.ua/zi",
    "headUk": "д.т.н., проф. Опірський Іван Романович",
    "addressUk": "вул. Князя Романа 1, 19-й н.к., кім. 204",
    "emails": [
      "zi.dept@lpnu.ua"
    ],
    "phones": [
      "258 - 30 - 59 (факс)",
      "258 - 30 - 60"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ikta/ivt": {
    "key": "/ikta/ivt",
    "instituteSlug": "/ikta",
    "slug": "ivt",
    "officialUrl": "https://lpnu.ua/ivt",
    "headUk": "д.т.н., проф. Бубела Тетяна Зиновіївна",
    "addressUk": "вул. С. Бандери 28а, 5-й н.к., кім. 710",
    "emails": [
      "ivt.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-23-94",
      "(032) 258-26-19"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/profile.php?id=61576217456753"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/department_ivt?igsh=OHY1MG9pYzFwcThk"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UCaqs5FVs0wW8bYeSfB0F6Bw"
      }
    ],
    "summaryUk": ""
  },
  "/ikta/imr": {
    "key": "/ikta/imr",
    "instituteSlug": "/ikta",
    "slug": "imr",
    "officialUrl": "https://lpnu.ua/imr",
    "headUk": "д.т.н., проф. Тихан Мирослав Олексійович",
    "addressUk": "вул. Кн. Романа 1/3, 19-й н.к., кім. 117",
    "emails": [
      "ptm.dept@lpnu.ua",
      "ptm@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-30-41"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ikta/ksa": {
    "key": "/ikta/ksa",
    "instituteSlug": "/ikta",
    "slug": "ksa",
    "officialUrl": "https://lpnu.ua/ksa",
    "headUk": "",
    "addressUk": "вул. С. Бандери 28а, 5-й н.к, кім. 601",
    "emails": [
      "ksa.dept@lpnu.ua",
      "ksa@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-24-64",
      "(032) 258-21-97"
    ],
    "socials": [
      {
        "label": "csa.lpnu.ua",
        "url": "https://csa.lpnu.ua/"
      }
    ],
    "summaryUk": ""
  },
  "/ikta/sks": {
    "key": "/ikta/sks",
    "instituteSlug": "/ikta",
    "slug": "sks",
    "officialUrl": "https://lpnu.ua/sks",
    "headUk": "д.т.н., проф. Кочан Роман Володимирович",
    "addressUk": "вул. С. Бандери 28а, 5-й н.к., кім. 903",
    "emails": [
      "sks.dept@lpnu.ua",
      "roman.v.kochan@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-44",
      "(032) 258-27-22"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ikte/ezikt": {
    "key": "/ikte/ezikt",
    "instituteSlug": "/ikte",
    "slug": "ezikt",
    "officialUrl": "https://lpnu.ua/ezikt",
    "headUk": "д.т.н., проф. Фечан Андрій Васильович",
    "addressUk": "вул. Професорська 2, 11-й н.к., кім. 113",
    "emails": [
      "ezikt.dept@lpnu.ua",
      "Andrii.V.Fechan@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-06"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0-%D0%B5%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BD%D0%BD%D0%B8%D1%85-%D0%B7%D0%B0%D1%81%D0%BE%D0%B1%D1%96%D0%B2-%D1%96%D0%BD%D1%84%D0%BE%D1%80%D0%BC%D0%B0%D1%86%D1%96%D0%B9%D0%BD%D0%BE-%D0%BA%D0%BE%D0%BC%D0%BF%D1%8E%D1%82%D0%B5%D1%80%D0%BD%D0%B8%D1%85-%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D1%96%D0%B9-101158362168412"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/ezikt_lpnu"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UCvM1ZOUZ0kpSb6ww5QkgcSQ"
      }
    ],
    "summaryUk": ""
  },
  "/ikte/eli": {
    "key": "/ikte/eli",
    "instituteSlug": "/ikte",
    "slug": "eli",
    "officialUrl": "https://lpnu.ua/eli",
    "headUk": "",
    "addressUk": "пл. Св. Юра 1, 3-й н.к., кім. 118",
    "emails": [
      "ele.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-81",
      "(032) 258-21-73",
      "(032) 258-21-57",
      "(032) 258-26-03"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/ELIdepartment"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/eli_lpnu"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UClpsRjklt9jWJ5QAWbBmvbQ"
      }
    ],
    "summaryUk": ""
  },
  "/ikte/ikt": {
    "key": "/ikte/ikt",
    "instituteSlug": "/ikte",
    "slug": "ikt",
    "officialUrl": "https://lpnu.ua/ikt",
    "headUk": "д.т.н., проф. Климаш Михайло Миколайович",
    "addressUk": "вул. Професорська 2, 11-й н.к., кім. 302",
    "emails": [
      "tk.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27 43",
      "(032) 258-24-44"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ikte/npe": {
    "key": "/ikte/npe",
    "instituteSlug": "/ikte",
    "slug": "npe",
    "officialUrl": "https://lpnu.ua/npe",
    "headUk": "к.т.н., доцент Нічкало Степан Ігорович",
    "addressUk": "пл. Св. Юра 1, 3-й н. к., кім. 323",
    "emails": [
      "npe.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-27",
      "(032) 258-21-53"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/groups/517444208927532/"
      }
    ],
    "summaryUk": ""
  },
  "/ikte/pasi": {
    "key": "/ikte/pasi",
    "instituteSlug": "/ikte",
    "slug": "pasi",
    "officialUrl": "https://lpnu.ua/pasi",
    "headUk": "д.т.н., професор Горбатий Іван Володимирович",
    "addressUk": "вул. Професорська 2, 11-й н.к., кім. 105",
    "emails": [
      "pasi.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-56"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/kafedrapasi/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/kafedrapasi"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/@kafedraPASI"
      }
    ],
    "summaryUk": ""
  },
  "/ikte/rets": {
    "key": "/ikte/rets",
    "instituteSlug": "/ikte",
    "slug": "rets",
    "officialUrl": "https://lpnu.ua/rets",
    "headUk": "к.т.н, доц. Бачик Дарія Романівна",
    "addressUk": "вул. Професорська 2, 11-й н.к., кім. 203",
    "emails": [
      "rets.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-19"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/rets.nulp.ua"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/rets.lpnu.ua"
      }
    ],
    "summaryUk": ""
  },
  "/imfn/vm": {
    "key": "/imfn/vm",
    "instituteSlug": "/imfn",
    "slug": "vm",
    "officialUrl": "https://lpnu.ua/vm",
    "headUk": "",
    "addressUk": "вул. Митрополита Андрея 5,4-й н.к.,кім. 218",
    "emails": [
      "vm.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-40"
    ],
    "socials": [
      {
        "label": "vmath.lpnu.ua",
        "url": "https://vmath.lpnu.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/vm.lp.info"
      }
    ],
    "summaryUk": ""
  },
  "/imfn/kzf": {
    "key": "/imfn/kzf",
    "instituteSlug": "/imfn",
    "slug": "kzf",
    "officialUrl": "https://lpnu.ua/kzf",
    "headUk": "к.т.н. Семків Ігор Володимирович",
    "addressUk": "вул. С. Бандери 12, Головний корпус, кім. 136",
    "emails": [
      "kzf.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-13",
      "(032) 258-27-66"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/imfn/mi": {
    "key": "/imfn/mi",
    "instituteSlug": "/imfn",
    "slug": "mi",
    "officialUrl": "https://lpnu.ua/mi",
    "headUk": "д.політ.н., проф. Гулай Василь Васильович",
    "addressUk": "пл. Святого Юра 1, 3-й н.к., кім. 126",
    "emails": [
      "mi.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-24-76"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/kafedrami.lpnu"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/kafedrami_lpnu"
      },
      {
        "label": "tiktok.com",
        "url": "https://www.tiktok.com/@kafedrami"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/@Miznarodnainformacia"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/mi_masters_lpnu/"
      },
      {
        "label": "docs.google.com",
        "url": "https://docs.google.com/forms/d/1wOl3qF2Fo3bN1Kl0FGRYPQldDCE2OnZkKYAjXDvHCOM/edit"
      }
    ],
    "summaryUk": ""
  },
  "/imfn/omp": {
    "key": "/imfn/omp",
    "instituteSlug": "/imfn",
    "slug": "omp",
    "officialUrl": "https://lpnu.ua/omp",
    "headUk": "д.ф.-м.н., проф. Демків Ігор Іванович",
    "addressUk": "вул. Митрополита Андрея 5, 4-й н.к., кім. 222",
    "emails": [
      "omp.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-74"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/CMPDepartment"
      }
    ],
    "summaryUk": ""
  },
  "/imfn/pm": {
    "key": "/imfn/pm",
    "instituteSlug": "/imfn",
    "slug": "pm",
    "officialUrl": "https://lpnu.ua/pm",
    "headUk": "д.ф-м.н, проф. Маркович Богдан Михайлович",
    "addressUk": "вул. Митрополита Андрея 5, 4-й н.к., кім. 213",
    "emails": [
      "pm.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-23-68",
      "(096) 461-71-75"
    ],
    "socials": [
      {
        "label": "amath.lp.edu.ua",
        "url": "http://amath.lp.edu.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/applymathlp"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/apply_math_lp?igsh=NDhzdHUzNDY2ZmR2"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/@user-wv3wj5nv7e"
      }
    ],
    "summaryUk": ""
  },
  "/imfn/pfn": {
    "key": "/imfn/pfn",
    "instituteSlug": "/imfn",
    "slug": "pfn",
    "officialUrl": "https://lpnu.ua/pfn",
    "headUk": "д.т.н., старший дослідник Іващишин Федір Олегович",
    "addressUk": "вул. Устияновича 5, 10-й н.к.,кім. 32",
    "emails": [
      "pfn.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-08",
      "+380 99 379 67 07"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/pfn.lvivpolytechnic/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/pfn.lviv/"
      }
    ],
    "summaryUk": ""
  },
  "/iard/ap": {
    "key": "/iard/ap",
    "instituteSlug": "/iard",
    "slug": "ap",
    "officialUrl": "https://lpnu.ua/ap",
    "headUk": "д.т.н., проф. Габрель Микола Михайлович",
    "addressUk": "вул. С. Бандери 12, Головний корпус, кім. 334",
    "emails": [
      "ap.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-22"
    ],
    "socials": [
      {
        "label": "docs.google.com",
        "url": "https://docs.google.com/forms/d/e/1FAIpQLSegu05tlnN2JCkkcQHlRsQmtb003ugm58zKjKjYt7d9HRw2ZQ/viewform"
      }
    ],
    "summaryUk": "Анкетування здобувачів вищої освіти другого (магістерського) рівня ОП Архітектура та містобудування щодо пропозицій удосконалення освітньої програми другого (магістерського) рівня"
  },
  "/iard/api": {
    "key": "/iard/api",
    "instituteSlug": "/iard",
    "slug": "api",
    "officialUrl": "https://lpnu.ua/api",
    "headUk": "доктор архітектури, проф. Гнесь Ігор Петрович",
    "addressUk": "вул. С. Бандери 12, Головний корпус, кім. 316",
    "emails": [
      "api.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-42"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/iard/atr": {
    "key": "/iard/atr",
    "instituteSlug": "/iard",
    "slug": "atr",
    "officialUrl": "https://lpnu.ua/atr",
    "headUk": "к.арх., Каплінська Мар'яна Василівна",
    "addressUk": "вул. С. Бандери 12, Головний корпус, каб. 326, 327",
    "emails": [
      "ar.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-22-08"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/kafedraatr/"
      }
    ],
    "summaryUk": ""
  },
  "/iard/vdm": {
    "key": "/iard/vdm",
    "instituteSlug": "/iard",
    "slug": "vdm",
    "officialUrl": "https://lpnu.ua/vdm",
    "headUk": "к. мист., професор Штець Віктор Олексійович",
    "addressUk": "вул. Січових Стрільців, 7",
    "emails": [
      "vdm.dept@lpnu.ua"
    ],
    "phones": [],
    "socials": [
      {
        "label": "vdm.lpnu.ua",
        "url": "https://vdm.lpnu.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/visualdesignandart"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/vdm_lpnu/"
      }
    ],
    "summaryUk": "Кафедра візуального дизайну і мистецтва – це науково-навчальний підрозділ Інституту архітектури та дизайну Національного університету «Львівська політехніка», який забезпечує підготовку бакалаврів, магістрів та аспірантів за спеціальністю «Дизайн»."
  },
  "/iard/das": {
    "key": "/iard/das",
    "instituteSlug": "/iard",
    "slug": "das",
    "officialUrl": "https://lpnu.ua/das",
    "headUk": "д.арх., проф. Проскуряков Віктор Іванович",
    "addressUk": "вул. С. Бандери 12, Головний корпус, кім. 329",
    "emails": [
      "DAS.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-34"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/iard/doa": {
    "key": "/iard/doa",
    "instituteSlug": "/iard",
    "slug": "doa",
    "officialUrl": "https://lpnu.ua/doa",
    "headUk": "д.арх., доц. Павлів Андрій Петрович",
    "addressUk": "вул. С. Бандери 12, Головний корпус, кім. 325, 311",
    "emails": [
      "DOA.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-36"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/iard/mb": {
    "key": "/iard/mb",
    "instituteSlug": "/iard",
    "slug": "mb",
    "officialUrl": "https://lpnu.ua/mb",
    "headUk": "д. арх., доц. Ідак Юлія Володимирівна",
    "addressUk": "вул. С. Бандери 12, Головний корпус, кім. 323, Львів, 79013",
    "emails": [
      "MB.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-28"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/kafedra.mb.lpnu/"
      }
    ],
    "summaryUk": "Кафедра містобудування є структурним підрозділом Національного університету « Львівська політехніка » ."
  },
  "/ibib/adm": {
    "key": "/ibib/adm",
    "instituteSlug": "/ibib",
    "slug": "adm",
    "officialUrl": "https://lpnu.ua/adm",
    "headUk": "",
    "addressUk": "вул. Старосольських 6, 2-й н.к., кім. 306",
    "emails": [
      "adm.dept@lpnu.ua",
      "khrystyna.s.sobol@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-17"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/ADM.LPNU/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/adm_lpnu"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/@adm_lpnu"
      }
    ],
    "summaryUk": ""
  },
  "/ibib/bv": {
    "key": "/ibib/bv",
    "instituteSlug": "/ibib",
    "slug": "bv",
    "officialUrl": "https://lpnu.ua/bv",
    "headUk": "д.т.н., проф. Саницький Мирослав Андрійович",
    "addressUk": "вул. Карпінського 6, 2-й н.к., кім. 419",
    "emails": [
      "bv.dept@lpnu.ua",
      "ibid-bv@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-25-41"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ibib/bkm": {
    "key": "/ibib/bkm",
    "instituteSlug": "/ibib",
    "slug": "bkm",
    "officialUrl": "https://lpnu.ua/bkm",
    "headUk": "д.т.н., професор Хміль Роман Євгенович",
    "addressUk": "вул. Карпінського 6, 2-й н.к., кім. 208",
    "emails": [
      "bkm.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-24"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/bsblpnu"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/bkm_lpnu/"
      }
    ],
    "summaryUk": ""
  },
  "/ibib/hvi": {
    "key": "/ibib/hvi",
    "instituteSlug": "/ibib",
    "slug": "hvi",
    "officialUrl": "https://lpnu.ua/hvi",
    "headUk": "д.т.н., професор  Чернюк Володимир Васильович",
    "addressUk": "вул. Карпінського 6, 2-й н.к., кім. 103",
    "emails": [
      "hs.dept@lpnu.ua",
      "chernyuk@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-25-14"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/HWI.LPNU?locale=uk_UA"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/hwi_lpnu/"
      }
    ],
    "summaryUk": ""
  },
  "/ibib/zvp": {
    "key": "/ibib/zvp",
    "instituteSlug": "/ibib",
    "slug": "zvp",
    "officialUrl": "https://lpnu.ua/zvp",
    "headUk": "д.держ.упр. професор Криштанович Мирослав Франкович",
    "addressUk": "смт. Брюховичі, вул. Сухомлинського, 16",
    "emails": [
      "dmt.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-31-70"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ibib/ombm": {
    "key": "/ibib/ombm",
    "instituteSlug": "/ibib",
    "slug": "ombm",
    "officialUrl": "https://lpnu.ua/ombm",
    "headUk": "к.т.н., доцент Віра Володимир Володимирович",
    "addressUk": "вул. Старосольських 6, 2-й н.к., кім. 321",
    "emails": [
      "ombm.dept@lpnu.ua",
      "volodymyr.v.vira@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-21"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ibib/thv": {
    "key": "/ibib/thv",
    "instituteSlug": "/ibib",
    "slug": "thv",
    "officialUrl": "https://lpnu.ua/thv",
    "headUk": "д.т.н.,професор Желих Василь Михайлович",
    "addressUk": "вул.Карпінського 6, 2-й н.к., кім. 405",
    "emails": [
      "thv.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-05"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/share/1U8D8KRzDk/?mibextid=LQQJ4d"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/tgv_lpnu?igsh=anYxcTBsdnR4NzZz"
      }
    ],
    "summaryUk": ""
  },
  "/igdg/vha": {
    "key": "/igdg/vha",
    "instituteSlug": "/igdg",
    "slug": "vha",
    "officialUrl": "https://lpnu.ua/vha",
    "headUk": "к.т.н., доц. Джуман Богдан Богданович",
    "addressUk": "вул. Карпінського 6, 2-й н.к., кім. 615",
    "emails": [
      "vha.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-04"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/igdg/htp": {
    "key": "/igdg/htp",
    "instituteSlug": "/igdg",
    "slug": "htp",
    "officialUrl": "https://lpnu.ua/htp",
    "headUk": "д.т.н., доц. Четверіков Борис Володимирович",
    "addressUk": "вул. Старосольських 6, 2-й н.к., кім. 622",
    "emails": [
      "fhi.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-16"
    ],
    "socials": [
      {
        "label": "vns.lpnu.ua",
        "url": "https://vns.lpnu.ua/course/index.php?categoryid=5"
      }
    ],
    "summaryUk": ""
  },
  "/igdg/igd": {
    "key": "/igdg/igd",
    "instituteSlug": "/igdg",
    "slug": "igd",
    "officialUrl": "https://lpnu.ua/igd",
    "headUk": "к.т.н. Корлятович Тетяна Юріївна",
    "addressUk": "вул. Старосольських 6, 2-й н.к. кім. 301",
    "emails": [
      "ihd.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-23-87"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/igdg/kh": {
    "key": "/igdg/kh",
    "instituteSlug": "/igdg",
    "slug": "kh",
    "officialUrl": "https://lpnu.ua/kh",
    "headUk": "",
    "addressUk": "вул. Старосольських 6, 2-й н.к., кім. 513",
    "emails": [
      "kh.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-41",
      "(032) 258-21-84"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/igdg/khm": {
    "key": "/igdg/khm",
    "instituteSlug": "/igdg",
    "slug": "khm",
    "officialUrl": "https://lpnu.ua/khm",
    "headUk": "к.т.н, доц. Согор Андрій Романович",
    "addressUk": "вул. Старосольських, 2-й н.к., кім. 610",
    "emails": [
      "khm.dept@lpnu.ua",
      "andrii.r.sohor@lpnu.ua"
    ],
    "phones": [
      "(032) 258-23-38",
      "(032) 258-24-40",
      "(032) 258-27-16"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/profile.php?id=100079134727543&amp;locale=uk_UA"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/kgm_lpnu?igsh=bzdqem9scW05bjht"
      }
    ],
    "summaryUk": ""
  },
  "/igdg/kdt": {
    "key": "/igdg/kdt",
    "instituteSlug": "/igdg",
    "slug": "kdt",
    "officialUrl": "https://lpnu.ua/kdt",
    "headUk": "",
    "addressUk": "вул. Карпінського 6, 2-й н.к., кім. 503",
    "emails": [
      "kdt.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-31",
      "(032) 258-23-09"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/KDTDepartment"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/kdt_lpnu/"
      }
    ],
    "summaryUk": ""
  },
  "/iesk/avkt": {
    "key": "/iesk/avkt",
    "instituteSlug": "/iesk",
    "slug": "avkt",
    "officialUrl": "https://lpnu.ua/avkt",
    "headUk": "д.т.н., проф. Матіко Федір Дмитрович",
    "addressUk": "вул. Устияновича 5, 10-й н.к.",
    "emails": [
      "avkt.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-16"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/AVKTDepartment"
      }
    ],
    "summaryUk": ""
  },
  "/iesk/ees": {
    "key": "/iesk/ees",
    "instituteSlug": "/iesk",
    "slug": "ees",
    "officialUrl": "https://lpnu.ua/ees",
    "headUk": "д.т.н., професор Сегеда Михайло Станкович",
    "addressUk": "вул. С. Бандери 28а, кімната 401",
    "emails": [
      "esu.dept@lpnu.ua",
      "Mykhailo.S.Seheda@lpnu.ua"
    ],
    "phones": [
      "+38 (032) 258-25-12",
      "+38 (032) 258-21-01"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/iesk/ems": {
    "key": "/iesk/ems",
    "instituteSlug": "/iesk",
    "slug": "ems",
    "officialUrl": "https://lpnu.ua/ems",
    "headUk": "д.т.н, проф. Щур Ігор Зенонович",
    "addressUk": "",
    "emails": [
      "eks.dept@lpnu.ua",
      "ihor.z.shchur@lpnu.ua"
    ],
    "phones": [
      "(032) 258-23-95"
    ],
    "socials": [
      {
        "label": "lp.edu.ua",
        "url": "http://lp.edu.ua/sites/default/files/attach/2017/6482/ieee_is_fueling_the_fourth_industrial_revolution_ieee_xplore_subscription_options.pdf"
      }
    ],
    "summaryUk": ""
  },
  "/iesk/tze": {
    "key": "/iesk/tze",
    "instituteSlug": "/iesk",
    "slug": "tze",
    "officialUrl": "https://lpnu.ua/tze",
    "headUk": "д.т.н., проф. Гоголюк Оксана Петрівна",
    "addressUk": "вул. С. Бандери 12, Головний корпус, кім. 113",
    "emails": [
      "tze.dept@lpnu.ua",
      "spg@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-21-19"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/iesk/ttae": {
    "key": "/iesk/ttae",
    "instituteSlug": "/iesk",
    "slug": "ttae",
    "officialUrl": "https://lpnu.ua/ttae",
    "headUk": "д.т.н., проф. Семерак Михайло Михайлович",
    "addressUk": "вул. Устияновича 5, 10-й н.к. , кім. 201",
    "emails": [
      "ttae.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-15"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/imit/avi": {
    "key": "/imit/avi",
    "instituteSlug": "/imit",
    "slug": "avi",
    "officialUrl": "https://lpnu.ua/avi",
    "headUk": "д.т.н., проф. Ланець Олексій Степанович",
    "addressUk": "вул.С.Бандери 8, 16-й н.к., кім. 9",
    "emails": [
      "avi.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-18"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/Lviv.Welding.polytechnic"
      }
    ],
    "summaryUk": ""
  },
  "/imit/at": {
    "key": "/imit/at",
    "instituteSlug": "/imit",
    "slug": "at",
    "officialUrl": "https://lpnu.ua/at",
    "headUk": "д.т.н., проф. Кіндрацький Богдан Ілліч",
    "addressUk": "вул. С. Бандери, 32, 6-й н.к., кім. 110",
    "emails": [
      "AT.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258 21-71"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0-%D0%B5%D0%BA%D1%81%D0%BF%D0%BB%D1%83%D0%B0%D1%82%D0%B0%D1%86%D1%96%D1%97-%D1%82%D0%B0-%D1%80%D0%B5%D0%BC%D0%BE%D0%BD%D1%82%D1%83-%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%BE%D0%B1%D1%96%D0%BB%D1%8C%D0%BD%D0%BE%D1%97-%D1%82%D0%B5%D1%85%D0%BD%D1%96%D0%BA%D0%B8-178293415705209/"
      }
    ],
    "summaryUk": "Запрошуємо Вас здобути освіту в Національному університеті «Львівська політехніка» на кафедрі «Автомобільний транспорт»."
  },
  "/imit/zt": {
    "key": "/imit/zt",
    "instituteSlug": "/imit",
    "slug": "zt",
    "officialUrl": "https://lpnu.ua/zt",
    "headUk": "к.т.н., доцент Баль Олена Миронівна",
    "addressUk": "вул. І.Блажкевич, 12а 38-й н.к., кім. 205",
    "emails": [
      "zt.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 267-99-74",
      "(097) 907-50-72 - відповідальний за профорієнтаційну роботу",
      "(067) 902-45-99 - відповідальний за вступну кампанію"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/ztlpnu"
      }
    ],
    "summaryUk": ""
  },
  "/imit/mim": {
    "key": "/imit/mim",
    "instituteSlug": "/imit",
    "slug": "mim",
    "officialUrl": "https://lpnu.ua/mim",
    "headUk": "д.т.н., доц. Тростянчин Андрій Миколайович",
    "addressUk": "вул. Устияновича 5, 10-й н.к., кім. 28а",
    "emails": [
      "pmom.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-89 (зав. кафедри)",
      "(032) 258-25-13 (викладацька)"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/pmomdepartment/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/material_science.lp?igsh=eTkxaDlvajdoaG96"
      },
      {
        "label": "erasmus-plus.ec.europa.eu",
        "url": "https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/capacity-building-higher-education"
      },
      {
        "label": "smartgreenua.org",
        "url": "https://smartgreenua.org/"
      }
    ],
    "summaryUk": "Кафедра матеріалознавства та інженерія матеріалів (МІМ) запрошує на навчання:"
  },
  "/imit/nts-kdtz": {
    "key": "/imit/nts-kdtz",
    "instituteSlug": "/imit",
    "slug": "nts-kdtz",
    "officialUrl": "https://lpnu.ua/nts-kdtz",
    "headUk": "***",
    "addressUk": "вул. С. Бандери 32а, 6 н. к., кім.113-а",
    "emails": [
      "nckdtz@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-94"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/imit/pmai": {
    "key": "/imit/pmai",
    "instituteSlug": "/imit",
    "slug": "pmai",
    "officialUrl": "https://lpnu.ua/pmai",
    "headUk": "д.т.н., проф. Дмитрів Василь Тарасович",
    "addressUk": "вул. Професорська 1а, 14-й н.к., кім. 75",
    "emails": [
      "pem.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258 21 55"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/pem.imit"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UCfD9J6FQmSBLpxyPu6X8tGQ"
      }
    ],
    "summaryUk": "Міжнародна конференція «Моделювання і комп’ютерний інжиніринг в машинобудуванні»"
  },
  "/imit/ritm": {
    "key": "/imit/ritm",
    "instituteSlug": "/imit",
    "slug": "ritm",
    "officialUrl": "https://lpnu.ua/ritm",
    "headUk": "д.т.н., проф. Ступницький Вадим Володимирович",
    "addressUk": "вул.С.Бандери 8, 14-й н.к., кім. 63, 64",
    "emails": [
      "ritm.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-40",
      "(032) 258-26-42"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/share/1EetXv2Tsd/?mibextid=wwXIfr."
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/ritm_2021?stkn=cW8xdGZvc3BrM2w%3D&amp;utm_source=qr"
      }
    ],
    "summaryUk": ""
  },
  "/imit/tmih": {
    "key": "/imit/tmih",
    "instituteSlug": "/imit",
    "slug": "tmih",
    "officialUrl": "https://lpnu.ua/tmih",
    "headUk": "канд. техн. наук, доцент Корендій Віталій Михайлович",
    "addressUk": "вул.С.Бандери 32, 6-й н.к., кім. 306",
    "emails": [
      "tmeg.dept@lpnu.ua",
      "tmdm.dept@lpnu.ua",
      "nhh.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-85",
      "(032) 258-26-42",
      "(032) 258-23-60"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/imit/tt": {
    "key": "/imit/tt",
    "instituteSlug": "/imit",
    "slug": "tt",
    "officialUrl": "https://lpnu.ua/tt",
    "headUk": "к.т.н., доцент Постранський Тарас Миколайович",
    "addressUk": "вул.С.Бандери 32, 6-й н.к., кім. 208",
    "emails": [
      "tt.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-59",
      "(032) 258-24-89"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/share/18nwZczfL8/?mibextid=wwXIfr"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/tt_lpnu?igsh=bGlkamI4ZjNmNDhn"
      }
    ],
    "summaryUk": ""
  },
  "/ikhkht/ebpd": {
    "key": "/ikhkht/ebpd",
    "instituteSlug": "/ikhkht",
    "slug": "ebpd",
    "officialUrl": "https://lpnu.ua/ebpd",
    "headUk": "д.т.н., проф. Петрушка Ігор Михайлович",
    "addressUk": "м. Львів, вул. Старосольських, 2/4 , кім. 203, 1-й н. к.",
    "emails": [
      "bpd.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-32-23"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/bpd.lpnu"
      }
    ],
    "summaryUk": ""
  },
  "/ikhkht/ezp": {
    "key": "/ikhkht/ezp",
    "instituteSlug": "/ikhkht",
    "slug": "ezp",
    "officialUrl": "https://lpnu.ua/ezp",
    "headUk": "д.т.н., проф. Мальований Мирослав Степанович",
    "addressUk": "пл.Св.Юра 3/4, 8-й навч. к., кім. 122., 79013",
    "emails": [
      "ezp.dept@lpnu.ua",
      "mmal@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-24-53",
      "(032) 258-26-49",
      "(068) 505-99-02"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/KafedraEZP/"
      }
    ],
    "summaryUk": ""
  },
  "/ikhkht/ndl-5": {
    "key": "/ikhkht/ndl-5",
    "instituteSlug": "/ikhkht",
    "slug": "ndl-5",
    "officialUrl": "https://lpnu.ua/ndl-5",
    "headUk": "Володимир Самарик, доктор хімічних наук, професор",
    "addressUk": "",
    "emails": [
      "volodymyr.y.samaryk@lpnu.ua",
      "nataliia.h.nosova@lpnu.ua"
    ],
    "phones": [
      "097 478 7294"
    ],
    "socials": [],
    "summaryUk": "Підрозділ: науково-дослідна лабораторія НДЛ-5 кафедри органічної хімії Навчально-наукового інституту хімії та хімічних технологій"
  },
  "/ikhkht/okh": {
    "key": "/ikhkht/okh",
    "instituteSlug": "/ikhkht",
    "slug": "okh",
    "officialUrl": "https://lpnu.ua/okh",
    "headUk": "д.х.н., проф. Дончак Володимир Андрійович",
    "addressUk": "пл.Святого Юра 3/4, 8-й н.к., кім. 204",
    "emails": [
      "OKh.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-50",
      "(032) 258-27-71"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/lp.org.chem"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UC8uMgNoQf1u8iSHxANxk9JA"
      }
    ],
    "summaryUk": ""
  },
  "/ikhkht/tbsfb": {
    "key": "/ikhkht/tbsfb",
    "instituteSlug": "/ikhkht",
    "slug": "tbsfb",
    "officialUrl": "https://lpnu.ua/tbsfb",
    "headUk": "д.б.н., проф. Гавриляк Вікторія Василівна",
    "addressUk": "пл.Св. Юра, 2, 8 -й н.к., кімн. 223",
    "emails": [
      "TBSFB.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-22-09"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/TBSFBDepartment"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/tbsfb_lpnu/?utm_medium=copy_link"
      }
    ],
    "summaryUk": ""
  },
  "/ikhkht/top": {
    "key": "/ikhkht/top",
    "instituteSlug": "/ikhkht",
    "slug": "top",
    "officialUrl": "https://lpnu.ua/top",
    "headUk": "д.т.н., доц. Мельник Юрій Романович",
    "addressUk": "пл.Св. Юра, 2, 8 -й н.к., кім. 335",
    "emails": [
      "TOP.dept@lpnu.ua",
      "yurii.r.melnyk@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-81",
      "(032) 258-26-33"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ikhkht/fazh": {
    "key": "/ikhkht/fazh",
    "instituteSlug": "/ikhkht",
    "slug": "fazh",
    "officialUrl": "https://lpnu.ua/fazh",
    "headUk": "д.х.н., проф. Шаповал Павло Йосифович",
    "addressUk": "Львів, пл. Св. Юра 9, 9-й навчальний корпус, кімн. 223, 215",
    "emails": [
      "fazkh.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-68"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/FAZKHDepartment"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UCL0Z6UkJMW8IGkTFh8CDvkA/featured"
      }
    ],
    "summaryUk": ""
  },
  "/ikhkht/hi": {
    "key": "/ikhkht/hi",
    "instituteSlug": "/ikhkht",
    "slug": "hi",
    "officialUrl": "https://lpnu.ua/hi",
    "headUk": "д.т.н., с.н.с., проф. Іващук Олександр Сергійович",
    "addressUk": "пл.Св. Юра 9, 9-й н.к., кім.108",
    "emails": [
      "khi.dept@lpnu.ua",
      "oleksandr.s.ivashchuk@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-57",
      "(093) 747-91-79"
    ],
    "socials": [
      {
        "label": "ce.org.ua",
        "url": "http://ce.org.ua"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/ce.lpnu/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/ce_lpnu/"
      },
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/company/department-of-chemical-engineering-lviv-polytechnic-national-university"
      },
      {
        "label": "tiktok.com",
        "url": "https://www.tiktok.com/@ce_lpnu"
      },
      {
        "label": "invite.viber.com",
        "url": "https://invite.viber.com/?g2=AQA4IFDHfwWTWFY2W%2FN3mcFuzM563mr%2FTwqgkidxUoKkGnFbJbA0tHV1k6xrpUp5"
      }
    ],
    "summaryUk": "TikTok : Кафедра хімічної інженерії Viber: Кафедра хімічної інженерії Threads: Кафедра хімічної інженерії"
  },
  "/ikhkht/khtnh": {
    "key": "/ikhkht/khtnh",
    "instituteSlug": "/ikhkht",
    "slug": "khtnh",
    "officialUrl": "https://lpnu.ua/khtnh",
    "headUk": "д.т.н.,  проф. Гринишин Олег Богданович",
    "addressUk": "пл.Св. Юра,  2, 8-й н.к., кім. 305.",
    "emails": [
      "KhTNH.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-13",
      "(032) 258-21-66"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/depOfChemicalTechnologyOfOilAndGasRefining/"
      }
    ],
    "summaryUk": ""
  },
  "/ikhkht/htnr": {
    "key": "/ikhkht/htnr",
    "instituteSlug": "/ikhkht",
    "slug": "htnr",
    "officialUrl": "https://lpnu.ua/htnr",
    "headUk": "д.т.н., проф. Знак Зеновій Орестович",
    "addressUk": "пл.Святого Юра 9, 9 -й н.к., кім. 315",
    "emails": [
      "KhTNR.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-72"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ikhkht/htpp": {
    "key": "/ikhkht/htpp",
    "instituteSlug": "/ikhkht",
    "slug": "htpp",
    "officialUrl": "https://lpnu.ua/htpp",
    "headUk": "к.т.н., доц. Моравський Володимир Степанович",
    "addressUk": "пл. Св. Юра, 3/4, 8 -й н.к., кім. 146",
    "emails": [
      "KhTPP.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-97",
      "(032) 258-21-86"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ikhkht/hts": {
    "key": "/ikhkht/hts",
    "instituteSlug": "/ikhkht",
    "slug": "hts",
    "officialUrl": "https://lpnu.ua/hts",
    "headUk": "",
    "addressUk": "пл. св. Юра, 9, 9 -й н.к., кім.114",
    "emails": [
      "KhTS.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-67"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/KhTSDept"
      }
    ],
    "summaryUk": "Сертифікат про акредитацію освітньої програми \"Хімічні технології тугоплавких неметалевих і силікатних матеріалів\""
  },
  "/ipmt/hmk": {
    "key": "/ipmt/hmk",
    "instituteSlug": "/ipmt",
    "slug": "hmk",
    "officialUrl": "https://lpnu.ua/hmk",
    "headUk": "Іванов Сергій Ілліч",
    "addressUk": "вул. Личаківська, 3; вул. Підвальна, 17",
    "emails": [
      "gba.dept@lpnu.ua"
    ],
    "phones": [
      "+38 096 754 28 59"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/BookandPrintmaking/about"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/design_gmk"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/BookandPrintmaking/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/book_and_printmaking/"
      }
    ],
    "summaryUk": ""
  },
  "/ipmt/kppv": {
    "key": "/ipmt/kppv",
    "instituteSlug": "/ipmt",
    "slug": "kppv",
    "officialUrl": "https://lpnu.ua/kppv",
    "headUk": "професор, доктор технічних наук Регей Іван Іванович",
    "addressUk": "вул. Коцюбинського, 21, 40-й н.к., кк. 23, 17 / вул. Під Голоском, 19, 38-й н.к., к. 415",
    "emails": [
      "sppi.dept@lpnu.ua"
    ],
    "phones": [
      "+8 032 242 23 65"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/groups/KKPPV"
      }
    ],
    "summaryUk": ""
  },
  "/ipmt/ktvp": {
    "key": "/ipmt/ktvp",
    "instituteSlug": "/ipmt",
    "slug": "ktvp",
    "officialUrl": "https://lpnu.ua/ktvp",
    "headUk": "д.т.н.б , проф. Верхола Михайло Іванович",
    "addressUk": "вул. Під Голоском 19, кім. 402",
    "emails": [
      "ctpp.dept@lpnu.ua"
    ],
    "phones": [
      "+38 097 747 45 65",
      "+38 032 42 23 56"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/share/16FJiVdDh6/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/ctpp_ipmt_nulp?igsh=bDZzY2VmcTFyMmdv"
      }
    ],
    "summaryUk": ""
  },
  "/ipmt/miks": {
    "key": "/ipmt/miks",
    "instituteSlug": "/ipmt",
    "slug": "miks",
    "officialUrl": "https://lpnu.ua/miks",
    "headUk": "",
    "addressUk": "вул. Під Голоско, 19, кім. 235",
    "emails": [
      "mtib.dept@lpnu.ua"
    ],
    "phones": [
      "+38 032 242 23 59"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/kafedramiks"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/kafedra_mikc?igsh=dDFrMXViZ3E5azNh"
      }
    ],
    "summaryUk": ""
  },
  "/ipmt/mmvp": {
    "key": "/ipmt/mmvp",
    "instituteSlug": "/ipmt",
    "slug": "mmvp",
    "officialUrl": "https://lpnu.ua/mmvp",
    "headUk": "доктор економічних наук, професор Базилюк Володимир Богданович",
    "addressUk": "вул. Під Голоском, 19, к.117",
    "emails": [
      "mmpb.dept@lpnu.ua"
    ],
    "phones": [
      "+38 067 673 80 71"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/uad.febo"
      }
    ],
    "summaryUk": ""
  },
  "/ipmt/mt": {
    "key": "/ipmt/mt",
    "instituteSlug": "/ipmt",
    "slug": "mt",
    "officialUrl": "https://lpnu.ua/mt",
    "headUk": "Хамула Орест Григорович",
    "addressUk": "вул. Під Голоском, 19, кімната 316",
    "emails": [
      "mt.dept@lpnu.ua"
    ],
    "phones": [
      "+38 097 921 71 48"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ipmt/ptp": {
    "key": "/ipmt/ptp",
    "instituteSlug": "/ipmt",
    "slug": "ptp",
    "officialUrl": "https://lpnu.ua/ptp",
    "headUk": "",
    "addressUk": "79000, м.Львів, вул. Під Голоском,19, ауд.313",
    "emails": [
      "ppt.dept@lpnu.ua"
    ],
    "phones": [
      "+38 (067) 988 36 20 – Гавенко Світлана Федорівна",
      "+38 (098) 450 45 20 – Конюхова Іванна Іванівна"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/pmtpuad"
      }
    ],
    "summaryUk": ""
  },
  "/inem/epi": {
    "key": "/inem/epi",
    "instituteSlug": "/inem",
    "slug": "epi",
    "officialUrl": "https://lpnu.ua/epi",
    "headUk": "д.е.н., професор Колещук Орест Ярославович",
    "addressUk": "вул. Митрополита Андрея, 5, 4 -й н.к., кім. 402",
    "emails": [
      "epi.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-45"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "http://www.facebook.com/nulp.inem.epi"
      }
    ],
    "summaryUk": "Ефективна відповідь на потреби ринку завдяки організаційній готовності до змін, високому професіоналізму та інноваційним технологіям в освіті і науці"
  },
  "/inem/zmd": {
    "key": "/inem/zmd",
    "instituteSlug": "/inem",
    "slug": "zmd",
    "officialUrl": "https://lpnu.ua/zmd",
    "headUk": "д.е.н., проф. Мельник Ольга Григорівна",
    "addressUk": "вул. Митрополита Андрея, 5, 4-й н. к., кім. 513",
    "emails": [
      "zmd.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-25"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/zmd.dept.lpnu"
      }
    ],
    "summaryUk": ""
  },
  "/inem/ml": {
    "key": "/inem/ml",
    "instituteSlug": "/inem",
    "slug": "ml",
    "officialUrl": "https://lpnu.ua/ml",
    "headUk": "д.е.н., доц. Глинський Назар Юрійович",
    "addressUk": "вул. Митрополита Андрея, 5,  IV н.к., кімн. 415",
    "emails": [
      "ml.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-25 (кімн. 415 IV н.к., секретар кафедри)"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/ml.nulp"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/ml_lpnu/"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UCmnSF5G3EoVQyHX4t0_3KmQ"
      }
    ],
    "summaryUk": ""
  },
  "/inem/mmp": {
    "key": "/inem/mmp",
    "instituteSlug": "/inem",
    "slug": "mmp",
    "officialUrl": "https://lpnu.ua/mmp",
    "headUk": "к.е.н., проф. Чернобай Ліана Іванівна",
    "addressUk": "вул. Митрополита Андрея, 5, 4 -й н.к., кім. 302",
    "emails": [
      "mmp.dept@lpnu.ua",
      "liana.i.chernobaj@lpnu.ua",
      "Oleh.Y.Kuzmin@lpnu.ua"
    ],
    "phones": [
      "(032) 258-22-89"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/nulp.mmp/"
      }
    ],
    "summaryUk": ""
  },
  "/inem/mo": {
    "key": "/inem/mo",
    "instituteSlug": "/inem",
    "slug": "mo",
    "officialUrl": "https://lpnu.ua/mo",
    "headUk": "д.е.н., проф.Чухрай Наталія Іванівна",
    "addressUk": "вул. Митрополита Андрея, 5, 4 -й н.к., кім. 407",
    "emails": [
      "mo.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-75"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/inem/mpa": {
    "key": "/inem/mpa",
    "instituteSlug": "/inem",
    "slug": "mpa",
    "officialUrl": "https://lpnu.ua/mpa",
    "headUk": "д.е.н., доц. Ситник Йосиф Степанович",
    "addressUk": "вул. Митрополита Андрея, 5, 4 -й н.к., кім. 506",
    "emails": [
      "mpa.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-27-42"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/inem/oa": {
    "key": "/inem/oa",
    "instituteSlug": "/inem",
    "slug": "oa",
    "officialUrl": "https://lpnu.ua/oa",
    "headUk": "д.е.н., професор Яремко Ігор Йосафатович",
    "addressUk": "вул. Митрополита Андрея, 5, 4 -й н.к., кім. 315",
    "emails": [
      "oa.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-22-43"
    ],
    "socials": [
      {
        "label": "lpkafoa.lviv.ua",
        "url": "http://lpkafoa.lviv.ua/"
      },
      {
        "label": "oaz.conf.lviv.ua",
        "url": "https://oaz.conf.lviv.ua/"
      },
      {
        "label": "conf.lviv.ua",
        "url": "https://www.conf.lviv.ua/"
      }
    ],
    "summaryUk": ""
  },
  "/inem/tpe": {
    "key": "/inem/tpe",
    "instituteSlug": "/inem",
    "slug": "tpe",
    "officialUrl": "https://lpnu.ua/tpe",
    "headUk": "д.е.н., проф. Поплавська Жанна Василівна",
    "addressUk": "вул. Митрополита Андрея, 5, 4 -й н.к., кім. 502",
    "emails": [
      "tpe.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-24-88"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/inem/fin": {
    "key": "/inem/fin",
    "instituteSlug": "/inem",
    "slug": "fin",
    "officialUrl": "https://lpnu.ua/fin",
    "headUk": "",
    "addressUk": "вул. Митрополита Андрея 3, 4 -й н.к., кім. 430",
    "emails": [
      "fin.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-93"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/finance.lviv"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/finance_lpnu/"
      }
    ],
    "summaryUk": ""
  },
  "/ivbi/afm": {
    "key": "/ivbi/afm",
    "instituteSlug": "/ivbi",
    "slug": "afm",
    "officialUrl": "https://lpnu.ua/afm",
    "headUk": "д.е.н., проф. Подольчак Назар Юрійович",
    "addressUk": "вул. Горбачевського 18, 32-й н.к., кім. 506",
    "emails": [
      "afm.dept@lpnu.ua",
      "kafAFM@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-26-30"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ivbi/bpzhd": {
    "key": "/ivbi/bpzhd",
    "instituteSlug": "/ivbi",
    "slug": "bpzhd",
    "officialUrl": "https://lpnu.ua/bpzhd",
    "headUk": "д.т.н, проф. Нагурський Олег Антонович",
    "addressUk": "пл. Св. Юра 1, 3 -й н.к., кім. 131",
    "emails": [
      "tsb.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-26",
      "(032) 258-27-17"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/tsbdept"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/tsb_lpnu"
      }
    ],
    "summaryUk": ""
  },
  "/ivbi/pvr": {
    "key": "/ivbi/pvr",
    "instituteSlug": "/ivbi",
    "slug": "pvr",
    "officialUrl": "https://lpnu.ua/pvr",
    "headUk": "к.політ.н., доц. Буник Микола Зиновійович",
    "addressUk": "Брюховичі, вул..Сухомлинського, 16, кім. 216",
    "emails": [
      "PGO.dept@lpnu.ua"
    ],
    "phones": [],
    "socials": [],
    "summaryUk": ""
  },
  "/ivbi/peet": {
    "key": "/ivbi/peet",
    "instituteSlug": "/ivbi",
    "slug": "peet",
    "officialUrl": "https://lpnu.ua/peet",
    "headUk": "",
    "addressUk": "вулиця Горбачевського, 18, кімната 308",
    "emails": [
      "peet.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-52-68"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ivbi/tur": {
    "key": "/ivbi/tur",
    "instituteSlug": "/ivbi",
    "slug": "tur",
    "officialUrl": "https://lpnu.ua/tur",
    "headUk": "д.е.н., проф. Теребух Андрій Андрійович",
    "addressUk": "вул. Горбачевського, 18, кімнати: 104 (завідувач кафедри), 108 (викладацька), 111 (методичний кабінет)",
    "emails": [
      "tur.dept@lpnu.ua"
    ],
    "phones": [],
    "socials": [],
    "summaryUk": ""
  },
  "/ivbi/up": {
    "key": "/ivbi/up",
    "instituteSlug": "/ivbi",
    "slug": "up",
    "officialUrl": "https://lpnu.ua/up",
    "headUk": "д.е.н., професор Ільчук Павло Григорович",
    "addressUk": "вул. Горбачевського 18, 32-й н.к., кім. 407",
    "emails": [
      "up.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-21-18",
      "(032) 258-27-73",
      "+380676624047"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/KafedraTU"
      }
    ],
    "summaryUk": ""
  },
  "/igsn/imhs": {
    "key": "/igsn/imhs",
    "instituteSlug": "/igsn",
    "slug": "imhs",
    "officialUrl": "https://lpnu.ua/imhs",
    "headUk": "доцент, к.пед.н. Яремко Галина Володимирівна",
    "addressUk": "вул. С. Бандери 55, 7-й н.к., кімн. 35",
    "emails": [
      "imhs.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-22-97",
      "(032) 258-22-27"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/share/16UgXsp4xX"
      }
    ],
    "summaryUk": ""
  },
  "/igsn/imks": {
    "key": "/igsn/imks",
    "instituteSlug": "/igsn",
    "slug": "imks",
    "officialUrl": "https://lpnu.ua/imks",
    "headUk": "д.істор.н., доц. Хома Іван Ярославович",
    "addressUk": "вул. Митрополита Андрея 3, 4-й н. к., кім. 202",
    "emails": [
      "imks.dept@lpnu.ua"
    ],
    "phones": [
      "+38 (032) 258-21-59"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/profile.php?id=100057352963628"
      }
    ],
    "summaryUk": ""
  },
  "/igsn/imts": {
    "key": "/igsn/imts",
    "instituteSlug": "/igsn",
    "slug": "imts",
    "officialUrl": "https://lpnu.ua/imts",
    "headUk": "доцент, к.філол.н. Волошин Марія Михайлівна",
    "addressUk": "вул. С. Бандери 55, 7-й н.к., кімн. 12, 28",
    "emails": [
      "imts.dept@lpnu.ua"
    ],
    "phones": [
      "(032)258-21-37",
      "(032)258-21-46"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/share/1CxG3bAw9L/?mibextid=wwXIfr"
      }
    ],
    "summaryUk": "«Формування у студентів мовленнєвої компетенції, необхідної для ефективного спілкування в міжнародному середовищі, а також у розвитку їхньої загальної культури, когнітивних навичок та здатності до міжкультурної та професійної взаємодії»."
  },
  "/igsn/kf": {
    "key": "/igsn/kf",
    "instituteSlug": "/igsn",
    "slug": "kf",
    "officialUrl": "https://lpnu.ua/kf",
    "headUk": "д-р. філос. наук, доц. Карівець Ігор Володимирович",
    "addressUk": "вул. Митрополита Андрея 5, 4-й н. к., кім. 328",
    "emails": [
      "kf.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-41"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/groups/kf.dept"
      }
    ],
    "summaryUk": ""
  },
  "/igsn/integration": {
    "key": "/igsn/integration",
    "instituteSlug": "/igsn",
    "slug": "integration",
    "officialUrl": "https://lpnu.ua/integration",
    "headUk": "д.пед.н., проф. кафедри соціології та соціальної роботи Клос Лілія Євгенівна",
    "addressUk": "вул. Є. Коновальця, 4, 29-й н.к., кім. 104",
    "emails": [
      "nolimits@lp.edu.ua"
    ],
    "phones": [
      "(066) 266 48 50"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/igsn/nats-pd-vektor": {
    "key": "/igsn/nats-pd-vektor",
    "instituteSlug": "/igsn",
    "slug": "nats-pd-vektor",
    "officialUrl": "https://lpnu.ua/nats-pd-vektor",
    "headUk": "Науковий керівник: д-р політ. наук, проф. Турчин Ярина Богданівна",
    "addressUk": "вул. Митрополита Андрея 5, 4-й н. к., кім. 314",
    "emails": [],
    "phones": [
      "+38 (032) 258-23-20",
      "+38 (098) 444-87-64"
    ],
    "socials": [],
    "summaryUk": "«Вектор» — це структурний підрозділ науково-дослідної частини Національного університету «Львівська політехніка», який виконує науково-дослідну та соціологічну роботу, надає консультаційні послуги у сфері політичних технологій, сприяє підготовці фахівців спеціальностей «Міжнародні відносини», «Соціологія». НАЦ ПД «Вектор» створено у 2014 році."
  },
  "/igsn/pmv": {
    "key": "/igsn/pmv",
    "instituteSlug": "/igsn",
    "slug": "pmv",
    "officialUrl": "https://lpnu.ua/pmv",
    "headUk": "доктор філософії, доцент Завада Ярина Ігорівна",
    "addressUk": "вул. Митрополита Андрея, 5, 4-й н. к., кім. 314",
    "emails": [
      "pmv.dept@lpnu.ua"
    ],
    "phones": [
      "+38 (032) 258-21-89"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/PolMV"
      },
      {
        "label": "Instagram",
        "url": "https://instagram.com/miznar_lpnu?r=nametag"
      }
    ],
    "summaryUk": ""
  },
  "/igsn/skid": {
    "key": "/igsn/skid",
    "instituteSlug": "/igsn",
    "slug": "skid",
    "officialUrl": "https://lpnu.ua/skid",
    "headUk": "к.т.н., доцент Марковець Олександр Вікторович",
    "addressUk": "вул. Митрополита Андрея 3, 4-й н.к., кім. 523",
    "emails": [
      "skid.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-25-95"
    ],
    "socials": [
      {
        "label": "skid.lpnu.ua",
        "url": "https://skid.lpnu.ua/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/SCIADepartment/"
      }
    ],
    "summaryUk": ""
  },
  "/igsn/sr": {
    "key": "/igsn/sr",
    "instituteSlug": "/igsn",
    "slug": "sr",
    "officialUrl": "https://lpnu.ua/sr",
    "headUk": "",
    "addressUk": "вул. Є. Коновальця, буд. 4, 29-й навч. корп, кім. 204, 208",
    "emails": [
      "sr.dept@lpnu.ua"
    ],
    "phones": [
      "лаборантська: +38 (032) 258-31-85",
      "зав.кафедри: +38 (032) 258-31-86"
    ],
    "socials": [
      {
        "label": "socionulp.wixsite.com",
        "url": "https://socionulp.wixsite.com/srnulp"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/SociologySocialWork/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/socionulp"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UCsbzI10tbczPmaumghQUcXQ"
      }
    ],
    "summaryUk": ""
  },
  "/igsn/um": {
    "key": "/igsn/um",
    "instituteSlug": "/igsn",
    "slug": "um",
    "officialUrl": "https://lpnu.ua/um",
    "headUk": "к.філол.н., доц. Литвин Оксана Григорівна",
    "addressUk": "вул. Старосольських 2/4, 1-й н. к., кім. 306",
    "emails": [
      "um.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-26-75"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/um.nulp"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/um_nulp/"
      }
    ],
    "summaryUk": "Тридцять років тому Різдвяного дня 25 грудня 1989 року у Львівському політехнічному інституті було вперше на пострадянському просторі створено катедру української мови, завдання якої утверджувати державну мову в науковій сфері та в професійно-діловому спілкуванні, пропагувати мовно-гуманітарні знання, удосконалювати інтелектуально-просвітню підготовку студентів та працівників університету, сприяти формуванню культури мовлення. Багатолітнім завідувачем катедри був Геннадій Леонідович Вознюк – нині один із провідних українських мовознавців-лексикографів. Саме він сформулював основне кредо, в дусі якого завжди працював колектив: «Бути корисними для Львівської політехніки!»"
  },
  "/igsn/fv": {
    "key": "/igsn/fv",
    "instituteSlug": "/igsn",
    "slug": "fv",
    "officialUrl": "https://lpnu.ua/fv",
    "headUk": "кандидат наук з фізичного виховання і спорту, доцент. відмінник освіти України, заслужений працівник фізичної культури та спорту Левків Володимир Іванович",
    "addressUk": "вул. У. Самчука 14, 21-й н.к.",
    "emails": [
      "fv.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-32-90",
      "(032) 258-32-89"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ippo/aip": {
    "key": "/ippo/aip",
    "instituteSlug": "/ippo",
    "slug": "aip",
    "officialUrl": "https://lpnu.ua/aip",
    "headUk": "д.ю.н., професор Бліхар Марія Миронівна",
    "addressUk": "вул. Князя Романа, 1-3, 19 -й н.к., кім.325",
    "emails": [
      "aip.dept@lpnu.ua",
      "AIP_INPP@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-30-46",
      "(032) 258-30-47"
    ],
    "socials": [
      {
        "label": "forms.gle",
        "url": "https://forms.gle/UqdJCYEf6TwZZUKDA"
      }
    ],
    "summaryUk": ""
  },
  "/ippo/zhzmk": {
    "key": "/ippo/zhzmk",
    "instituteSlug": "/ippo",
    "slug": "zhzmk",
    "officialUrl": "https://lpnu.ua/zhzmk",
    "headUk": "к.соц.ком., доцент Галаджун Зоряна Володимирівна",
    "addressUk": "вул. Князя Романа, 3, 20-й н. к., кім. 108, 108а",
    "emails": [
      "ZhZMK.dept@lpnu.ua",
      "GZMK_INPP@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-31-03",
      "(032) 258-31-04"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/zhzmk"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UCNPNtT4_nhUJhbwSehBYOwQ"
      },
      {
        "label": "vm.tiktok.com",
        "url": "https://vm.tiktok.com/ZMFBfPfBm/"
      },
      {
        "label": "science.lpnu.ua",
        "url": "http://science.lpnu.ua/sjs"
      }
    ],
    "summaryUk": "Вісник Національного університету «Львівська політехніка» , тематична серія «Журналістські науки»"
  },
  "/ippo/mkp": {
    "key": "/ippo/mkp",
    "instituteSlug": "/ippo",
    "slug": "mkp",
    "officialUrl": "https://lpnu.ua/mkp",
    "headUk": "д.юр. н., проф. Гумін Олексій Михайлович",
    "addressUk": "вул. Князя Романа 1/3, 19-й н.к., кім. 331",
    "emails": [
      "kpp.dept@lpnu.ua",
      "KPP_INPP@lp.edu.ua"
    ],
    "phones": [
      "(032) 258-30-36"
    ],
    "socials": [
      {
        "label": "forms.gle",
        "url": "https://forms.gle/UqdJCYEf6TwZZUKDA"
      }
    ],
    "summaryUk": ""
  },
  "/ippo/pio": {
    "key": "/ippo/pio",
    "instituteSlug": "/ippo",
    "slug": "pio",
    "officialUrl": "https://lpnu.ua/pio",
    "headUk": "д.пед.н., професор Горохівська Тетяна Миколаївна",
    "addressUk": "вул. В. Чорновола 57, 36 навчальний корпус, 706 кімн.",
    "emails": [
      "psu.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-32-29;",
      "(032) 258-32-32"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ippo/ppmz": {
    "key": "/ippo/ppmz",
    "instituteSlug": "/ippo",
    "slug": "ppmz",
    "officialUrl": "https://lpnu.ua/ppmz",
    "headUk": "к.психол.н., Орищин-Буждиган Лідія Степанівна",
    "addressUk": "Проспект В'ячеслава Чорновола 57 (36 навчальний корпус). Кабінет № 506 кафедра ППМЗ. Кабінет № 507 Завідувач кафедри",
    "emails": [
      "tpp.dept@lpnu.ua"
    ],
    "phones": [
      "258-32-43 (кафедра)",
      "258-32-44 (завідувач)"
    ],
    "socials": [
      {
        "label": "forms.gle",
        "url": "https://forms.gle/Kbh2BWMh2i3Tb5cF7"
      }
    ],
    "summaryUk": ""
  },
  "/ippo/tpk": {
    "key": "/ippo/tpk",
    "instituteSlug": "/ippo",
    "slug": "tpk",
    "officialUrl": "https://lpnu.ua/tpk",
    "headUk": "д.ю.н., проф. Ковальчук Віталій Богданович",
    "addressUk": "вул.Князя Романа 1-3, 19 -й н.к., кім. 327",
    "emails": [
      "TIFP.dept@lpnu.ua",
      "tfp.archive@lpnu.ua"
    ],
    "phones": [
      "(032) 258-30-26",
      "(032) 258-30-43",
      "(032) 258-30-23"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/cafedra.tifp"
      },
      {
        "label": "forms.gle",
        "url": "https://forms.gle/UqdJCYEf6TwZZUKDA"
      }
    ],
    "summaryUk": ""
  },
  "/ippo/tpp": {
    "key": "/ippo/tpp",
    "instituteSlug": "/ippo",
    "slug": "tpp",
    "officialUrl": "https://lpnu.ua/tpp",
    "headUk": "д.психол.н., проф. Галян Ігор Михайлович",
    "addressUk": "Проспект В'ячеслава Чорновола 57 (36 навчальний корпус). Кабінет № 513 кафедра ТПП. Кабінет № 512 Завідувач кафедри",
    "emails": [],
    "phones": [],
    "socials": [],
    "summaryUk": ""
  },
  "/ippo/tsbp": {
    "key": "/ippo/tsbp",
    "instituteSlug": "/ippo",
    "slug": "tsbp",
    "officialUrl": "https://lpnu.ua/tsbp",
    "headUk": "",
    "addressUk": "",
    "emails": [],
    "phones": [],
    "socials": [
      {
        "label": "britishlawcentre.co.uk",
        "url": "https://www.britishlawcentre.co.uk/lviv/"
      }
    ],
    "summaryUk": ""
  },
  "/ippo/tszr": {
    "key": "/ippo/tszr",
    "instituteSlug": "/ippo",
    "slug": "tszr",
    "officialUrl": "https://lpnu.ua/tszr",
    "headUk": "кандидат юридичних наук, доцент, заслужений юрист України Ковальчук Олена Богданівна",
    "addressUk": "",
    "emails": [],
    "phones": [],
    "socials": [],
    "summaryUk": ""
  },
  "/ippo/ciot": {
    "key": "/ippo/ciot",
    "instituteSlug": "/ippo",
    "slug": "ciot",
    "officialUrl": "https://lpnu.ua/ciot",
    "headUk": "доктор педагогічних наук, доцент Носкова Маргарита Вячеславівна",
    "addressUk": "вул. В. Чорновола 57, 3й поверх, м.Львів, 79005",
    "emails": [
      "ciot@lpnu.ua"
    ],
    "phones": [
      "Приймальна: кабінет 313, тел. 258-32-38",
      "Директор: кабінет 312, тел. 258-32-39",
      "Укладання договорів з фізичними та юридичними особами: кабінет 304, тел. 258-32-34",
      "Організація навчання, видача сертифікатів: кабінет 311,  тел. 258-32-37"
    ],
    "socials": [
      {
        "label": "ciot.lpnu.ua",
        "url": "http://ciot.lpnu.ua"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/groups/758178817719894"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/ciot_lpnu/"
      },
      {
        "label": "mon.gov.ua",
        "url": "https://mon.gov.ua/ua/ministerstvo/poslugi/licenzuvannya/vidomosti-pro-pravo-zdijsnennya-osvitnoyi-diyalnosti/vidomosti-pro-pravo-zdijsnennya-osvitnoyi-diyalnosti-u-sveri-vischoi-osviti/lvivska-oblast-l"
      },
      {
        "label": "docs.google.com",
        "url": "https://docs.google.com/spreadsheets/d/1-kA4sDX_xGHcYJK0JwObwjKvKkktBal_vIdsXV6a3No/edit?gid=0#gid=0"
      }
    ],
    "summaryUk": "Відповідно до Постанови Кабінету Міністрів України № 800 від 21.08.2019 року, документи про підвищення кваліфікації видані Центром інноваційних освітніх технологій Національного університету «Львівська політехніка» не потребують затвердження педагогічними (вченими) радами закладів освіти та приймаються атестаційними комісіями без додаткових узгоджень."
  },
  "/ippo/tspp": {
    "key": "/ippo/tspp",
    "instituteSlug": "/ippo",
    "slug": "tspp",
    "officialUrl": "https://lpnu.ua/tspp",
    "headUk": "д.юр.н., професор Личенко Ірина Олександрівна",
    "addressUk": "вул. Князя Романа 3, 19-й н. к., кім. 312",
    "emails": [
      "tspp.dept@lpnu.ua"
    ],
    "phones": [
      "(032) 258-30-27 (завідувач кафедри)",
      "(032) 258-30-21(кафедра)",
      "(032) 258-30-45 (кафедра)"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/DepartmentOfCivilLawAndProcess"
      },
      {
        "label": "forms.gle",
        "url": "https://forms.gle/UqdJCYEf6TwZZUKDA"
      }
    ],
    "summaryUk": ""
  },
  "/ippo/cbpd": {
    "key": "/ippo/cbpd",
    "instituteSlug": "/ippo",
    "slug": "cbpd",
    "officialUrl": "https://lpnu.ua/cbpd",
    "headUk": "",
    "addressUk": "м. Львів, вул. Театральна, 11",
    "emails": [
      "bpd.center@lpnu.ua"
    ],
    "phones": [],
    "socials": [
      {
        "label": "docs.google.com",
        "url": "https://docs.google.com/forms/d/1wthSNRVFAgOBSp1JiILnaXv4XJ0i0V_rAp45ISLNeHI/viewform?edit_requested=true"
      }
    ],
    "summaryUk": "Правова допомога в Юридичній клініці надається щовівторка та щосереди з 14:45 до 16:10 , у форматі онлайн та офлайн (за вибором клієнта). Реєстрація на консультацію Юридичної клініки Інституту права, психології та інноваційної освіти Національного університету «Львівська політехніка», після реєстрації ми надішлемо посилання на zoom."
  },
  "/ipro/lots": {
    "key": "/ipro/lots",
    "instituteSlug": "/ipro",
    "slug": "lots",
    "officialUrl": "https://lpnu.ua/lots",
    "headUk": "",
    "addressUk": "вул. Митрополита Андрея 5, 4-й н.к., кім. 1",
    "emails": [
      "loc@lpnu.ua"
    ],
    "phones": [
      "(032) 258-23-54",
      "(032) 258-14-96"
    ],
    "socials": [
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/lingvocenter"
      }
    ],
    "summaryUk": "Лінгвістично-освітній центр було створено 19 жовтня 2011 року на базі Інституту післядипломної освіти (нині Інститут професійного розвитку та неперервної освіти) Національного університету «Львівська політехніка». Поштовхом до створення центру став розвиток сфери ІТ у Львові, що супроводжувався запитами роботодавців на кваліфікованих спеціалістів із високим рівнем володіння англійською мовою."
  },
  "/ipro/nuots": {
    "key": "/ipro/nuots",
    "instituteSlug": "/ipro",
    "slug": "nuots",
    "officialUrl": "https://lpnu.ua/nuots",
    "headUk": "к.т.н. Денис Невінський",
    "addressUk": "вул. І. Горбачевського, 18, каб. 307",
    "emails": [],
    "phones": [
      "(032) 258-21-03"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ipro/tsentr-mikrokvalifikatsii": {
    "key": "/ipro/tsentr-mikrokvalifikatsii",
    "instituteSlug": "/ipro",
    "slug": "tsentr-mikrokvalifikatsii",
    "officialUrl": "https://lpnu.ua/tsentr-mikrokvalifikatsii",
    "headUk": "",
    "addressUk": "вул. Митрополита Андрея 5, 4-й н.к., кім. 16",
    "emails": [
      "microcredential.center@lpnu.ua"
    ],
    "phones": [
      "(032) 258-22-40"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ipro/tsentr-profesiinoi-atestatsii-ta-sertyfikatsii": {
    "key": "/ipro/tsentr-profesiinoi-atestatsii-ta-sertyfikatsii",
    "instituteSlug": "/ipro",
    "slug": "tsentr-profesiinoi-atestatsii-ta-sertyfikatsii",
    "officialUrl": "https://lpnu.ua/tsentr-profesiinoi-atestatsii-ta-sertyfikatsii",
    "headUk": "",
    "addressUk": "м. Львів, вул. Митрополита Андрея 5, 4-й навч. корпус, каб. 1.",
    "emails": [
      "denys.i.skvortsov@lpnu.ua"
    ],
    "phones": [
      "(032) 258-23-54",
      "(032) 258-25-80",
      "+38 068 351 14 96"
    ],
    "socials": [
      {
        "label": "zakon.rada.gov.ua",
        "url": "http://zakon.rada.gov.ua/laws/show/2118-19"
      },
      {
        "label": "zakon.rada.gov.ua",
        "url": "https://zakon.rada.gov.ua/laws/show/600-2021-%D0%BF#Text"
      },
      {
        "label": "zakon2.rada.gov.ua",
        "url": "http://zakon2.rada.gov.ua/laws/show/z0822-18"
      },
      {
        "label": "zakon2.rada.gov.ua",
        "url": "http://zakon2.rada.gov.ua/laws/show/z0823-18"
      },
      {
        "label": "zakon2.rada.gov.ua",
        "url": "http://zakon2.rada.gov.ua/laws/show/z0826-18"
      },
      {
        "label": "zakon2.rada.gov.ua",
        "url": "http://zakon2.rada.gov.ua/laws/show/z0824-18"
      }
    ],
    "summaryUk": "Національний університет «Львівська політехніка» здійснює професійну атестацію осіб, які мають намір провадити діяльність із сертифікації енергетичної ефективності та обстеження інженерних систем будівель."
  },
  "/ipro/tsentr-pidvyshchennia-kvalifikatsii-publichnykh-sluzhbovtsiv": {
    "key": "/ipro/tsentr-pidvyshchennia-kvalifikatsii-publichnykh-sluzhbovtsiv",
    "instituteSlug": "/ipro",
    "slug": "tsentr-pidvyshchennia-kvalifikatsii-publichnykh-sluzhbovtsiv",
    "officialUrl": "https://lpnu.ua/tsentr-pidvyshchennia-kvalifikatsii-publichnykh-sluzhbovtsiv",
    "headUk": "",
    "addressUk": "",
    "emails": [],
    "phones": [
      "+38 063 72 42 613"
    ],
    "socials": [],
    "summaryUk": ""
  },
  "/ipro/tspkf": {
    "key": "/ipro/tspkf",
    "instituteSlug": "/ipro",
    "slug": "tspkf",
    "officialUrl": "https://lpnu.ua/tspkf",
    "headUk": "",
    "addressUk": "вул. Митрополита Андрея 5, 4 -й н.к., кім. 1",
    "emails": [
      "dpo@lpnu.ua"
    ],
    "phones": [
      "(032) 258-23-54",
      "+38 068 351 14 96"
    ],
    "socials": [
      {
        "label": "lpnu.ua",
        "url": "https://lpnu.ua/node/10850"
      }
    ],
    "summaryUk": "Високий рівень динамічності технологічного й економічного розвитку обумовлює необхідність постійного підвищення кваліфікації фахівців, набуття ними нових професійних, комунікаційних та інших компетентностей. Світові освітні тенденції засвідчують все вищу актуальність програм «навчання упродовж життя»."
  }
};

export function getDepartmentMeta(instSlug: string, deptSlug: string): DepartmentMeta | undefined {
  const normInst = instSlug.startsWith('/') ? instSlug : '/' + instSlug;
  return DEPARTMENTS_META[normInst + '/' + deptSlug];
}
