import React from 'react';
import {
  Sun,
  Grid,
  Magnet,
  Ruler,
  Eye,
  ZoomIn,
  ZoomOut,
  Maximize,
} from 'lucide-react';
import { useEditorStore } from '@/store/editor.store';
import { useProjectStore } from '@/store/project.store';

export const BottomBar: React.FC = () => {
  const { statusHint, zoom2D, setZoom2D } = useEditorStore();
  const { project, setProject } = useProjectStore();

  const handleSunChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setProject({
      ...project,
      settings: {
        ...project.settings,
        sunTime: val,
      },
    });
  };

  const handleSeasonChange = (season: 'spring' | 'summer' | 'autumn' | 'winter') => {
    setProject({
      ...project,
      settings: {
        ...project.settings,
        season,
      },
    });
  };

  const toggleSetting = (key: keyof typeof project.settings) => {
    setProject({
      ...project,
      settings: {
        ...project.settings,
        [key]: !project.settings[key],
      },
    });
  };

  const formatSunTime = (time: number) => {
    const hours = Math.floor(time);
    const minutes = Math.floor((time - hours) * 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  return (
    <footer className="h-[44px] bg-surface border-t border-border px-3 flex items-center justify-between text-xs text-text z-20 flex-shrink-0 select-none">
      {/* Left: Sun/Time Slider & Season Selector */}
      <div className="flex items-center gap-3">
        {/* Sun slider */}
        <div className="flex items-center gap-2">
          <Sun className="w-3.5 h-3.5 text-warning" />
          <input
            type="range"
            min="5"
            max="21"
            step="0.25"
            value={project.settings.sunTime}
            onChange={handleSunChange}
            aria-label="Sun time of day"
            className="w-20 sm:w-28 accent-accent cursor-pointer h-1.5 bg-surface-2 rounded-lg"
          />
          <span className="tabular-nums text-text-muted text-[11px] w-10">
            {formatSunTime(project.settings.sunTime)}
          </span>
        </div>

        <div className="h-4 w-px bg-border hidden sm:block" />

        {/* Season pill toggle */}
        <div className="hidden sm:flex items-center bg-surface-2 rounded-lg p-0.5 border border-border text-[11px]">
          {(['spring', 'summer', 'autumn', 'winter'] as const).map((s) => (
            <button
              key={s}
              onClick={() => handleSeasonChange(s)}
              className={`px-2 py-0.5 rounded capitalize transition-colors ${
                project.settings.season === s
                  ? 'bg-surface text-accent font-medium shadow-sm'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Centre: Status Hint */}
      <div className="hidden md:flex items-center text-text-muted text-[11px] truncate max-w-sm lg:max-w-md">
        <span className="truncate">{statusHint}</span>
      </div>

      {/* Right: Toggles & Zoom */}
      <div className="flex items-center gap-2">
        <div className="flex items-center bg-surface-2 rounded-lg p-0.5 border border-border">
          <button
            onClick={() => toggleSetting('showGrid')}
            aria-label="Toggle grid"
            title="Toggle grid (G)"
            className={`p-1.5 rounded transition-colors ${
              project.settings.showGrid ? 'bg-surface text-accent' : 'text-text-muted'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => toggleSetting('snapToGrid')}
            aria-label="Toggle snapping"
            title="Toggle snapping (S)"
            className={`p-1.5 rounded transition-colors ${
              project.settings.snapToGrid ? 'bg-surface text-accent' : 'text-text-muted'
            }`}
          >
            <Magnet className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => toggleSetting('showDimensions')}
            aria-label="Toggle dimension overlays"
            title="Toggle dimensions"
            className={`p-1.5 rounded transition-colors ${
              project.settings.showDimensions ? 'bg-surface text-accent' : 'text-text-muted'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => toggleSetting('showShadows')}
            aria-label="Toggle 3D shadows"
            title="Toggle shadows"
            className={`p-1.5 rounded transition-colors ${
              project.settings.showShadows ? 'bg-surface text-accent' : 'text-text-muted'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="h-4 w-px bg-border hidden sm:block" />

        {/* 2D Zoom Control */}
        <div className="flex items-center gap-1 text-[11px] tabular-nums">
          <button
            onClick={() => setZoom2D(zoom2D - 10)}
            aria-label="Zoom out"
            title="Zoom out"
            className="p-1 rounded text-text-muted hover:text-text hover:bg-surface-2"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="w-8 text-center text-text font-medium">{zoom2D}%</span>
          <button
            onClick={() => setZoom2D(zoom2D + 10)}
            aria-label="Zoom in"
            title="Zoom in"
            className="p-1 rounded text-text-muted hover:text-text hover:bg-surface-2"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoom2D(100)}
            aria-label="Fit to screen"
            title="Fit to screen"
            className="p-1 rounded text-text-muted hover:text-text hover:bg-surface-2 ml-0.5"
          >
            <Maximize className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
