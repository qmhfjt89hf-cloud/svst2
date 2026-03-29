import { ArrowLeft, Heart, Eye } from 'lucide-react';
import { useStore } from '../store';
import { templates } from '../templates';
import { useState } from 'react';
import BlockRenderer from './BlockRenderer';

export default function TemplateGallery() {
  const { setPage, loadTemplate } = useStore();
  const [previewId, setPreviewId] = useState<string | null>(null);
  const previewTemplate = previewId ? templates.find((t) => t.id === previewId) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => setPage('landing')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            На главную
          </button>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-400" fill="currentColor" />
            <span
              className="text-lg font-semibold"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              WedCraft
            </span>
          </div>
          <div className="w-24" />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1
            className="text-3xl md:text-5xl font-light text-gray-900 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Выберите шаблон
          </h1>
          <p className="text-gray-500 font-light text-lg">
            Нажмите на шаблон, чтобы начать редактирование
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100"
            >
              {/* Preview */}
              <div
                className="h-80 relative overflow-hidden"
                style={{ background: tpl.previewGradient }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div
                    className="text-xs tracking-[0.3em] uppercase mb-4 opacity-60"
                    style={{
                      fontFamily: tpl.invitation.theme.fontBody,
                      color: tpl.invitation.theme.secondaryColor,
                    }}
                  >
                    приглашение на свадьбу
                  </div>
                  <div
                    className="text-4xl md:text-5xl mb-3"
                    style={{
                      fontFamily: tpl.invitation.theme.fontAccent,
                      color: tpl.invitation.theme.primaryColor,
                    }}
                  >
                    {tpl.invitation.blocks.find((b) => b.type === 'names')?.props.groomName}
                    {' '}{tpl.invitation.blocks.find((b) => b.type === 'names')?.props.connector}{' '}
                    {tpl.invitation.blocks.find((b) => b.type === 'names')?.props.brideName}
                  </div>
                  <div
                    className="w-16 h-px my-3"
                    style={{ backgroundColor: tpl.invitation.theme.accentColor }}
                  />
                  <div
                    className="text-sm opacity-70"
                    style={{
                      fontFamily: tpl.invitation.theme.fontBody,
                      color: tpl.invitation.theme.secondaryColor,
                    }}
                  >
                    {tpl.invitation.blocks.find((b) => b.type === 'date')?.props.date}
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-3">
                    <button
                      onClick={() => setPreviewId(tpl.id)}
                      className="px-5 py-2.5 bg-white text-gray-900 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      Превью
                    </button>
                    <button
                      onClick={() => loadTemplate(tpl.id)}
                      className="px-5 py-2.5 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
                    >
                      Использовать
                    </button>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3
                  className="text-xl font-medium text-gray-900 mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {tpl.name}
                </h3>
                <p className="text-gray-500 text-sm font-light">{tpl.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview Modal */}
      {previewTemplate && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 flex items-start justify-center overflow-y-auto py-8"
          onClick={() => setPreviewId(null)}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-lg mx-4 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <h3 className="font-medium text-gray-900">{previewTemplate.name}</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setPreviewId(null);
                    loadTemplate(previewTemplate.id);
                  }}
                  className="px-4 py-1.5 bg-gray-900 text-white text-sm rounded-full hover:bg-gray-800"
                >
                  Использовать
                </button>
                <button
                  onClick={() => setPreviewId(null)}
                  className="text-gray-400 hover:text-gray-600 text-xl"
                >
                  ✕
                </button>
              </div>
            </div>
            <div>
              {previewTemplate.invitation.blocks.map((block) => (
                <BlockRenderer
                  key={block.id}
                  block={block}
                  theme={previewTemplate.invitation.theme}
                  isPreview
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
