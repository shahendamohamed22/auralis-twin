import React, { Suspense, lazy } from "react";
import { BatteryMedium, Box, Scan, Car, ArrowUpRight } from "lucide-react";
import { components } from "../lib/data.js";
import { Badge } from "./UI.jsx";
const CarScene = lazy(() => import("./CarScene.jsx"));
export default function VehicleView({
  mode,
  onMode,
  selected,
  onSelect,
  unlocked = false,
  compact = false,
  showParts = false,
  coolingIssue = true,
}) {
  return (
    <div className="vehicle-view">
      <div className="view-top">
        <div className="segmented" aria-label="Car presentation">
          {[
            ["exterior", "Exterior", Car],
            ["components", "Inside", Box],
            ["digital", "Digital", Scan],
          ].map(([id, name, Icon]) => (
            <button
              key={id}
              className={mode === id ? "active" : ""}
              aria-pressed={mode === id}
              onClick={() => onMode(id)}
            >
              <Icon size={14} />
              <span>{name}</span>
            </button>
          ))}
        </div>
        <span className="view-model">ORIGINAL KIT · 01</span>
      </div>
      <Suspense
        fallback={
          <div className="model-loading">
            <span />
            Preparing your car…
          </div>
        }
      >
        <CarScene
          mode={mode}
          selected={selected}
          onSelect={onSelect}
          unlocked={unlocked}
          compact={compact}
          coolingIssue={coolingIssue}
        />
      </Suspense>
      {showParts && (
        <div className="part-list" aria-label="Select a car component">
          {components.map((c) => (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={selected === c.id ? "active" : ""}
            >
              <i
                className={
                  "status-dot " +
                  (c.id === "cooling"
                    ? coolingIssue === null
                      ? "unknown"
                      : coolingIssue
                        ? "attention"
                        : "good"
                    : c.id === "doors"
                      ? unlocked
                        ? "attention"
                        : "good"
                      : c.state)
                }
              />
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
