const PROFILE = {
    heroPhoto: "assets/images/profile/profile.png",
    aboutPhoto: "assets/images/profile/about.png",
    eduPhoto: "assets/images/profile/education.png"
};

const SERVICES = {
    title: { lao: "ພາທຸລະກິດຂອງທ່ານ ໄປສູ່ອອນໄລນ໌ ຕັ້ງແຕ່ແນວຄິດທຳອິດ ຈົນເຖິງເວັບໄຊຕ໌ທີ່ໃຊ້ງານໄດ້ຈິງ.", en: "Take your business online—from the first idea to a fully functional website." },
    intro: {
        lao: "ບໍລິການສ້າງສັນດ້ານການອອກແບບ, ວິດີໂອ ແລະ ເວັບໄຊ ທີ່ປັບໃຫ້ເໝາະກັບເປົ້າໝາຍຂອງທ່ານ. ລູກຄ້າຮູ້ຈັກຮ້ານຄ້າ, ຮ້ານອາຫານ ຫຼື ຄາເຟ່ ຂອງທ່ານຢູ່ໜ້າຮ້ານແລ້ວ. ຂ້ອຍສ້າງບ້ານອອນລາຍ ທີ່ຊ່ວຍໃຫ້ລູກຄ້າໃໝ່ຊອກຫາທ່ານເຫັນ, ເບິ່ງສິ່ງທີ່ທ່ານມີ ແລະ ຕິດຕໍ່ທ່ານໄດ້ງ່າຍ ເພື່ອໃຫ້ທຸລະກິດຂອງທ່ານສືບຕໍ່ເຮັດວຽກ ເຖິງແມ່ນວ່າຮ້ານຈະປິດແລ້ວ.",
        en: "Creative design, video, and web services tailored to your goals. Customers may already know your shop, restaurant, or café in person. I create an online home that helps new customers find you, see what you offer, and contact you easily, so your business keeps working even after closing time."
    },
    items: [
        {
            icon: "design",
            title: { lao: "ອອກແບບກາຟິກ ແລະ ແບຣນ", en: "Graphic & Brand Design" },
            text: {
                lao: "ສ້າງພາບລັກທີ່ຈົດຈຳໄດ້ ແລະ ສື່ສານແນວຄິດຂອງທ່ານຢ່າງຊັດເຈນ.",
                en: "Build a memorable visual identity and communicate your ideas clearly."
            },
            list: {
                lao: ["ອັດຕະລັກແບຣນ ແລະ ອອກແບບໂລໂກ້", "ໂປສເຕີ ແລະ ສື່ໂຄສະນາ", "ກາຟິກສຳລັບສື່ສັງຄົມ"],
                en: ["Brand identity and logo design", "Posters and promotional graphics", "Social media visuals"]
            }
        },
        {
            icon: "video",
            title: { lao: "ຜະລິດ ແລະ ຕັດຕໍ່ວິດີໂອ", en: "Video Production & Editing" },
            text: {
                lao: "ປ່ຽນຟຸດເທດໃຫ້ເປັນວິດີໂອທີ່ໜ້າສົນໃຈ ເໝາະກັບແບຣນ ແລະ ຜູ້ຊົມຂອງທ່ານ.",
                en: "Shape your footage into engaging videos aligned with your brand and audience."
            },
            list: {
                lao: ["ຕັດຕໍ່ ແລະ ຈັດລຳດັບເລື່ອງ", "ຕັດຕໍ່ຄລິບສັ້ນ ແລະ ວິດີໂອໂຄສະນາ", "ໃສ່ຂໍ້ຄວາມ ແລະ ກຣາຟິກເຄື່ອນໄຫວ"],
                en: ["Editing and story-driven cuts", "Short-form and promotional videos", "Titles and motion graphics"]
            }
        },
        {
            icon: "web",
            title: { lao: "ອອກແບບ ແລະ ພັດທະນາເວັບ", en: "Web Design & Development" },
            text: {
                lao: "ສ້າງເວັບໄຊທີ່ໃຊ້ງານງ່າຍ ຕອບສະໜອງມືຖື ແລະ ສະທ້ອນຕົວຕົນຂອງທ່ານ.",
                en: "Create an easy-to-use, responsive website that reflects your identity."
            },
            list: {
                lao: ["ອອກແບບໜ້າຕາເວັບໄຊ", "ເວັບໄຊສ່ວນຕົວ ແລະ ທຸລະກິດ", "ພັດທະນາໜ້າເວັບໃຫ້ໃຊ້ງານໄດ້ຫຼາຍອຸປະກອນ"],
                en: ["Website interface design", "Personal and business websites", "Responsive front-end development"]
            }
        }
    ],
    cta: {
        title: { lao: "ມີໂຄງການໃນໃຈບໍ?", en: "Have a project in mind?" },
        text: {
            lao: "ເລົ່າແນວຄິດໃຫ້ຂ້ອຍຟັງ ແລະ ມາວາງແຜນນຳກັນ.",
            en: "Tell me about your idea and we can plan the next steps together."
        },
        button: { lao: "ຕິດຕໍ່ຂ້ອຍ", en: "Contact me" }
    }
};

// Optional work logos go in assets/images/logos/work/; set each logo field below to its local path.
const EXPERIENCE = [
    {
        initials: "FL",
        logo: "",
        title: { lao: "ນັກອອກແບບ ແລະ ນັກພັດທະນາເວັບ - Freelance - FOUR S STORY STUDIO", en: "Designer & Web Developer - Freelance - FOUR S STORY STUDIO" },
        place: { lao: "ວຽງຈັນ ປະເທດລາວ", en: "Vientiane, Lao PDR" },
        years: { lao: "2023 - ປະຈຸບັນ", en: "2023 - Present" },
        desc: { lao: "ອອກແບບ, ຕັດຕໍ່ວິດີໂອ ແລະ ພັດທະນາເວັບໄຊໃຫ້ລູກຄ້າທັງບຸກຄົນ ແລະ ທຸລະກິດ.", en: "Design, edit videos, and develop websites for individual and business clients." }
    },
    {
        initials: "CO",
        logo: "",
        title: { lao: "ອອກແບບກຣາຟີກດີໄຊນ໌ - ສະຖາບັນການເງິນຈຸລະພາກບໍ່ຮັບເງິນຝາກ VS", en: "Graphic Designer - VS Non-Deposit-Taking Microfinance Institution" },
        place: { lao: "ວຽງຈັນ ປະເທດລາວ", en: "Vientiane, Lao PDR" },
        years: "2026 - 2027",
        desc: { lao: "ຝຶກງານໄລຍະເວລາ 3 ເດືອນ ແຕ່ເດືອນ ສິງຫາ ຫາ ຕຸລາ 2026.", en: "Completed a three-month internship from August to October 2026." }
    },
    // {
    //     initials: "ST",
    //     logo: "",
    //     title: { lao: "ຕຳແໜ່ງທຳອິດ - ຊື່ບໍລິສັດ", en: "First Position - Company Name" },
    //     place: { lao: "ວຽງຈັນ ປະເທດລາວ", en: "Vientiane, Lao PDR" },
    //     years: "2016 - 2018",
    //     desc: { lao: "ອະທິບາຍໜ້າທີ່ ແລະ ຜົນງານທີ່ສຳຄັນ.", en: "Describe your responsibilities and key results." }
    // }
];

// Optional education logos go in assets/images/logos/education/; set each logo field below to its local path.
const EDUCATION = [

    {
        initials: "UN",
        logo: "",
        title: { lao: "ລະດັບປະລິນຍາຕີ - ສາຂາການພັດທະນາເວັບໄຊຕ໌", en: "Bachelor's Degree in Web Development" },
        place: { lao: "ວຽງຈັນ-ລາວ", en: "Vientiane, Lao PDR" },
        years: "2023 - 2027",
        desc: { lao: "ທີ່ ຄະນະວິທະຍາສາດທຳມະຊາດ - ພາກວິຊາວິທະຍາສາດຄອມພິວເຕີ - ມະຫາວິທະຍາໄລແຫ່ງຊາດ.", en: "Faculty of Natural Sciences, Department of Computer Science, National University of Laos." }
    },
    {
        initials: "TR",
        logo: "",
        title: { lao: "ຫຼັກສູດຝຶກອົບຮົມ - ການອອກແບບ ແລະ ວິດີໂອ", en: "Training Course - Design & Video" },
        place: { lao: "ວຽງຈັນ-ລາວ", en: "Vientiane, Lao PDR" },
        years: "2023",
        desc: { lao: "ມີໃບຢັ້ງຢືນທີ່ໄດ້ຮັບ.", en: "Certificate received." }
    },
    {
        initials: "SC",
        logo: "",
        title: { lao: "ໂຮງຮຽນມັດທະຍົມສົມບູນ - ມສ ເສດຖາທິລາດ", en: "Upper Secondary School - Setthathirath Secondary School" },
        place: { lao: "ອັດຕະປື - ລາວ", en: "Attapeu, Lao PDR" },
        years: "2016 - 2020",
        desc: { lao: "ຫຼັກສູດສາມັນ.", en: "General education curriculum." }
    }
];

const TECH_SKILLS = [
    { name: "HTML", level: 75, icon: "html5", color: "#e44d26" },
    { name: "CSS", level: 75, icon: "css", color: "#2965f1" },
    { name: "Java-script", level: 70, icon: "javascript", color: "#a4bf16" },
    //{ name: "Vue JS", level: 85, badge: "V", color: "#41b883" },
    //{ name: "React JS", level: 95, badge: "Re", color: "#38bdf8" },
    { name: "Next JS", level: 65, icon: "nextdotjs", color: "#111827" },
    { name: "TypeScript", level: 65, icon: "typescript", color: "#3178c6" },
    { name: "PHP", level: 70, icon: "php", color: "#777bb3" },
    //{ name: "Python", level: 77, badge: "Py", color: "#3776ab" },
    { name: "Git", level: 75, icon: "git", color: "#f05032" },
    { name: "GitHub", level: 80, icon: "github", color: "#000000" }
];

const DESIGN_SKILLS = [
    { name: "Adobe Photoshop", level: 80, icon: "photoshop", color: "#001e36" },
    { name: "Adobe Illustrator", level: 75, icon: "illustrator", color: "#330000" },
    { name: "Canva", level: 70, icon: "canva", color: "#00c4cc" }
];

const AI_SKILLS = [
    { name: "AI Skill", level: 85, icon: "sparkles", color: "#a855f7" },
    { name: "ChatGPT", level: 85, icon: "openai", color: "#10a37f" },
    { name: "Claude", level: 75, icon: "claude", color: "#ff9900" },
    { name: "Gemini", level: 80, icon: "gemini", color: "#0066cc" }
];

const PRO_SKILLS = [
    { name: { lao: "ຄວາມຄິດສ້າງສັນ", en: "Creativity" }, level: 90 },
    { name: { lao: "ການສື່ສານ", en: "Communication" }, level: 65 },
    { name: { lao: "ການແກ້ໄຂບັນຫາ", en: "Problem Solving" }, level: 75 },
    { name: { lao: "ການເຮັດວຽກຮ່ວມກັນ", en: "Teamwork" }, level: 85 },
    { name: { lao: "ທັກສະຄອມພິວເຕີ", en: "Computer Skills" }, level: 75 },
    { name: { lao: "ຫ້ອງການ & ສື່ມວນຊົນ", en: "Office & Media" }, level: 85 }
];

const LANGUAGE_SKILLS = [
    { name: "Lao", native: "ພາສາລາວ", proficiency: { lao: "ພາສາແມ່", en: "Native language" }, level: 95, flag: "lao" },
    { name: "Thai", native: "ภาษาไทย", proficiency: { lao: "ຄ່ອງແຄ້ວ / ລະດັບສູງ", en: "Fluent / advanced" }, level: 85, flag: "thai" },
    { name: "English", native: "English", proficiency: { lao: "ລະດັບພື້ນຖານ", en: "Basic" }, level: 20, flag: "uk" },
    { name: "Chinese", native: "中文", proficiency: { lao: "ລະດັບພື້ນຖານ", en: "Basic" }, level: 20, flag: "china" }
];
