const countries = [
  {
    id: 'germany', name: 'Германия', lang: 'немецкий', area: '357 600 км²', people: '83,5 млн',
    cities: [
      { id: 'berlin', name: 'Берлин', area: '891 км²', people: '3,7 млн', year: '1237' },
      { id: 'munich', name: 'Мюнхен', area: '310 км²', people: '1,5 млн', year: '1158' },
      { id: 'frankfurt', name: 'Франкфурт-на-Майне', area: '248 км²', people: '760 тыс.', year: '794' },
    ],
  },
  {
    id: 'france', name: 'Франция', lang: 'французский', area: '551 700 км²', people: '66 млн',
    cities: [
      { id: 'paris', name: 'Париж', area: '105 км²', people: '2,1 млн', year: 'III век до н. э.' },
      { id: 'lyon', name: 'Лион', area: '48 км²', people: '520 тыс.', year: '43 до н. э.' },
      { id: 'marseille', name: 'Марсель', area: '241 км²', people: '870 тыс.', year: 'около 600 до н. э.' },
    ],
  },
  {
    id: 'japan', name: 'Япония', lang: 'японский', area: '378 000 км²', people: '123 млн',
    cities: [
      { id: 'tokyo', name: 'Токио', area: '2 194 км²', people: '14 млн', year: '1457' },
      { id: 'kyoto', name: 'Киото', area: '828 км²', people: '1,45 млн', year: '794' },
      { id: 'osaka', name: 'Осака', area: '225 км²', people: '2,75 млн', year: '17 век' },
    ],
  },
];

export default countries;
