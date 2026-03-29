import { useState } from 'react';
import {
  ArrowLeft, Eye, Heart, Plus, Trash2, ChevronUp, ChevronDown,
  Copy, Type, Calendar, MapPin, Clock, MessageSquare, Quote,
  Minus, BookOpen, Footprints, Palette, X
} from 'lucide-react';
import { useStore, genId } from '../store';
import type { Block, BlockType, Theme } from '../types';
import BlockRenderer from './BlockRenderer';

const blockTypes: { type: BlockType; label: string; icon: any; description: string }[] = [
  { type: 'hero', label: 'Обложка', icon: Type, description: 'Заглавный блок' },
  { type: 'names', label: 'Имена', icon: Heart, description: 'Имена пары' },
  { type: 'date', label: 'Дата', icon: Calendar, description: 'Дата и обратный отсчёт' },
  { type: 'venue', label: 'Место', icon: MapPin, description: 'Место проведения' },
  { type: 'schedule', label: 'Программа', icon: Clock, description: 'Расписание дня' },
  { type: 'story', label: 'История', icon: BookOpen, description: 'Ваша love story' },
  { type: 'quote', label: 'Цитата', icon: Quote, description: 'Красивая цитата' },
  { type: 'rsvp', label: 'RSVP', icon: MessageSquare, description: 'Форма ответа' },
  { type: 'divider', label: 'Разделитель', icon: Minus, description: 'Визуальный разделитель' },
  { type: 'footer', label: 'Подвал', icon: Footprints, description: 'Завершение' },
];

function getDefaultProps(type: BlockType): Record<string, any> {
  switch (type) {
    case 'hero': return { title: 'Свадьба', subtitle: 'Мы приглашаем вас', backgroundStyle: 'gradient', gradientFrom: '#f5f0e8', gradientTo: '#e8dcc8', overlayOpacity: 0.3 };
    case 'names': return { groomName: 'Жених', brideName: 'Невеста', connector: '&', layout: 'horizontal' };
    case 'date': return { date: '2025-09-15', time: '15:00', showCountdown: true, label: 'Дата свадьбы' };
    case 'venue': return { ceremony: 'Название места', ceremonyAddress: 'Адрес', banquet: '', banquetAddress: '', showMap: false };
    case 'schedule': return { events: [{ time: '15:00', title: 'Церемония', icon: '💍' }, { time: '17:00', title: 'Банкет', icon: '🍽️' }] };
    case 'story': return { title: 'Наша история', events: [{ year: '2020', text: 'Мы встретились' }, { year: '2025', text: 'Свадьба!' }] };
    case 'quote': return { text: 'Любовь — это когда ты смотришь на человека и не можешь представить свою жизнь без него', author: '' };
    case 'rsvp': return { title: 'Подтверждение', subtitle: 'Ждём вашего ответа', fields: ['name', 'guests', 'message'] };
    case 'divider': return { style: 'line', width: 60 };
    case 'footer': return { text: 'С любовью', hashtag: '#НашаСвадьба' };
    default: return {};
  }
}

function PropertyEditor({ block, theme, updateBlock, updateTheme }: {
  block: Block;
  theme: Theme;
  updateBlock: (id: string, props: Record<string, any>) => void;
  updateTheme: (t: Partial<Theme>) => void;
}) {
  const [tab, setTab] = useState<'content' | 'style'>('content');

  const inputClass = "w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 bg-white";

  const renderContentFields = () => {
    const p = block.props;
    switch (block.type) {
      case 'hero':
        return (
          <>
            <Field label="Заголовок"><input className={inputClass} value={p.title} onChange={e => updateBlock(block.id, { title: e.target.value })} /></Field>
            <Field label="Подзаголовок"><input className={inputClass} value={p.subtitle} onChange={e => updateBlock(block.id, { subtitle: e.target.value })} /></Field>
            <Field label="Фон">
              <select className={inputClass} value={p.backgroundStyle} onChange={e => updateBlock(block.id, { backgroundStyle: e.target.value })}>
                <option value="gradient">Градиент</option>
                <option value="solid">Однотонный</option>
              </select>
            </Field>
            {p.backgroundStyle === 'gradient' && (
              <div className="grid grid-cols-2 gap-2">
                <Field label="Цвет 1"><input type="color" className="w-full h-8 rounded cursor-pointer" value={p.gradientFrom} onChange={e => updateBlock(block.id, { gradientFrom: e.target.value })} /></Field>
                <Field label="Цвет 2"><input type="color" className="w-full h-8 rounded cursor-pointer" value={p.gradientTo} onChange={e => updateBlock(block.id, { gradientTo: e.target.value })} /></Field>
              </div>
            )}
          </>
        );
      case 'names':
        return (
          <>
            <Field label="Имя жениха"><input className={inputClass} value={p.groomName} onChange={e => updateBlock(block.id, { groomName: e.target.value })} /></Field>
            <Field label="Имя невесты"><input className={inputClass} value={p.brideName} onChange={e => updateBlock(block.id, { brideName: e.target.value })} /></Field>
            <Field label="Соединитель"><input className={inputClass} value={p.connector} onChange={e => updateBlock(block.id, { connector: e.target.value })} /></Field>
            <Field label="Расположение">
              <select className={inputClass} value={p.layout} onChange={e => updateBlock(block.id, { layout: e.target.value })}>
                <option value="horizontal">Горизонтально</option>
                <option value="vertical">Вертикально</option>
              </select>
            </Field>
          </>
        );
      case 'date':
        return (
          <>
            <Field label="Дата"><input type="date" className={inputClass} value={p.date} onChange={e => updateBlock(block.id, { date: e.target.value })} /></Field>
            <Field label="Время"><input type="time" className={inputClass} value={p.time} onChange={e => updateBlock(block.id, { time: e.target.value })} /></Field>
            <Field label="Подпись"><input className={inputClass} value={p.label} onChange={e => updateBlock(block.id, { label: e.target.value })} /></Field>
            <Field label="Обратный отсчёт">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={p.showCountdown} onChange={e => updateBlock(block.id, { showCountdown: e.target.checked })} className="rounded" />
                Показывать
              </label>
            </Field>
          </>
        );
      case 'venue':
        return (
          <>
            <Field label="Церемония"><input className={inputClass} value={p.ceremony} onChange={e => updateBlock(block.id, { ceremony: e.target.value })} /></Field>
            <Field label="Адрес церемонии"><input className={inputClass} value={p.ceremonyAddress} onChange={e => updateBlock(block.id, { ceremonyAddress: e.target.value })} /></Field>
            <Field label="Банкет"><input className={inputClass} value={p.banquet} onChange={e => updateBlock(block.id, { banquet: e.target.value })} /></Field>
            <Field label="Адрес банкета"><input className={inputClass} value={p.banquetAddress} onChange={e => updateBlock(block.id, { banquetAddress: e.target.value })} /></Field>
          </>
        );
      case 'schedule':
        return (
          <>
            {(p.events || []).map((ev: any, i: number) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Событие {i + 1}</span>
                  <button onClick={() => {
                    const events = [...p.events];
                    events.splice(i, 1);
                    updateBlock(block.id, { events });
                  }} className="text-red-300 hover:text-red-500"><Trash2 className="w-3 h-3" /></button>
                </div>
                <input className={inputClass} placeholder="Время" value={ev.time} onChange={e => {
                  const events = [...p.events];
                  events[i] = { ...events[i], time: e.target.value };
                  updateBlock(block.id, { events });
                }} />
                <input className={inputClass} placeholder="Название" value={ev.title} onChange={e => {
                  const events = [...p.events];
                  events[i] = { ...events[i], title: e.target.value };
                  updateBlock(block.id, { events });
                }} />
                <input className={inputClass} placeholder="Эмодзи" value={ev.icon} onChange={e => {
                  const events = [...p.events];
                  events[i] = { ...events[i], icon: e.target.value };
                  updateBlock(block.id, { events });
                }} />
              </div>
            ))}
            <button onClick={() => {
              const events = [...(p.events || []), { time: '18:00', title: 'Новое событие', icon: '✨' }];
              updateBlock(block.id, { events });
            }} className="w-full py-2 text-sm text-rose-500 border border-dashed border-rose-200 rounded-lg hover:bg-rose-50 transition-colors">
              + Добавить событие
            </button>
          </>
        );
      case 'story':
        return (
          <>
            <Field label="Заголовок"><input className={inputClass} value={p.title} onChange={e => updateBlock(block.id, { title: e.target.value })} /></Field>
            {(p.events || []).map((ev: any, i: number) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Момент {i + 1}</span>
                  <button onClick={() => {
                    const events = [...p.events];
                    events.splice(i, 1);
                    updateBlock(block.id, { events });
                  }} className="text-red-300 hover:text-red-500"><Trash2 className="w-3 h-3" /></button>
                </div>
                <input className={inputClass} placeholder="Год" value={ev.year} onChange={e => {
                  const events = [...p.events];
                  events[i] = { ...events[i], year: e.target.value };
                  updateBlock(block.id, { events });
                }} />
                <textarea className={inputClass + ' resize-none'} rows={2} placeholder="Описание" value={ev.text} onChange={e => {
                  const events = [...p.events];
                  events[i] = { ...events[i], text: e.target.value };
                  updateBlock(block.id, { events });
                }} />
              </div>
            ))}
            <button onClick={() => {
              const events = [...(p.events || []), { year: '2025', text: 'Новый момент' }];
              updateBlock(block.id, { events });
            }} className="w-full py-2 text-sm text-rose-500 border border-dashed border-rose-200 rounded-lg hover:bg-rose-50 transition-colors">
              + Добавить момент
            </button>
          </>
        );
      case 'quote':
        return (
          <>
            <Field label="Текст цитаты"><textarea className={inputClass + ' resize-none'} rows={3} value={p.text} onChange={e => updateBlock(block.id, { text: e.target.value })} /></Field>
            <Field label="Автор"><input className={inputClass} value={p.author} onChange={e => updateBlock(block.id, { author: e.target.value })} /></Field>
          </>
        );
      case 'rsvp':
        return (
          <>
            <Field label="Заголовок"><input className={inputClass} value={p.title} onChange={e => updateBlock(block.id, { title: e.target.value })} /></Field>
            <Field label="Подзаголовок"><input className={inputClass} value={p.subtitle} onChange={e => updateBlock(block.id, { subtitle: e.target.value })} /></Field>
            <Field label="Поля формы">
              {['name', 'guests', 'dietary', 'message'].map(field => (
                <label key={field} className="flex items-center gap-2 text-sm py-1">
                  <input type="checkbox" checked={(p.fields || []).includes(field)} onChange={e => {
                    const fields = e.target.checked ? [...(p.fields || []), field] : (p.fields || []).filter((f: string) => f !== field);
                    updateBlock(block.id, { fields });
                  }} className="rounded" />
                  {{ name: 'Имя', guests: 'Кол-во гостей', dietary: 'Предпочтения в еде', message: 'Пожелание' }[field]}
                </label>
              ))}
            </Field>
          </>
        );
      case 'divider':
        return (
          <>
            <Field label="Стиль">
              <select className={inputClass} value={p.style} onChange={e => updateBlock(block.id, { style: e.target.value })}>
                <option value="line">Линия</option>
                <option value="ornament">Орнамент</option>
              </select>
            </Field>
            {p.style === 'line' && (
              <Field label="Ширина (%)">
                <input type="range" min="10" max="100" value={p.width || 60} onChange={e => updateBlock(block.id, { width: parseInt(e.target.value) })} className="w-full" />
                <span className="text-xs text-gray-400">{p.width || 60}%</span>
              </Field>
            )}
          </>
        );
      case 'footer':
        return (
          <>
            <Field label="Текст"><input className={inputClass} value={p.text} onChange={e => updateBlock(block.id, { text: e.target.value })} /></Field>
            <Field label="Хештег"><input className={inputClass} value={p.hashtag} onChange={e => updateBlock(block.id, { hashtag: e.target.value })} /></Field>
          </>
        );
      default: return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
        <button
          onClick={() => setTab('content')}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${tab === 'content' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
        >
          Контент
        </button>
        <button
          onClick={() => setTab('style')}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${tab === 'style' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
        >
          Стиль
        </button>
      </div>

      {tab === 'content' ? (
        <div className="space-y-3">{renderContentFields()}</div>
      ) : (
        <div className="space-y-3">
          <Field label="Основной цвет"><input type="color" className="w-full h-8 rounded cursor-pointer" value={theme.primaryColor} onChange={e => updateTheme({ primaryColor: e.target.value })} /></Field>
          <Field label="Дополнительный цвет"><input type="color" className="w-full h-8 rounded cursor-pointer" value={theme.secondaryColor} onChange={e => updateTheme({ secondaryColor: e.target.value })} /></Field>
          <Field label="Цвет фона"><input type="color" className="w-full h-8 rounded cursor-pointer" value={theme.backgroundColor} onChange={e => updateTheme({ backgroundColor: e.target.value })} /></Field>
          <Field label="Цвет текста"><input type="color" className="w-full h-8 rounded cursor-pointer" value={theme.textColor} onChange={e => updateTheme({ textColor: e.target.value })} /></Field>
          <Field label="Акцентный цвет"><input type="color" className="w-full h-8 rounded cursor-pointer" value={theme.accentColor} onChange={e => updateTheme({ accentColor: e.target.value })} /></Field>
          <Field label="Шрифт заголовков">
            <select className={inputClass} value={theme.fontHeading} onChange={e => updateTheme({ fontHeading: e.target.value })}>
              <option value="'Cormorant Garamond', serif">Cormorant Garamond</option>
              <option value="'Playfair Display', serif">Playfair Display</option>
              <option value="'Inter', sans-serif">Inter</option>
              <option value="'Montserrat', sans-serif">Montserrat</option>
            </select>
          </Field>
          <Field label="Акцентный шрифт">
            <select className={inputClass} value={theme.fontAccent} onChange={e => updateTheme({ fontAccent: e.target.value })}>
              <option value="'Great Vibes', cursive">Great Vibes</option>
              <option value="'Cormorant Garamond', serif">Cormorant Garamond</option>
              <option value="'Playfair Display', serif">Playfair Display</option>
            </select>
          </Field>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-medium text-gray-500 mb-1 block">{label}</label>
      {children}
    </div>
  );
}

export default function Editor() {
  const {
    invitation, setPage, selectedBlockId, selectBlock,
    updateBlock, addBlock, removeBlock, moveBlock, duplicateBlock,
    updateTheme,
  } = useStore();
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [showThemePanel, setShowThemePanel] = useState(false);

  if (!invitation) return null;

  const selectedBlock = selectedBlockId
    ? invitation.blocks.find((b) => b.id === selectedBlockId)
    : null;

  const handleAddBlock = (type: BlockType) => {
    const block: Block = {
      id: genId(),
      type,
      props: getDefaultProps(type),
    };
    addBlock(block, selectedBlockId || undefined);
    setShowAddPanel(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top Bar */}
      <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 flex-shrink-0 z-50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPage('templates')}
            className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Шаблоны</span>
          </button>
          <div className="w-px h-6 bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-rose-400" fill="currentColor" />
            <span className="text-sm font-medium text-gray-700 hidden sm:inline">
              {invitation.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowThemePanel(!showThemePanel)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">Тема</span>
          </button>
          <button
            onClick={() => setShowAddPanel(!showAddPanel)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Блок</span>
          </button>
          <button
            onClick={() => setPage('preview')}
            className="flex items-center gap-1.5 px-4 py-1.5 text-sm bg-rose-500 text-white rounded-lg hover:bg-rose-400 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">Просмотр</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Add Block Panel */}
        {showAddPanel && (
          <div className="absolute top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-lg p-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900">Добавить блок</h3>
                <button onClick={() => setShowAddPanel(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {blockTypes.map((bt) => (
                  <button
                    key={bt.type}
                    onClick={() => handleAddBlock(bt.type)}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl hover:bg-rose-50 transition-colors border border-gray-100 hover:border-rose-200"
                  >
                    <bt.icon className="w-5 h-5 text-gray-400" />
                    <span className="text-xs font-medium text-gray-700">{bt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Theme Panel */}
        {showThemePanel && (
          <div className="absolute top-0 right-0 z-40 bg-white border-l border-b border-gray-200 shadow-lg p-4 w-72 max-h-[calc(100vh-56px)] overflow-y-auto rounded-bl-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Настройки темы</h3>
              <button onClick={() => setShowThemePanel(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <Field label="Основной цвет"><input type="color" className="w-full h-8 rounded cursor-pointer" value={invitation.theme.primaryColor} onChange={e => updateTheme({ primaryColor: e.target.value })} /></Field>
              <Field label="Дополнительный"><input type="color" className="w-full h-8 rounded cursor-pointer" value={invitation.theme.secondaryColor} onChange={e => updateTheme({ secondaryColor: e.target.value })} /></Field>
              <Field label="Фон"><input type="color" className="w-full h-8 rounded cursor-pointer" value={invitation.theme.backgroundColor} onChange={e => updateTheme({ backgroundColor: e.target.value })} /></Field>
              <Field label="Текст"><input type="color" className="w-full h-8 rounded cursor-pointer" value={invitation.theme.textColor} onChange={e => updateTheme({ textColor: e.target.value })} /></Field>
              <Field label="Акцент"><input type="color" className="w-full h-8 rounded cursor-pointer" value={invitation.theme.accentColor} onChange={e => updateTheme({ accentColor: e.target.value })} /></Field>
              <Field label="Шрифт заголовков">
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" value={invitation.theme.fontHeading} onChange={e => updateTheme({ fontHeading: e.target.value })}>
                  <option value="'Cormorant Garamond', serif">Cormorant Garamond</option>
                  <option value="'Playfair Display', serif">Playfair Display</option>
                  <option value="'Inter', sans-serif">Inter</option>
                  <option value="'Montserrat', sans-serif">Montserrat</option>
                </select>
              </Field>
              <Field label="Акцентный шрифт">
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" value={invitation.theme.fontAccent} onChange={e => updateTheme({ fontAccent: e.target.value })}>
                  <option value="'Great Vibes', cursive">Great Vibes</option>
                  <option value="'Cormorant Garamond', serif">Cormorant Garamond</option>
                  <option value="'Playfair Display', serif">Playfair Display</option>
                </select>
              </Field>
            </div>
          </div>
        )}

        {/* Block List Sidebar */}
        <div className="w-56 bg-white border-r border-gray-200 flex-shrink-0 overflow-y-auto hidden md:block">
          <div className="p-3">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
              Блоки ({invitation.blocks.length})
            </h3>
            <div className="space-y-1">
              {invitation.blocks.map((block, idx) => {
                const bt = blockTypes.find((b) => b.type === block.type);
                const Icon = bt?.icon || Type;
                return (
                  <button
                    key={block.id}
                    onClick={() => selectBlock(block.id === selectedBlockId ? null : block.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                      block.id === selectedBlockId
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate flex-1">{bt?.label || block.type}</span>
                    <span className="text-[10px] text-gray-300">{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-lg mx-auto">
            {invitation.blocks.map((block) => (
              <div
                key={block.id}
                className={`relative group cursor-pointer transition-all ${
                  block.id === selectedBlockId
                    ? 'ring-2 ring-rose-400 ring-offset-2 rounded-lg'
                    : 'hover:ring-1 hover:ring-gray-300 hover:ring-offset-1 rounded-lg'
                }`}
                onClick={() => selectBlock(block.id)}
              >
                {/* Block toolbar */}
                <div
                  className={`absolute -top-3 right-2 z-20 flex items-center gap-1 bg-white rounded-full shadow-md border border-gray-200 px-1 py-0.5 ${
                    block.id === selectedBlockId ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  } transition-opacity`}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); moveBlock(block.id, 'up'); }}
                    className="p-1 text-gray-400 hover:text-gray-700"
                    title="Вверх"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); moveBlock(block.id, 'down'); }}
                    className="p-1 text-gray-400 hover:text-gray-700"
                    title="Вниз"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); duplicateBlock(block.id); }}
                    className="p-1 text-gray-400 hover:text-gray-700"
                    title="Дублировать"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeBlock(block.id); }}
                    className="p-1 text-red-300 hover:text-red-500"
                    title="Удалить"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="overflow-hidden rounded-lg">
                  <BlockRenderer block={block} theme={invitation.theme} />
                </div>
              </div>
            ))}

            {/* Add block button at bottom */}
            <button
              onClick={() => setShowAddPanel(true)}
              className="w-full mt-4 py-6 border-2 border-dashed border-gray-300 rounded-xl text-gray-400 hover:text-rose-500 hover:border-rose-300 transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <Plus className="w-5 h-5" />
              Добавить блок
            </button>
          </div>
        </div>

        {/* Properties Panel */}
        {selectedBlock && (
          <div className="w-72 bg-white border-l border-gray-200 flex-shrink-0 overflow-y-auto hidden lg:block">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">
                  {blockTypes.find((b) => b.type === selectedBlock.type)?.label || 'Блок'}
                </h3>
                <button onClick={() => selectBlock(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <PropertyEditor
                block={selectedBlock}
                theme={invitation.theme}
                updateBlock={updateBlock}
                updateTheme={updateTheme}
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile selected block properties */}
      {selectedBlock && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-xl max-h-[50vh] overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">
                {blockTypes.find((b) => b.type === selectedBlock.type)?.label}
              </h3>
              <button onClick={() => selectBlock(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <PropertyEditor
              block={selectedBlock}
              theme={invitation.theme}
              updateBlock={updateBlock}
              updateTheme={updateTheme}
            />
          </div>
        </div>
      )}
    </div>
  );
}
