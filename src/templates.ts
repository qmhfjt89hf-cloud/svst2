import type { Template } from './types';

export const templates: Template[] = [
  {
    id: 'classic-elegance',
    name: 'Классическая элегантность',
    description: 'Утончённый дизайн с золотыми акцентами и классической типографикой',
    previewGradient: 'linear-gradient(135deg, #f5f0e8 0%, #e8dcc8 50%, #d4c5a0 100%)',
    invitation: {
      id: 'tpl-1',
      name: 'Классическая элегантность',
      theme: {
        primaryColor: '#8b7355',
        secondaryColor: '#c4a86b',
        backgroundColor: '#faf7f2',
        textColor: '#3d3224',
        accentColor: '#d4af37',
        fontHeading: "'Cormorant Garamond', serif",
        fontBody: "'Inter', sans-serif",
        fontAccent: "'Great Vibes', cursive",
      },
      blocks: [
        {
          id: 'b1',
          type: 'hero',
          props: {
            title: 'Приглашение на свадьбу',
            subtitle: 'Мы нашли друг друга',
            backgroundStyle: 'gradient',
            gradientFrom: '#f5f0e8',
            gradientTo: '#e8dcc8',
            overlayOpacity: 0.3,
          },
        },
        {
          id: 'b2',
          type: 'names',
          props: {
            groomName: 'Александр',
            brideName: 'Екатерина',
            connector: '&',
            layout: 'horizontal',
          },
        },
        {
          id: 'b3',
          type: 'date',
          props: {
            date: '2025-09-15',
            time: '15:00',
            showCountdown: true,
            label: 'Дата нашей свадьбы',
          },
        },
        {
          id: 'b4',
          type: 'venue',
          props: {
            ceremony: 'Усадьба «Архангельское»',
            ceremonyAddress: 'Московская область, Красногорский район',
            banquet: 'Ресторан «Белый Сад»',
            banquetAddress: 'Москва, ул. Тверская, д. 24',
            showMap: false,
          },
        },
        {
          id: 'b5',
          type: 'schedule',
          props: {
            events: [
              { time: '15:00', title: 'Церемония', icon: '💍' },
              { time: '16:00', title: 'Фуршет', icon: '🥂' },
              { time: '17:00', title: 'Банкет', icon: '🍽️' },
              { time: '20:00', title: 'Танцы', icon: '💃' },
              { time: '22:00', title: 'Торт', icon: '🎂' },
            ],
          },
        },
        {
          id: 'b6',
          type: 'quote',
          props: {
            text: 'Любовь — это не смотреть друг на друга, а смотреть вместе в одном направлении',
            author: 'Антуан де Сент-Экзюпери',
          },
        },
        {
          id: 'b7',
          type: 'rsvp',
          props: {
            title: 'Подтверждение участия',
            subtitle: 'Пожалуйста, подтвердите своё присутствие до 1 сентября',
            fields: ['name', 'guests', 'dietary', 'message'],
          },
        },
        {
          id: 'b8',
          type: 'footer',
          props: {
            text: 'С любовью, Александр & Екатерина',
            hashtag: '#АлександрИЕкатерина',
          },
        },
      ],
    },
  },
  {
    id: 'modern-minimal',
    name: 'Современный минимализм',
    description: 'Чистый и лаконичный дизайн для современных пар',
    previewGradient: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, #e0e0e0 100%)',
    invitation: {
      id: 'tpl-2',
      name: 'Современный минимализм',
      theme: {
        primaryColor: '#1a1a1a',
        secondaryColor: '#666666',
        backgroundColor: '#ffffff',
        textColor: '#1a1a1a',
        accentColor: '#c9a96e',
        fontHeading: "'Playfair Display', serif",
        fontBody: "'Montserrat', sans-serif",
        fontAccent: "'Playfair Display', serif",
      },
      blocks: [
        {
          id: 'b10',
          type: 'hero',
          props: {
            title: 'Свадьба',
            subtitle: 'Приглашаем вас разделить нашу радость',
            backgroundStyle: 'solid',
            gradientFrom: '#ffffff',
            gradientTo: '#f8f8f8',
            overlayOpacity: 0,
          },
        },
        {
          id: 'b11',
          type: 'names',
          props: {
            groomName: 'Дмитрий',
            brideName: 'Анна',
            connector: 'и',
            layout: 'vertical',
          },
        },
        {
          id: 'b12',
          type: 'date',
          props: {
            date: '2025-08-20',
            time: '16:00',
            showCountdown: true,
            label: 'Сохраните дату',
          },
        },
        {
          id: 'b13',
          type: 'divider',
          props: {
            style: 'line',
            width: 60,
          },
        },
        {
          id: 'b14',
          type: 'venue',
          props: {
            ceremony: 'Лофт «Модерн»',
            ceremonyAddress: 'Санкт-Петербург, наб. Фонтанки, 78',
            banquet: '',
            banquetAddress: '',
            showMap: false,
          },
        },
        {
          id: 'b15',
          type: 'schedule',
          props: {
            events: [
              { time: '16:00', title: 'Церемония', icon: '✨' },
              { time: '17:00', title: 'Коктейль', icon: '🍸' },
              { time: '18:00', title: 'Ужин', icon: '🍷' },
              { time: '21:00', title: 'Вечеринка', icon: '🎵' },
            ],
          },
        },
        {
          id: 'b16',
          type: 'rsvp',
          props: {
            title: 'RSVP',
            subtitle: 'Ждём ответа до 1 августа',
            fields: ['name', 'guests', 'message'],
          },
        },
        {
          id: 'b17',
          type: 'footer',
          props: {
            text: 'Дмитрий & Анна',
            hashtag: '#ДиАнна2025',
          },
        },
      ],
    },
  },
  {
    id: 'romantic-garden',
    name: 'Романтический сад',
    description: 'Нежные цветочные мотивы и пастельные тона',
    previewGradient: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #f48fb1 100%)',
    invitation: {
      id: 'tpl-3',
      name: 'Романтический сад',
      theme: {
        primaryColor: '#8e4585',
        secondaryColor: '#c2185b',
        backgroundColor: '#fff5f8',
        textColor: '#4a2040',
        accentColor: '#e91e63',
        fontHeading: "'Cormorant Garamond', serif",
        fontBody: "'Inter', sans-serif",
        fontAccent: "'Great Vibes', cursive",
      },
      blocks: [
        {
          id: 'b20',
          type: 'hero',
          props: {
            title: 'Вместе навсегда',
            subtitle: 'Приглашение на торжество',
            backgroundStyle: 'gradient',
            gradientFrom: '#fce4ec',
            gradientTo: '#fff5f8',
            overlayOpacity: 0.1,
          },
        },
        {
          id: 'b21',
          type: 'names',
          props: {
            groomName: 'Михаил',
            brideName: 'Виктория',
            connector: '♥',
            layout: 'horizontal',
          },
        },
        {
          id: 'b22',
          type: 'quote',
          props: {
            text: 'Каждая история любви прекрасна, но наша — моя любимая',
            author: '',
          },
        },
        {
          id: 'b23',
          type: 'date',
          props: {
            date: '2025-06-21',
            time: '14:00',
            showCountdown: true,
            label: 'В этот прекрасный день',
          },
        },
        {
          id: 'b24',
          type: 'venue',
          props: {
            ceremony: 'Ботанический сад',
            ceremonyAddress: 'Москва, Ботаническая ул., д. 4',
            banquet: 'Веранда «Розовый сад»',
            banquetAddress: 'Там же',
            showMap: false,
          },
        },
        {
          id: 'b25',
          type: 'story',
          props: {
            title: 'Наша история',
            events: [
              { year: '2019', text: 'Мы встретились на дне рождения общего друга' },
              { year: '2020', text: 'Первое свидание в парке' },
              { year: '2023', text: 'Предложение в Париже' },
              { year: '2025', text: 'Наша свадьба!' },
            ],
          },
        },
        {
          id: 'b26',
          type: 'rsvp',
          props: {
            title: 'Ждём вас!',
            subtitle: 'Пожалуйста, сообщите нам о вашем решении',
            fields: ['name', 'guests', 'dietary', 'message'],
          },
        },
        {
          id: 'b27',
          type: 'footer',
          props: {
            text: 'С нежностью, Михаил & Виктория',
            hashtag: '#МихаилИВиктория',
          },
        },
      ],
    },
  },
  {
    id: 'rustic-charm',
    name: 'Рустик шарм',
    description: 'Тёплый деревенский стиль с натуральными текстурами',
    previewGradient: 'linear-gradient(135deg, #efebe9 0%, #d7ccc8 50%, #bcaaa4 100%)',
    invitation: {
      id: 'tpl-4',
      name: 'Рустик шарм',
      theme: {
        primaryColor: '#5d4037',
        secondaryColor: '#795548',
        backgroundColor: '#faf5f0',
        textColor: '#3e2723',
        accentColor: '#8d6e63',
        fontHeading: "'Playfair Display', serif",
        fontBody: "'Inter', sans-serif",
        fontAccent: "'Great Vibes', cursive",
      },
      blocks: [
        {
          id: 'b30',
          type: 'hero',
          props: {
            title: 'Мы женимся!',
            subtitle: 'Приглашаем на наш праздник',
            backgroundStyle: 'gradient',
            gradientFrom: '#efebe9',
            gradientTo: '#faf5f0',
            overlayOpacity: 0.2,
          },
        },
        {
          id: 'b31',
          type: 'names',
          props: {
            groomName: 'Иван',
            brideName: 'Мария',
            connector: '&',
            layout: 'horizontal',
          },
        },
        {
          id: 'b32',
          type: 'date',
          props: {
            date: '2025-07-12',
            time: '13:00',
            showCountdown: true,
            label: 'Запомните эту дату',
          },
        },
        {
          id: 'b33',
          type: 'venue',
          props: {
            ceremony: 'Усадьба «Дубровка»',
            ceremonyAddress: 'Подмосковье, Истринский район',
            banquet: 'Там же, шатёр у озера',
            banquetAddress: '',
            showMap: false,
          },
        },
        {
          id: 'b34',
          type: 'schedule',
          props: {
            events: [
              { time: '13:00', title: 'Выездная церемония', icon: '🌿' },
              { time: '14:30', title: 'Фотосессия', icon: '📸' },
              { time: '15:30', title: 'Банкет', icon: '🥖' },
              { time: '19:00', title: 'Вечерняя программа', icon: '🔥' },
            ],
          },
        },
        {
          id: 'b35',
          type: 'rsvp',
          props: {
            title: 'Будете ли вы?',
            subtitle: 'Ответьте, пожалуйста, до 1 июля',
            fields: ['name', 'guests', 'dietary'],
          },
        },
        {
          id: 'b36',
          type: 'footer',
          props: {
            text: 'Иван & Мария',
            hashtag: '#СвадьбаВДубровке',
          },
        },
      ],
    },
  },
];
