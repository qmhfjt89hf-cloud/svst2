import { Heart, Sparkles, Palette, Send, Layers, Eye, ChevronRight, Star } from 'lucide-react';
import { useStore } from '../store';

export default function Landing() {
  const setPage = useStore((s) => s.setPage);

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-400" fill="currentColor" />
            <span
              className="text-xl font-semibold tracking-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              WedCraft
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">Возможности</a>
            <a href="#templates" className="hover:text-gray-900 transition-colors">Шаблоны</a>
            <a href="#how" className="hover:text-gray-900 transition-colors">Как это работает</a>
          </div>
          <button
            onClick={() => setPage('templates')}
            className="px-5 py-2 bg-gray-900 text-white text-sm rounded-full hover:bg-gray-800 transition-colors"
          >
            Начать бесплатно
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-rose-400 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-amber-400 blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 rounded-full text-sm mb-8">
            <Sparkles className="w-4 h-4" />
            Конструктор свадебных приглашений
          </div>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-light mb-6 leading-[1.1] text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Создайте
            <br />
            <span className="italic text-rose-400">идеальное</span>
            <br />
            приглашение
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-xl mx-auto mb-10 font-light leading-relaxed">
            Элегантные шаблоны, интуитивный редактор, мгновенная отправка гостям. Ваше приглашение — ваш стиль.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setPage('templates')}
              className="flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all hover:scale-105 text-base"
            >
              Выбрать шаблон
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('templates');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-2 px-8 py-4 border border-gray-200 rounded-full hover:border-gray-400 transition-colors text-gray-600 text-base"
            >
              Посмотреть примеры
            </button>
          </div>
        </div>

        {/* Preview cards */}
        <div className="max-w-5xl mx-auto mt-20 relative">
          <div className="flex justify-center gap-4 md:gap-6">
            {[
              { gradient: 'from-amber-50 to-amber-100', accent: 'text-amber-700', names: 'А & Е', style: 'classic' },
              { gradient: 'from-rose-50 to-rose-100', accent: 'text-rose-600', names: 'М & В', style: 'romantic' },
              { gradient: 'from-gray-50 to-gray-100', accent: 'text-gray-700', names: 'Д & А', style: 'modern' },
            ].map((card, i) => (
              <div
                key={i}
                className={`w-48 md:w-64 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-b ${card.gradient} p-6 md:p-8 text-center ${
                  i === 1 ? 'scale-110 z-10' : 'opacity-80'
                } transition-transform hover:scale-105`}
              >
                <div className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-4">
                  свадьба
                </div>
                <div
                  className={`text-3xl md:text-4xl ${card.accent} mb-3`}
                  style={{ fontFamily: "'Great Vibes', cursive" }}
                >
                  {card.names}
                </div>
                <div className="w-12 h-px bg-current opacity-20 mx-auto mb-3" />
                <div className="text-xs text-gray-400">15.09.2025</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-5xl font-light text-gray-900 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Всё для вашего приглашения
            </h2>
            <p className="text-gray-500 text-lg font-light">
              Простой и мощный конструктор для создания красивых приглашений
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Palette className="w-6 h-6" />,
                title: 'Готовые шаблоны',
                desc: 'Профессиональные дизайны для любого стиля свадьбы — от классики до минимализма',
              },
              {
                icon: <Layers className="w-6 h-6" />,
                title: 'Блочный редактор',
                desc: 'Добавляйте, удаляйте и переставляйте блоки. Настраивайте каждую деталь',
              },
              {
                icon: <Eye className="w-6 h-6" />,
                title: 'Предпросмотр',
                desc: 'Смотрите, как приглашение будет выглядеть для гостей в реальном времени',
              },
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: 'Уникальный дизайн',
                desc: 'Настройте цвета, шрифты, тексты — сделайте приглашение по-настоящему вашим',
              },
              {
                icon: <Send className="w-6 h-6" />,
                title: 'RSVP форма',
                desc: 'Встроенная форма подтверждения участия — гости ответят в два клика',
              },
              {
                icon: <Heart className="w-6 h-6" />,
                title: 'История любви',
                desc: 'Расскажите вашу историю с помощью красивой таймлайн-секции',
              },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-400 flex items-center justify-center mb-5">
                  {feature.icon}
                </div>
                <h3
                  className="text-xl font-medium text-gray-900 mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed font-light">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates preview */}
      <section id="templates" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-5xl font-light text-gray-900 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Шаблоны на любой вкус
            </h2>
            <p className="text-gray-500 text-lg font-light">
              Выберите основу и настройте под себя
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Классика', gradient: 'from-amber-50 via-amber-100 to-amber-50', emoji: '✨', accent: 'text-amber-700' },
              { name: 'Минимализм', gradient: 'from-gray-50 via-gray-100 to-gray-50', emoji: '◻️', accent: 'text-gray-700' },
              { name: 'Романтика', gradient: 'from-rose-50 via-pink-100 to-rose-50', emoji: '🌸', accent: 'text-rose-600' },
              { name: 'Рустик', gradient: 'from-orange-50 via-amber-50 to-orange-50', emoji: '🌿', accent: 'text-amber-800' },
            ].map((tpl, i) => (
              <button
                key={i}
                onClick={() => setPage('templates')}
                className={`group bg-gradient-to-b ${tpl.gradient} rounded-2xl p-8 text-center hover:shadow-xl transition-all hover:-translate-y-1 border border-transparent hover:border-gray-200`}
              >
                <div className="text-4xl mb-4">{tpl.emoji}</div>
                <div
                  className={`text-2xl ${tpl.accent} mb-2`}
                  style={{ fontFamily: "'Great Vibes', cursive" }}
                >
                  Имя & Имя
                </div>
                <div className="w-10 h-px bg-current opacity-20 mx-auto my-3" />
                <div className="text-xs text-gray-400 tracking-wider uppercase mb-4">
                  {tpl.name}
                </div>
                <div className="text-sm text-gray-400 group-hover:text-gray-600 transition-colors flex items-center justify-center gap-1">
                  Выбрать <ChevronRight className="w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-3xl md:text-5xl font-light text-gray-900 mb-16"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Три простых шага
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Выберите шаблон', desc: 'Подберите дизайн, который отражает ваш стиль' },
              { step: '02', title: 'Настройте', desc: 'Добавьте свои тексты, даты, места и цвета' },
              { step: '03', title: 'Отправьте', desc: 'Поделитесь ссылкой с гостями' },
            ].map((item, i) => (
              <div key={i}>
                <div
                  className="text-5xl font-light text-rose-200 mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.step}
                </div>
                <h3
                  className="text-xl font-medium text-gray-900 mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-3xl md:text-5xl font-light text-gray-900 mb-16"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Отзывы пар
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Анна & Дмитрий', text: 'Гости были в восторге от приглашения! Настолько просто и красиво.' },
              { name: 'Мария & Иван', text: 'Сэкономили кучу времени. За час сделали то, на что у дизайнера ушла бы неделя.' },
              { name: 'Ольга & Сергей', text: 'Удобный редактор, красивые шаблоны. Рекомендуем всем!' },
            ].map((review, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 text-left">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-4 font-light leading-relaxed">«{review.text}»</p>
                <p className="text-sm font-medium text-gray-900">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gray-900 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-3xl md:text-5xl font-light mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Готовы начать?
          </h2>
          <p className="text-gray-400 text-lg mb-10 font-light">
            Создайте своё приглашение прямо сейчас — это бесплатно
          </p>
          <button
            onClick={() => setPage('templates')}
            className="inline-flex items-center gap-2 px-10 py-4 bg-rose-500 text-white rounded-full hover:bg-rose-400 transition-all hover:scale-105 text-base"
          >
            <Heart className="w-5 h-5" fill="currentColor" />
            Создать приглашение
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
          <Heart className="w-4 h-4 text-rose-300" fill="currentColor" />
          <span>WedCraft — с любовью к деталям</span>
        </div>
      </footer>
    </div>
  );
}
