import { useState } from 'react';
import type { Block, Theme } from '../types';

interface Props {
  block: Block;
  theme: Theme;
  isPreview?: boolean;
}

const months = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

const days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} г.`;
}

function getDayOfWeek(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  return days[d.getDay()];
}

function getCountdown(dateStr: string) {
  const target = new Date(dateStr + 'T00:00:00').getTime();
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) return { days: 0, hours: 0, mins: 0 };
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return { days: d, hours: h, mins: m };
}

function OrnamentSVG({ color }: { color: string }) {
  return (
    <svg width="120" height="30" viewBox="0 0 120 30" fill="none" className="mx-auto my-3 opacity-40">
      <path d="M0 15 Q30 0 60 15 Q90 30 120 15" stroke={color} strokeWidth="1.5" fill="none" />
      <circle cx="60" cy="15" r="3" fill={color} />
      <circle cx="30" cy="8" r="1.5" fill={color} />
      <circle cx="90" cy="22" r="1.5" fill={color} />
    </svg>
  );
}

function HeroBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { title, subtitle, backgroundStyle, gradientFrom, gradientTo } = block.props;
  const bg =
    backgroundStyle === 'gradient'
      ? `linear-gradient(180deg, ${gradientFrom}, ${gradientTo})`
      : theme.backgroundColor;

  return (
    <div
      className="relative flex flex-col items-center justify-center py-20 px-6 text-center min-h-[350px]"
      style={{ background: bg }}
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <svg width="300" height="300" viewBox="0 0 300 300" fill="none">
          <circle cx="150" cy="150" r="140" stroke={theme.accentColor} strokeWidth="0.5" />
          <circle cx="150" cy="150" r="120" stroke={theme.accentColor} strokeWidth="0.5" />
          <circle cx="150" cy="150" r="100" stroke={theme.accentColor} strokeWidth="0.5" />
        </svg>
      </div>
      <OrnamentSVG color={theme.accentColor} />
      <h1
        className="text-lg tracking-[0.3em] uppercase mb-4 font-light"
        style={{ fontFamily: theme.fontBody, color: theme.secondaryColor, letterSpacing: '0.3em' }}
      >
        {subtitle}
      </h1>
      <h2
        className="text-5xl md:text-6xl mb-6 font-light"
        style={{ fontFamily: theme.fontAccent, color: theme.primaryColor }}
      >
        {title}
      </h2>
      <OrnamentSVG color={theme.accentColor} />
    </div>
  );
}

function NamesBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { groomName, brideName, connector, layout } = block.props;
  const isVertical = layout === 'vertical';

  return (
    <div className="py-16 px-6 text-center" style={{ backgroundColor: theme.backgroundColor }}>
      <div
        className={`flex items-center justify-center gap-4 md:gap-8 ${
          isVertical ? 'flex-col' : 'flex-row flex-wrap'
        }`}
      >
        <span
          className={`${isVertical ? 'text-5xl md:text-7xl' : 'text-4xl md:text-6xl'} font-light`}
          style={{ fontFamily: theme.fontAccent, color: theme.primaryColor }}
        >
          {groomName}
        </span>
        <span
          className="text-3xl md:text-4xl"
          style={{ fontFamily: theme.fontAccent, color: theme.accentColor }}
        >
          {connector}
        </span>
        <span
          className={`${isVertical ? 'text-5xl md:text-7xl' : 'text-4xl md:text-6xl'} font-light`}
          style={{ fontFamily: theme.fontAccent, color: theme.primaryColor }}
        >
          {brideName}
        </span>
      </div>
    </div>
  );
}

function DateBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { date, time, showCountdown, label } = block.props;
  const countdown = getCountdown(date);

  return (
    <div className="py-14 px-6 text-center" style={{ backgroundColor: theme.backgroundColor }}>
      {label && (
        <p
          className="text-sm tracking-[0.25em] uppercase mb-6 font-light"
          style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}
        >
          {label}
        </p>
      )}
      <div
        className="text-3xl md:text-4xl mb-2 font-medium"
        style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
      >
        {formatDate(date)}
      </div>
      <div
        className="text-lg capitalize mb-2"
        style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}
      >
        {getDayOfWeek(date)}, {time}
      </div>
      <OrnamentSVG color={theme.accentColor} />
      {showCountdown && (
        <div className="flex justify-center gap-6 md:gap-10 mt-6">
          {[
            { value: countdown.days, label: 'дней' },
            { value: countdown.hours, label: 'часов' },
            { value: countdown.mins, label: 'минут' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div
                className="text-4xl md:text-5xl font-light mb-1"
                style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
              >
                {item.value}
              </div>
              <div
                className="text-xs tracking-[0.15em] uppercase"
                style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function VenueBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { ceremony, ceremonyAddress, banquet, banquetAddress } = block.props;

  return (
    <div className="py-14 px-6 text-center" style={{ backgroundColor: theme.backgroundColor }}>
      <h3
        className="text-2xl md:text-3xl mb-8 font-medium"
        style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
      >
        Место проведения
      </h3>
      <div className="max-w-md mx-auto space-y-8">
        {ceremony && (
          <div>
            <div className="text-3xl mb-2">💒</div>
            <h4
              className="text-xl font-medium mb-1"
              style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
            >
              {ceremony}
            </h4>
            {ceremonyAddress && (
              <p
                className="text-sm font-light"
                style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}
              >
                {ceremonyAddress}
              </p>
            )}
          </div>
        )}
        {banquet && (
          <div>
            <div className="text-3xl mb-2">🥂</div>
            <h4
              className="text-xl font-medium mb-1"
              style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
            >
              {banquet}
            </h4>
            {banquetAddress && (
              <p
                className="text-sm font-light"
                style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}
              >
                {banquetAddress}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ScheduleBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { events } = block.props;

  return (
    <div className="py-14 px-6 text-center" style={{ backgroundColor: theme.backgroundColor }}>
      <h3
        className="text-2xl md:text-3xl mb-10 font-medium"
        style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
      >
        Программа дня
      </h3>
      <div className="max-w-sm mx-auto">
        {(events || []).map((ev: any, i: number) => (
          <div key={i} className="flex items-center gap-4 mb-6">
            <div
              className="text-sm font-medium w-14 text-right"
              style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}
            >
              {ev.time}
            </div>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
              style={{ backgroundColor: theme.accentColor + '15' }}
            >
              {ev.icon}
            </div>
            <div
              className="text-left font-medium"
              style={{ fontFamily: theme.fontBody, color: theme.textColor }}
            >
              {ev.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StoryBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { title, events } = block.props;

  return (
    <div className="py-14 px-6 text-center" style={{ backgroundColor: theme.backgroundColor }}>
      <h3
        className="text-2xl md:text-3xl mb-10 font-medium"
        style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
      >
        {title}
      </h3>
      <div className="max-w-md mx-auto relative">
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
          style={{ backgroundColor: theme.accentColor + '30' }}
        />
        {(events || []).map((ev: any, i: number) => (
          <div key={i} className="relative mb-10 last:mb-0">
            <div
              className="w-3 h-3 rounded-full absolute left-1/2 -translate-x-1/2 top-1"
              style={{ backgroundColor: theme.accentColor }}
            />
            <div className={`${i % 2 === 0 ? 'pr-[55%]' : 'pl-[55%]'} ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
              <div
                className="text-lg font-semibold mb-1"
                style={{ fontFamily: theme.fontHeading, color: theme.accentColor }}
              >
                {ev.year}
              </div>
              <div
                className="text-sm font-light"
                style={{ fontFamily: theme.fontBody, color: theme.textColor }}
              >
                {ev.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuoteBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { text, author } = block.props;

  return (
    <div
      className="py-14 px-8 text-center"
      style={{ backgroundColor: theme.accentColor + '08' }}
    >
      <div
        className="text-5xl mb-4 opacity-20"
        style={{ color: theme.accentColor }}
      >
        ❝
      </div>
      <blockquote
        className="text-xl md:text-2xl font-light italic max-w-lg mx-auto mb-4 leading-relaxed"
        style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
      >
        {text}
      </blockquote>
      {author && (
        <cite
          className="text-sm not-italic tracking-wider"
          style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}
        >
          — {author}
        </cite>
      )}
    </div>
  );
}

function DividerBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { style, width } = block.props;

  if (style === 'ornament') {
    return (
      <div className="py-6" style={{ backgroundColor: theme.backgroundColor }}>
        <OrnamentSVG color={theme.accentColor} />
      </div>
    );
  }

  return (
    <div className="py-6 flex justify-center" style={{ backgroundColor: theme.backgroundColor }}>
      <div
        className="h-px"
        style={{
          width: `${width || 60}%`,
          backgroundColor: theme.accentColor + '40',
        }}
      />
    </div>
  );
}

function RSVPBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { title, subtitle, fields } = block.props;
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="py-14 px-6 text-center" style={{ backgroundColor: theme.backgroundColor }}>
        <div className="text-5xl mb-4">💌</div>
        <h3
          className="text-2xl mb-2"
          style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
        >
          Спасибо!
        </h3>
        <p style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}>
          Ваш ответ принят
        </p>
      </div>
    );
  }

  return (
    <div className="py-14 px-6 text-center" style={{ backgroundColor: theme.backgroundColor }}>
      <h3
        className="text-2xl md:text-3xl mb-3 font-medium"
        style={{ fontFamily: theme.fontHeading, color: theme.primaryColor }}
      >
        {title}
      </h3>
      {subtitle && (
        <p
          className="text-sm mb-8 font-light"
          style={{ fontFamily: theme.fontBody, color: theme.secondaryColor }}
        >
          {subtitle}
        </p>
      )}
      <div className="max-w-sm mx-auto space-y-4">
        {(fields || []).includes('name') && (
          <input
            type="text"
            placeholder="Ваше имя"
            className="w-full px-4 py-3 border text-sm rounded-none outline-none transition-colors"
            style={{
              borderColor: theme.accentColor + '40',
              fontFamily: theme.fontBody,
              color: theme.textColor,
              backgroundColor: 'transparent',
            }}
            onFocus={(e) => (e.target.style.borderColor = theme.accentColor)}
            onBlur={(e) => (e.target.style.borderColor = theme.accentColor + '40')}
          />
        )}
        {(fields || []).includes('guests') && (
          <select
            className="w-full px-4 py-3 border text-sm rounded-none outline-none bg-transparent"
            style={{
              borderColor: theme.accentColor + '40',
              fontFamily: theme.fontBody,
              color: theme.textColor,
            }}
          >
            <option>Количество гостей</option>
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4+</option>
          </select>
        )}
        {(fields || []).includes('dietary') && (
          <input
            type="text"
            placeholder="Предпочтения в еде"
            className="w-full px-4 py-3 border text-sm rounded-none outline-none"
            style={{
              borderColor: theme.accentColor + '40',
              fontFamily: theme.fontBody,
              color: theme.textColor,
              backgroundColor: 'transparent',
            }}
          />
        )}
        {(fields || []).includes('message') && (
          <textarea
            placeholder="Ваше пожелание (необязательно)"
            rows={3}
            className="w-full px-4 py-3 border text-sm rounded-none outline-none resize-none"
            style={{
              borderColor: theme.accentColor + '40',
              fontFamily: theme.fontBody,
              color: theme.textColor,
              backgroundColor: 'transparent',
            }}
          />
        )}
        <button
          onClick={() => setSubmitted(true)}
          className="w-full py-3 text-sm tracking-[0.2em] uppercase transition-opacity hover:opacity-80"
          style={{
            backgroundColor: theme.accentColor,
            color: '#fff',
            fontFamily: theme.fontBody,
          }}
        >
          Подтвердить
        </button>
      </div>
    </div>
  );
}

function FooterBlock({ block, theme }: { block: Block; theme: Theme }) {
  const { text, hashtag } = block.props;

  return (
    <div className="py-14 px-6 text-center" style={{ backgroundColor: theme.backgroundColor }}>
      <OrnamentSVG color={theme.accentColor} />
      <p
        className="text-2xl md:text-3xl mb-4 font-light"
        style={{ fontFamily: theme.fontAccent, color: theme.primaryColor }}
      >
        {text}
      </p>
      {hashtag && (
        <p
          className="text-sm tracking-[0.2em]"
          style={{ fontFamily: theme.fontBody, color: theme.accentColor }}
        >
          {hashtag}
        </p>
      )}
    </div>
  );
}

export default function BlockRenderer({ block, theme, isPreview: _isPreview }: Props) {
  switch (block.type) {
    case 'hero':
      return <HeroBlock block={block} theme={theme} />;
    case 'names':
      return <NamesBlock block={block} theme={theme} />;
    case 'date':
      return <DateBlock block={block} theme={theme} />;
    case 'venue':
      return <VenueBlock block={block} theme={theme} />;
    case 'schedule':
      return <ScheduleBlock block={block} theme={theme} />;
    case 'story':
      return <StoryBlock block={block} theme={theme} />;
    case 'quote':
      return <QuoteBlock block={block} theme={theme} />;
    case 'divider':
      return <DividerBlock block={block} theme={theme} />;
    case 'rsvp':
      return <RSVPBlock block={block} theme={theme} />;
    case 'footer':
      return <FooterBlock block={block} theme={theme} />;
    default:
      return (
        <div className="py-8 text-center text-gray-400 text-sm">
          Неизвестный блок: {block.type}
        </div>
      );
  }
}
