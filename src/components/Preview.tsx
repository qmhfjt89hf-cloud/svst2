import { ArrowLeft, Download, Share2, Heart, Smartphone, Monitor } from 'lucide-react';
import { useStore } from '../store';
import BlockRenderer from './BlockRenderer';
import { useState } from 'react';

export default function Preview() {
  const { invitation, setPage } = useStore();
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('mobile');

  if (!invitation) return null;

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Top Bar */}
      <div className="h-14 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4 flex-shrink-0">
        <button
          onClick={() => setPage('editor')}
          className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Редактор</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('mobile')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'mobile' ? 'bg-gray-700 text-white' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Smartphone className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('desktop')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'desktop' ? 'bg-gray-700 text-white' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Monitor className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-400 hover:text-white border border-gray-600 rounded-lg hover:border-gray-500 transition-colors">
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Поделиться</span>
          </button>
          <button className="flex items-center gap-1.5 px-4 py-1.5 text-sm bg-rose-500 text-white rounded-lg hover:bg-rose-400 transition-colors">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Скачать</span>
          </button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 overflow-y-auto flex justify-center p-4 md:p-8">
        <div
          className={`bg-white shadow-2xl transition-all duration-300 overflow-hidden ${
            viewMode === 'mobile'
              ? 'w-[390px] rounded-[2.5rem] ring-4 ring-gray-700'
              : 'w-full max-w-3xl rounded-xl'
          }`}
        >
          {viewMode === 'mobile' && (
            <div className="h-8 bg-gray-800 flex items-center justify-center">
              <div className="w-20 h-4 bg-gray-700 rounded-full" />
            </div>
          )}
          <div className={viewMode === 'mobile' ? 'overflow-y-auto max-h-[calc(100vh-160px)]' : ''}>
            {invitation.blocks.map((block) => (
              <BlockRenderer key={block.id} block={block} theme={invitation.theme} isPreview />
            ))}
            <div className="py-4 text-center">
              <div className="flex items-center justify-center gap-1.5 text-gray-300 text-xs">
                <Heart className="w-3 h-3" fill="currentColor" />
                <span>Создано в WedCraft</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
