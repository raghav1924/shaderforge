from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import Dict, List

app = FastAPI(title="ShaderForge API", version="1.0.0")


class ShaderUniformsPayload(BaseModel):
    speed: float = Field(default=0.75, ge=0.05, le=3.0)
    scale: float = Field(default=2.2, ge=0.5, le=6.0)
    grain: float = Field(default=0.04, ge=0.0, le=0.2)
    mouseStrength: float = Field(default=0.35, ge=0.0, le=1.0)
    colorA: str = "#38bdf8"
    colorB: str = "#a855f7"
    colorBg: str = "#09090f"


class ExportRequest(BaseModel):
    preset_id: str
    uniforms: ShaderUniformsPayload


PRESETS: List[Dict[str, str]] = [
    {"id": "liquid-aurora", "name": "Liquid Aurora Mesh", "category": "Aurora"},
    {"id": "chromatic-prism", "name": "Chromatic Prism Glass", "category": "Glass"},
    {"id": "obsidian-dither", "name": "Obsidian Bayer Dither", "category": "Dither"},
    {"id": "kinetic-warp-grid", "name": "Kinetic Warp Grid", "category": "Spatial"},
    {"id": "solaris-plasma", "name": "Solaris Metaball Field", "category": "Plasma"},
    {"id": "cyber-phosphor", "name": "Cyber Phosphor Scanline", "category": "Retro"},
]


@app.get("/api/health")
def health() -> Dict[str, object]:
    return {"ok": True, "service": "shaderforge-fastapi", "presets": len(PRESETS)}


@app.get("/api/presets")
def list_presets() -> Dict[str, object]:
    return {"presets": PRESETS}


@app.post("/api/export")
def export_shader(req: ExportRequest) -> Dict[str, object]:
    u = req.uniforms
    component_name = "".join(part.capitalize() for part in req.preset_id.split("-")) + "Bg"
    css_fallback = (
        f"background: radial-gradient(circle at 25% 25%, {u.colorA}33, transparent 55%), {u.colorBg};"
    )
    return {
        "preset_id": req.preset_id,
        "component_name": component_name,
        "css_fallback": css_fallback,
        "uniforms": u.model_dump(),
    }
