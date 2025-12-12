import React from 'react';
import CRUDTable from './CRUDTable/CRUDTable';

const data = [
    {
        "id": 1,
        "name": "Москва",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 2,
        "name": "Вологда",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 3,
        "name": "Санкт-Петербург",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 4,
        "name": "Новосибирск",
        "timezone": "Asia/Novosibirsk"
    },
    {
        "id": 5,
        "name": "Екатеринбург",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 6,
        "name": "Казань",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 7,
        "name": "Нижний Новгород",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 8,
        "name": "Челябинск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 9,
        "name": "Самара",
        "timezone": "Europe/Samara"
    },
    {
        "id": 10,
        "name": "Омск",
        "timezone": "Asia/Omsk"
    },
    {
        "id": 11,
        "name": "Ростов-на-Дону",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 12,
        "name": "Уфа",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 13,
        "name": "Красноярск",
        "timezone": "Asia/Krasnoyarsk"
    },
    {
        "id": 14,
        "name": "Воронеж",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 15,
        "name": "Пермь",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 16,
        "name": "Волгоград",
        "timezone": "Europe/Volgograd"
    },
    {
        "id": 17,
        "name": "Краснодар",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 18,
        "name": "Саратов",
        "timezone": "Europe/Saratov"
    },
    {
        "id": 19,
        "name": "Тюмень",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 20,
        "name": "Тольятти",
        "timezone": "Europe/Samara"
    },
    {
        "id": 21,
        "name": "Ижевск",
        "timezone": "Europe/Samara"
    },
    {
        "id": 22,
        "name": "Барнаул",
        "timezone": "Asia/Barnaul"
    },
    {
        "id": 23,
        "name": "Ульяновск",
        "timezone": "Europe/Ulyanovsk"
    },
    {
        "id": 24,
        "name": "Иркутск",
        "timezone": "Asia/Irkutsk"
    },
    {
        "id": 25,
        "name": "Хабаровск",
        "timezone": "Asia/Vladivostok"
    },
    {
        "id": 26,
        "name": "Ярославль",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 27,
        "name": "Владивосток",
        "timezone": "Asia/Vladivostok"
    },
    {
        "id": 28,
        "name": "Махачкала",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 29,
        "name": "Томск",
        "timezone": "Asia/Tomsk"
    },
    {
        "id": 30,
        "name": "Оренбург",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 31,
        "name": "Кемерово",
        "timezone": "Asia/Krasnoyarsk"
    },
    {
        "id": 32,
        "name": "Новокузнецк",
        "timezone": "Asia/Krasnoyarsk"
    },
    {
        "id": 33,
        "name": "Рязань",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 34,
        "name": "Астрахань",
        "timezone": "Europe/Astrakhan"
    },
    {
        "id": 35,
        "name": "Набережные Челны",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 36,
        "name": "Пенза",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 37,
        "name": "Киров",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 38,
        "name": "Липецк",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 39,
        "name": "Чебоксары",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 40,
        "name": "Калининград",
        "timezone": "Europe/Kaliningrad"
    },
    {
        "id": 41,
        "name": "Тула",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 42,
        "name": "Курск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 43,
        "name": "Сочи",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 44,
        "name": "Ставрополь",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 45,
        "name": "Улан-Удэ",
        "timezone": "Asia/Irkutsk"
    },
    {
        "id": 46,
        "name": "Магнитогорск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 47,
        "name": "Тверь",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 48,
        "name": "Иваново",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 49,
        "name": "Брянск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 50,
        "name": "Белгород",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 51,
        "name": "Сургут",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 52,
        "name": "Владимир",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 53,
        "name": "Архангельск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 54,
        "name": "Чита",
        "timezone": "Asia/Chita"
    },
    {
        "id": 55,
        "name": "Калуга",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 56,
        "name": "Смоленск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 57,
        "name": "Волжский",
        "timezone": "Europe/Volgograd"
    },
    {
        "id": 58,
        "name": "Саранск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 59,
        "name": "Череповец",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 60,
        "name": "Вологда",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 61,
        "name": "Владикавказ",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 62,
        "name": "Мурманск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 63,
        "name": "Тамбов",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 64,
        "name": "Петрозаводск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 65,
        "name": "Нижний Тагил",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 66,
        "name": "Кострома",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 67,
        "name": "Новороссийск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 68,
        "name": "Йошкар-Ола",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 69,
        "name": "Химки",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 70,
        "name": "Севастополь",
        "timezone": "Europe/Simferopol"
    },
    {
        "id": 71,
        "name": "Стерлитамак",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 72,
        "name": "Орск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 73,
        "name": "Нижневартовск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 74,
        "name": "Балашиха",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 75,
        "name": "Ангарск",
        "timezone": "Asia/Irkutsk"
    },
    {
        "id": 76,
        "name": "Благовещенск",
        "timezone": "Asia/Yakutsk"
    },
    {
        "id": 77,
        "name": "Королёв",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 78,
        "name": "Псков",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 79,
        "name": "Южно-Сахалинск",
        "timezone": "Asia/Sakhalin"
    },
    {
        "id": 80,
        "name": "Бийск",
        "timezone": "Asia/Barnaul"
    },
    {
        "id": 81,
        "name": "Прокопьевск",
        "timezone": "Asia/Krasnoyarsk"
    },
    {
        "id": 82,
        "name": "Энгельс",
        "timezone": "Europe/Saratov"
    },
    {
        "id": 83,
        "name": "Рыбинск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 84,
        "name": "Норильск",
        "timezone": "Asia/Krasnoyarsk"
    },
    {
        "id": 85,
        "name": "Балаково",
        "timezone": "Europe/Saratov"
    },
    {
        "id": 86,
        "name": "Новомосковск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 87,
        "name": "Каменск-Уральский",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 88,
        "name": "Златоуст",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 89,
        "name": "Мытищи",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 90,
        "name": "Электросталь",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 91,
        "name": "Альметьевск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 92,
        "name": "Салават",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 93,
        "name": "Миасс",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 94,
        "name": "Керчь",
        "timezone": "Europe/Simferopol"
    },
    {
        "id": 95,
        "name": "Находка",
        "timezone": "Asia/Vladivostok"
    },
    {
        "id": 96,
        "name": "Копейск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 97,
        "name": "Хасавюрт",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 98,
        "name": "Нефтеюганск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 99,
        "name": "Первоуральск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 100,
        "name": "Орехово-Зуево",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 101,
        "name": "Нефтекамск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 102,
        "name": "Новочебоксарск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 103,
        "name": "Красногорск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 104,
        "name": "Серпухов",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 105,
        "name": "Новошахтинск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 106,
        "name": "Нояхбрьск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 107,
        "name": "Ессентуки",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 108,
        "name": "Железногорск",
        "timezone": "Asia/Krasnoyarsk"
    },
    {
        "id": 109,
        "name": "Канск",
        "timezone": "Asia/Krasnoyarsk"
    },
    {
        "id": 110,
        "name": "Назрань",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 111,
        "name": "Гатчина",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 112,
        "name": "Сарапул",
        "timezone": "Europe/Samara"
    },
    {
        "id": 113,
        "name": "Евпатория",
        "timezone": "Europe/Simferopol"
    },
    {
        "id": 114,
        "name": "Воткинск",
        "timezone": "Europe/Samara"
    },
    {
        "id": 115,
        "name": "Ногинск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 116,
        "name": "Елабуга",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 117,
        "name": "Реутов",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 118,
        "name": "Жуковский",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 119,
        "name": "Азов",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 120,
        "name": "Уссурийск",
        "timezone": "Asia/Vladivostok"
    },
    {
        "id": 121,
        "name": "Березники",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 122,
        "name": "Соликамск",
        "timezone": "Asia/Yekaterinburg"
    },
    {
        "id": 123,
        "name": "Раменское",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 124,
        "name": "Домодедово",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 125,
        "name": "Магадан",
        "timezone": "Asia/Magadan"
    },
    {
        "id": 126,
        "name": "Глазов",
        "timezone": "Europe/Samara"
    },
    {
        "id": 127,
        "name": "Каменск-Шахтинский",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 128,
        "name": "Железнодорожный",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 129,
        "name": "Кандалакша",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 130,
        "name": "Великий Новгород",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 131,
        "name": "Кызыл",
        "timezone": "Asia/Krasnoyarsk"
    },
    {
        "id": 132,
        "name": "Анапа",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 133,
        "name": "Геленджик",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 134,
        "name": "Ейск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 135,
        "name": "Туапсе",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 136,
        "name": "Адлер",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 137,
        "name": "Лабинск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 138,
        "name": "Кропоткин",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 139,
        "name": "Славянск-на-Кубани",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 140,
        "name": "Тихорецк",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 141,
        "name": "Белореченск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 142,
        "name": "Армавир",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 143,
        "name": "Новокубанск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 144,
        "name": "Усть-Лабинск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 145,
        "name": "Кореновск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 146,
        "name": "Абинск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 147,
        "name": "Апшеронск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 148,
        "name": "Горячий Ключ",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 149,
        "name": "Гулькевичи",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 150,
        "name": "Ейск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 151,
        "name": "Каневская",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 152,
        "name": "Крымск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 153,
        "name": "Курганинск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 154,
        "name": "Ленинградская",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 155,
        "name": "Новороссийск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 156,
        "name": "Приморско-Ахтарск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 157,
        "name": "Славянск-на-Кубани",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 158,
        "name": "Темрюк",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 159,
        "name": "Тимашевск",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 160,
        "name": "Тихорецк",
        "timezone": "Europe/Moscow"
    },
    {
        "id": 161,
        "name": "Усть-Лабинск",
        "timezone": "Europe/Moscow"
    }
]

const Test = () => {
  return (
    <CRUDTable data={data} />
  );
};

export default Test;
