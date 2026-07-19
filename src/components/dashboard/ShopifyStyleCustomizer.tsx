'use client';

import React, { useState } from 'react';
import {
  Palette,
  Eye,
  Sliders,
  CheckCircle2,
  Sparkles,
  Layers,
  ArrowUp,
  ArrowDown,
  Globe,
  Type,
  Layout,
  Check
} from 'lucide-react';
import { ThemeConfig, ThemeSectionBlock } from '@/types';
import { THEME_PRESETS } from '@/lib/theme-engine';

interface CustomizerProps {
  initialTheme: ThemeConfig;
  onPublish: (publishedTheme: ThemeConfig) => void;
}

export default function ShopifyStyleCustomizer({ initialTheme, onPublish }: CustomizerProps) {
  const [draftTheme, setDraftTheme] = useState<ThemeConfig>(initialTheme);
  const [activeSubTab, setActiveSubTab] = useState<'colors' | 'content' | 'sections'>('colors');
  const [saveMessage, setSaveMessage] = useState('');

  // Toggle Section Block Visibility
  const toggleSectionBlock = (blockId: string) => {
    setDraftTheme(prev => ({
      ...prev,
      sectionBlocks: prev.sectionBlocks.map(block =>
        block.id === blockId ? { ...block, enabled: !block.enabled } : block
      ),
    }));
  };

  // Move Section Block Up / Down
  const moveSectionBlock = (index: number, direction: 'up' | 'down') => {
    const updated = [...draftTheme.sectionBlocks];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= updated.length) return;

    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setDraftTheme(prev => ({
      ...prev,
      sectionBlocks: updated,
    }));
  };

  const handlePublishClick = () => {
    onPublish(draftTheme);
    setSaveMessage('✨ Live Storefront updated successfully (Shopify Sync)!');
    setTimeout(() => setSaveMessage(''), 4000);
  };

  return (
    <div className="space-y-5">
      {saveMessage && (
        <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs p-3 rounded-xl font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* Preset Selector */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <h3 className="font-bold text-sm text-slate-900">Select Niche Base Theme</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.values(THEME_PRESETS).map(preset => (
            <button
              key={preset.themeId}
              onClick={() => setDraftTheme(preset)}
              className={`p-3 rounded-2xl text-left border transition-all ${
                draftTheme.themeId === preset.themeId
                  ? 'border-brand-600 bg-brand-50/50 ring-2 ring-brand-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div
                className="w-full h-10 rounded-xl mb-2 flex items-end p-1.5"
                style={{ backgroundColor: preset.primaryColor }}
              >
                <span className="text-[9px] font-bold text-white uppercase px-1 rounded bg-black/40">
                  {preset.fontFamily}
                </span>
              </div>
              <h4 className="font-bold text-xs text-slate-900">{preset.themeName}</h4>
            </button>
          ))}
        </div>
      </div>

      {/* WordPress / Shopify Customizer Control Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Column: Controls */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <div className="flex space-x-2 border-b border-slate-100 pb-3 font-bold">
            <button
              onClick={() => setActiveSubTab('colors')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeSubTab === 'colors' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              🎨 Colors & Style
            </button>
            <button
              onClick={() => setActiveSubTab('content')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeSubTab === 'content' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              📝 Text & Hero
            </button>
            <button
              onClick={() => setActiveSubTab('sections')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeSubTab === 'sections' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              🧩 Section Blocks
            </button>
          </div>

          {/* SubTab 1: Colors & Style */}
          {activeSubTab === 'colors' && (
            <div className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Primary Theme Color</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={draftTheme.primaryColor}
                    onChange={(e) => setDraftTheme({ ...draftTheme, primaryColor: e.target.value })}
                    className="w-9 h-9 rounded-xl border border-slate-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={draftTheme.primaryColor}
                    onChange={(e) => setDraftTheme({ ...draftTheme, primaryColor: e.target.value })}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Accent Button Color</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={draftTheme.accentColor}
                    onChange={(e) => setDraftTheme({ ...draftTheme, accentColor: e.target.value })}
                    className="w-9 h-9 rounded-xl border border-slate-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={draftTheme.accentColor}
                    onChange={(e) => setDraftTheme({ ...draftTheme, accentColor: e.target.value })}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Typography Font Family</label>
                <select
                  value={draftTheme.fontFamily}
                  onChange={(e) => setDraftTheme({ ...draftTheme, fontFamily: e.target.value as any })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-800"
                >
                  <option value="serif">Georgia Serif (Luxury & Elegance)</option>
                  <option value="sans">Inter Sans-Serif (Modern & Clean)</option>
                  <option value="mono">Fira Code Monospace (Digital & Tech)</option>
                </select>
              </div>
            </div>
          )}

          {/* SubTab 2: Text & Hero */}
          {activeSubTab === 'content' && (
            <div className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Header Banner Image URL</label>
                <input
                  type="text"
                  value={draftTheme.headerBanner}
                  onChange={(e) => setDraftTheme({ ...draftTheme, headerBanner: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Welcome Headline</label>
                <input
                  type="text"
                  value={draftTheme.welcomeHeading}
                  onChange={(e) => setDraftTheme({ ...draftTheme, welcomeHeading: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Subheading Description</label>
                <textarea
                  rows={2}
                  value={draftTheme.subheading}
                  onChange={(e) => setDraftTheme({ ...draftTheme, subheading: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Top Announcement Badge Text</label>
                <input
                  type="text"
                  value={draftTheme.badgeText}
                  onChange={(e) => setDraftTheme({ ...draftTheme, badgeText: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                />
              </div>
            </div>
          )}

          {/* SubTab 3: Section Blocks */}
          {activeSubTab === 'sections' && (
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 block mb-1">
                Shopify Section Layout Manager (Toggle & Reorder)
              </span>
              {draftTheme.sectionBlocks.map((block, idx) => (
                <div key={block.id} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={block.enabled}
                      onChange={() => toggleSectionBlock(block.id)}
                      className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
                    />
                    <span className={`font-bold ${block.enabled ? 'text-slate-900' : 'text-slate-400 line-through'}`}>
                      {block.title}
                    </span>
                  </div>

                  <div className="flex space-x-1">
                    <button
                      onClick={() => moveSectionBlock(idx, 'up')}
                      disabled={idx === 0}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => moveSectionBlock(idx, 'down')}
                      disabled={idx === draftTheme.sectionBlocks.length - 1}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={handlePublishClick}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5 mt-4 text-xs"
          >
            <Check className="w-4 h-4" />
            <span>Publish Customizations Live (Shopify Sync)</span>
          </button>
        </div>

        {/* Right Column: Live Mobile Preview Sandbox */}
        <div className="bg-slate-900 p-4 rounded-3xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold px-2">
            <div className="flex items-center space-x-1.5">
              <Eye className="w-4 h-4 text-emerald-400" />
              <span>Live Mobile Preview Sandbox</span>
            </div>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-500/30">
              REAL-TIME DRAFT
            </span>
          </div>

          {/* Simulated Mobile Device Viewport */}
          <div
            className="bg-slate-50 rounded-2xl overflow-hidden border-4 border-slate-800 shadow-xl max-w-sm mx-auto text-slate-900"
            style={{ fontFamily: draftTheme.fontFamily === 'serif' ? 'Georgia, serif' : 'Inter, sans-serif' }}
          >
            {/* Announcement Top Bar */}
            {draftTheme.sectionBlocks.find(b => b.type === 'announcement')?.enabled && (
              <div
                className="text-white text-[10px] font-bold py-1.5 px-3 text-center"
                style={{ backgroundColor: draftTheme.primaryColor }}
              >
                {draftTheme.badgeText}
              </div>
            )}

            {/* Simulated Store Header */}
            <div className="bg-white p-2.5 border-b border-slate-200 flex justify-between items-center">
              <span className="font-extrabold text-xs text-slate-900">Storefront Preview</span>
              <span className="text-[9px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">INR (₹)</span>
            </div>

            {/* Hero Section */}
            {draftTheme.sectionBlocks.find(b => b.type === 'hero')?.enabled && (
              <div className="relative overflow-hidden bg-slate-900 text-white p-6 text-center space-y-2">
                <img src={draftTheme.headerBanner} className="absolute inset-0 w-full h-full object-cover opacity-30" />
                <div className="relative space-y-1">
                  <h3 className="font-extrabold text-sm text-white">{draftTheme.welcomeHeading}</h3>
                  <p className="text-[10px] text-slate-200">{draftTheme.subheading}</p>
                </div>
              </div>
            )}

            {/* Featured Product Catalog Section */}
            {draftTheme.sectionBlocks.find(b => b.type === 'featured_grid')?.enabled && (
              <div className="p-3 space-y-2">
                <span className="font-extrabold text-xs text-slate-900 block">Featured Products</span>
                <div className="bg-white p-2 rounded-xl border border-slate-200 flex justify-between items-center">
                  <span className="text-[11px] font-bold text-slate-800">18k Emerald Royalty Choker</span>
                  <button
                    className="text-[10px] font-bold text-white px-2.5 py-1 rounded-lg"
                    style={{ backgroundColor: draftTheme.accentColor }}
                  >
                    ₹4,999
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
