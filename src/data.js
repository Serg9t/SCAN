
import why_us_icon_magnifier from "./assets/why_us_icon_magnifier.svg";
import why_us_icon_shield from "./assets/why_us_icon_shield.svg";
import why_us_icon_watch from "./assets/why_us_icon_watch.svg";
import tariffs_icon_lamp from "./assets/tariffs_icon_lamp.svg";
import tariffs_icon_target from "./assets/tariffs_icon_target.svg";
import tariffs_icon_laptop from "./assets/tariffs_icon_laptop.svg";


export const carouselData = [
    {
        id: 1,
        icon: why_us_icon_watch,
        description: 'Высокая и оперативная скорость обработки заявки',
        alt: 'watch'
    },
    {
        id: 2,
        icon: why_us_icon_magnifier,
        description: 'Огромная комплексная база\nданных, обеспечивающая\nобъективный ответ на запрос',
        alt: 'magnifier'
    },
    {
        id: 3,
        icon: why_us_icon_shield,
        description: 'Защита конфеденциальных сведений, не подлежащих разглашению по федеральному законодательству',
        alot: 'shield'
    },
    {
        id: 4,
        icon: why_us_icon_watch,
        description: 'Высокая и оперативная скорость обработки заявки',
        alt: 'watch'
    },
    {
        id: 5,
        icon: why_us_icon_magnifier,
        description: 'Огромная комплексная база\nданных, обеспечивающая\nобъективный ответ на запрос',
        alt: 'magnifier'
    },
]

export const tariffData = [
    {
        title: "Beginner",
        description: "Для небольшого исследования",
        icon: tariffs_icon_lamp,
        color: "tariff-beginner-yellow",
        activeColor: "tariff-beginner-yellow-active",
        tariff: "beginner",
        textColor: "black",
        discountPrice: "799 ₽",
        fullPrice: "1200 ₽",
        creditPrice: "или 150 ₽/мес. при рассрочке на 24 мес.",
        options: ["Безлимитная история запросов", "Безопасная сделка", "Поддержка 24/7"]
    },
    {
        title: "Pro",
        description: "Для HR и фрилансеров",
        icon: tariffs_icon_target,
        color: "tariff-pro-light-blue",
        activeColor: "tariff-pro-light-blue-active",
        tariff: "pro",
        textColor: "black",
        discountPrice: "1 299 ₽",
        fullPrice: "2 600 ₽",
        creditPrice: "или 279 ₽/мес. при рассрочке на 24 мес.",
        options: ["Все пункты тарифа Beginner", "Экспорт истории", "Рекомендации по приоритетам"]
    },
    {
        title: "Business",
        description: "Для корпоративных клиентов",
        icon: tariffs_icon_laptop,
        color: "tariff-business-black",
        activeColor: "tariff-business-black-active",
        tariff: "business",
        textColor: "white",
        discountPrice: "2 379 ₽",
        fullPrice: "3 700 ₽",
        creditPrice: "",
        options: ["Все пункты тарифа Pro", "Безлимитное количество запросов", "Приоритетная поддержка"]
    },
]