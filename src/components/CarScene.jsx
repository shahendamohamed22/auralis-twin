import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { SoftwareRenderer } from "../lib/software-renderer.js";
import { RotateCcw, Minus, Plus, Move3D } from "lucide-react";
import { buildCar, disposeModel } from "../lib/car-model.js";
export default function CarScene({
  mode = "exterior",
  selected,
  onSelect,
  unlocked = false,
  coolingIssue = true,
  compact = false,
}) {
  const mount = useRef(),
    engine = useRef(),
    selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const [failed, setFailed] = useState(false),
    [vector, setVector] = useState(false);
  useEffect(() => {
    const el = mount.current;
    let renderer, frame, observer, controls, scene, envTarget, floor;
    try {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2", {
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      const gpu = !!context;
      if (gpu) {
        renderer = new THREE.WebGLRenderer({
          canvas,
          context,
          antialias: true,
          alpha: true,
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.35;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      } else {
        renderer = new SoftwareRenderer();
        renderer.setQuality("high");
        renderer.setClearColor("#f3f4f6");
        setVector(true);
      }
      renderer.domElement.setAttribute(
        "aria-label",
        "Interactive 3D Auralis car. Drag to rotate, use controls to zoom. Select parts using the list below.",
      );
      renderer.domElement.classList.add("three-surface");
      el.appendChild(renderer.domElement);
      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(5.7, 3.2, 5.8);
      controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(0, 0.73, 0);
      controls.enableDamping = gpu;
      controls.enablePan = false;
      controls.minDistance = 4.7;
      controls.maxDistance = 12;
      controls.maxPolarAngle = Math.PI * 0.49;
      controls.minPolarAngle = 0.25;
      controls.update();
      if (gpu) {
        const pmrem = new THREE.PMREMGenerator(renderer),
          room = new RoomEnvironment();
        envTarget = pmrem.fromScene(room, 0.04);
        scene.environment = envTarget.texture;
        room.dispose();
        pmrem.dispose();
      }
      scene.add(new THREE.AmbientLight("#ffffff", gpu ? 1.2 : 0.78));
      const light = new THREE.DirectionalLight("#ffffff", gpu ? 3 : 0.8);
      light.position.set(3, 7, 5);
      if (gpu) {
        light.castShadow = true;
        light.shadow.mapSize.set(1024, 1024);
        Object.assign(light.shadow.camera, {
          left: -4,
          right: 4,
          top: 4,
          bottom: -4,
          near: 0.1,
          far: 20,
        });
        light.shadow.normalBias = 0.035;
      }
      scene.add(light);
      floor = new THREE.Mesh(
        gpu
          ? new THREE.PlaneGeometry(20, 20)
          : new THREE.CircleGeometry(2.6, 48),
        gpu
          ? new THREE.ShadowMaterial({ opacity: 0.1 })
          : new THREE.MeshBasicMaterial({
              color: "#d9dde2",
              transparent: true,
              opacity: 0.38,
            }),
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -0.015;
      if (!gpu) floor.scale.y = 0.55;
      floor.receiveShadow = true;
      scene.add(floor);
      const ray = new THREE.Raycaster(),
        mouse = new THREE.Vector2();
      let down = { x: 0, y: 0 };
      function start(e) {
        down = { x: e.clientX, y: e.clientY };
      }
      function click(e) {
        if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.set(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          (-(e.clientY - rect.top) / rect.height) * 2 + 1,
        );
        ray.setFromCamera(mouse, camera);
        const hits = ray
          .intersectObject(engine.current?.model || scene, true)
          .filter(
            (h) =>
              h.object.visible &&
              h.object.material?.opacity > 0.15 &&
              h.object.userData.componentId &&
              h.object.userData.componentId !== "body",
          );
        if (hits[0]) selectRef.current?.(hits[0].object.userData.componentId);
      }
      renderer.domElement.addEventListener("pointerdown", start);
      renderer.domElement.addEventListener("pointerup", click);
      engine.current = {
        scene,
        camera,
        renderer,
        controls,
        model: null,
        dirty: true,
      };
      const resize = () => {
        const w = el.clientWidth,
          h = el.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (engine.current) engine.current.dirty = true;
      };
      observer = new ResizeObserver(resize);
      observer.observe(el);
      resize();
      const change = () => {
        if (engine.current) engine.current.dirty = true;
      };
      controls.addEventListener("change", change);
      function animate() {
        frame = requestAnimationFrame(animate);
        controls.update();
        if (engine.current?.dirty) {
          renderer.render(scene, camera);
          engine.current.dirty = false;
        }
      }
      animate();
      return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        renderer.domElement.removeEventListener("pointerdown", start);
        renderer.domElement.removeEventListener("pointerup", click);
        controls.removeEventListener("change", change);
        controls.dispose();
        if (engine.current?.model) disposeModel(engine.current.model);
        floor.geometry.dispose();
        floor.material.dispose();
        envTarget?.dispose();
        renderer.dispose?.();
        renderer.forceContextLoss?.();
        renderer.domElement.remove();
        engine.current = null;
      };
    } catch (e) {
      setFailed(true);
      renderer?.dispose?.();
      return () => {
        cancelAnimationFrame(frame);
        observer?.disconnect();
        controls?.dispose();
        renderer?.domElement?.remove();
      };
    }
  }, []);
  useEffect(() => {
    if (!engine.current) return;
    const e = engine.current;
    if (e.model) {
      e.scene.remove(e.model);
      disposeModel(e.model);
    }
    e.model = buildCar({ mode, selected, unlocked, coolingIssue });
    e.scene.add(e.model);
    e.dirty = true;
  }, [mode, selected, unlocked, coolingIssue]);
  function zoom(factor) {
    const e = engine.current;
    if (!e) return;
    const v = e.camera.position.clone().sub(e.controls.target);
    v.multiplyScalar(factor);
    v.setLength(Math.max(4.7, Math.min(12, v.length())));
    e.camera.position.copy(e.controls.target).add(v);
    e.controls.update();
    e.dirty = true;
  }
  function reset() {
    const e = engine.current;
    if (e) {
      e.camera.position.set(5.7, 3.2, 5.8);
      e.controls.target.set(0, 0.73, 0);
      e.controls.update();
      e.dirty = true;
    }
  }
  return (
    <div className={"car-scene " + (compact ? "compact" : "")}>
      <div ref={mount} className="canvas-mount" data-testid="car-canvas" />
      {failed && (
        <div className="scene-fallback">
          <Move3D size={40} />
          <h3>3D isn’t available in this browser</h3>
          <p>All readings and component controls remain available below.</p>
        </div>
      )}
      <div className="scene-tools">
        <button onClick={() => zoom(0.86)} aria-label="Zoom in">
          <Plus size={17} />
        </button>
        <button onClick={() => zoom(1.16)} aria-label="Zoom out">
          <Minus size={17} />
        </button>
        <button onClick={reset} aria-label="Reset 3D view">
          <RotateCcw size={16} />
        </button>
      </div>
      <span className="orbit-tip">
        <Move3D size={13} /> Drag to explore{vector ? " · software 3D" : ""}
      </span>
    </div>
  );
}
