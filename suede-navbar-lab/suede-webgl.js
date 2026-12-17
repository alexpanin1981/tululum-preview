/* ==========================================================================
   TULULUM — Interactive Beige Suede + Anisotropic Embroidery WebGL Engine
   - Zero dependencies (WebGL2 / WebGL1 compatible ES 1.00 GLSL)
   - Ping-Pong FBO nap vector field with capsule strokes & timed decay
   - Capsule direction awareness: brushing back combs over prior nap trace
   - Kajiya-Kay anisotropic shading on embroidered logo stitches + micro-shadow
   - Automatic Idle Sleep (0% idle GPU) + seamless static fallback
   ========================================================================== */
(function (global) {
  'use strict';

  var VS_QUAD = [
    'attribute vec2 aPos;',
    'varying vec2 vUv;',
    'void main() {',
    '  vUv = aPos * 0.5 + 0.5;',
    '  gl_Position = vec4(aPos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FS_SIM = [
    'precision highp float;',
    'varying vec2 vUv;',
    'uniform sampler2D uPrevState;',
    'uniform vec2 uResolution;',
    'uniform vec2 uPrevMousePx;',
    'uniform vec2 uCurrMousePx;',
    'uniform vec2 uStrokeDir;',
    'uniform float uHasStroke;',
    'uniform float uStrokePower;',
    'uniform float uRadiusPx;',
    'uniform float uDt;',
    'uniform float uHoldSec;',
    'uniform float uRecoverSec;',
    'uniform float uZero;',
    'uniform float uMinStep;',
    '',
    'float hash12(vec2 p) {',
    '  vec3 p3 = fract(vec3(p.xyx) * 0.1031);',
    '  p3 += dot(p3, p3.yzx + 33.33);',
    '  return fract((p3.x + p3.y) * p3.z);',
    '}',
    '',
    'float distToSegment(vec2 p, vec2 a, vec2 b) {',
    '  vec2 pa = p - a;',
    '  vec2 ba = b - a;',
    '  float bb = dot(ba, ba);',
    '  float h = bb > 0.0001 ? clamp(dot(pa, ba) / bb, 0.0, 1.0) : 0.0;',
    '  return length(pa - ba * h);',
    '}',
    '',
    'void main() {',
    '  vec4 prev = texture2D(uPrevState, vUv);',
    '  vec2 nap = (prev.rg - uZero) * 2.0;',
    '  float hold = prev.b;',
    '  float strength = prev.a;',
    '',
    '  // Decay when pixel is not actively brushed',
    '  if (strength > 0.002) {',
    '    if (hold > 0.002) {',
    '      float holdStep = max(uDt / max(0.25, uHoldSec), uMinStep);',
    '      hold = max(0.0, hold - holdStep);',
    '    } else {',
    '      float recStep = max(uDt / max(0.5, uRecoverSec), uMinStep);',
    '      float nextStrength = max(0.0, strength - recStep);',
    '      float factor = strength > 0.0001 ? (nextStrength / strength) : 0.0;',
    '      nap *= mix(1.0, factor, 0.85);',
    '      strength = nextStrength;',
    '    }',
    '  } else {',
    '    nap = vec2(0.0);',
    '    hold = 0.0;',
    '    strength = 0.0;',
    '  }',
    '',
    '  // Capsule brush imprint from prev pointer -> curr pointer',
    '  if (uHasStroke > 0.5) {',
    '    vec2 px = vUv * uResolution;',
    '    float d = distToSegment(px, uPrevMousePx, uCurrMousePx);',
    '    float grainJitter = (hash12(px * 0.55) - 0.5) * 0.24;',
    '    float effRadius = max(6.0, uRadiusPx) * (1.0 + grainJitter);',
    '    if (d < effRadius) {',
    '      float falloff = smoothstep(effRadius, 0.0, d);',
    '      falloff = pow(falloff, 1.15);',
    '      float impulse = clamp(falloff * uStrokePower, 0.0, 1.0);',
    '      // Re-combing in reverse/new direction naturally overrides old nap direction',
    '      float combMix = clamp(impulse * 0.92, 0.0, 1.0);',
    '      nap = mix(nap, uStrokeDir, combMix);',
    '      float lenN = length(nap);',
    '      if (lenN > 1.0) nap /= lenN;',
    '      strength = max(strength, impulse);',
    '      hold = max(hold, smoothstep(0.05, 0.35, impulse));',
    '    }',
    '  }',
    '',
    '  if (strength < 0.004) {',
    '    nap = vec2(0.0);',
    '    hold = 0.0;',
    '    strength = 0.0;',
    '  }',
    '',
    '  vec2 encNap = clamp(nap * 0.5 + uZero, 0.0, 1.0);',
    '  gl_FragColor = vec4(encNap, clamp(hold, 0.0, 1.0), clamp(strength, 0.0, 1.0));',
    '}'
  ].join('\n');

  var FS_RENDER = [
    'precision highp float;',
    'varying vec2 vUv;',
    'uniform sampler2D uStateMap;',
    'uniform sampler2D uSuedeAlbedo;',
    'uniform sampler2D uSuedeNormal;',
    'uniform sampler2D uSuedeRoughness;',
    'uniform sampler2D uSuedeDirection;',
    'uniform sampler2D uLogoAlbedo;',
    'uniform sampler2D uLogoNormal;',
    'uniform sampler2D uLogoRoughness;',
    'uniform sampler2D uLogoTangent;',
    '',
    'uniform vec2 uCanvasCss;',
    'uniform float uDpr;',
    'uniform vec4 uLogoRect;',
    'uniform vec2 uSuedeTexSize;',
    'uniform vec2 uLightOffset;',
    'uniform float uLightAngleDeg;',
    'uniform float uBrightnessShift;',
    'uniform float uAnisoStrength;',
    'uniform float uShadowStrength;',
    'uniform float uSuedeEnabled;',
    'uniform float uEmbroideryEnabled;',
    'uniform float uViewMode;',
    'uniform float uZero;',
    '',
    'float kajiyaSpecular(vec3 tangent, vec3 halfVec, float shininess) {',
    '  float tDotH = dot(tangent, halfVec);',
    '  float sinTH = sqrt(max(0.0, 1.0 - tDotH * tDotH));',
    '  float dirAtten = smoothstep(-1.0, 0.0, tDotH);',
    '  return pow(sinTH, shininess) * mix(0.65, 1.0, dirAtten);',
    '}',
    '',
    'void main() {',
    '  // Top-left CSS pixel coordinates matching DOM rects & pointer coordinates',
    '  vec2 cssPx = vec2(gl_FragCoord.x / uDpr, uCanvasCss.y - (gl_FragCoord.y / uDpr));',
    '  vec2 simUv = vec2(cssPx.x / max(1.0, uCanvasCss.x), clamp(cssPx.y / max(1.0, uCanvasCss.y), 0.0, 1.0));',
    '',
    '  // Map beige suede tile centered horizontally, 1:1 grain density, seamless across 1920px+',
    '  float tileW = uSuedeTexSize.x;',
    '  float tileH = uSuedeTexSize.y;',
    '  float uCentered = (cssPx.x - uCanvasCss.x * 0.5) / tileW + 0.5;',
    '  vec2 suedeUv = vec2(fract(uCentered), clamp(cssPx.y / tileH, 0.02, 0.96));',
    '',
    '  vec3 suedeAlbedo = texture2D(uSuedeAlbedo, suedeUv).rgb;',
    '  vec3 suedeN = normalize(texture2D(uSuedeNormal, suedeUv).rgb * 2.0 - 1.0);',
    '  float suedeRough = texture2D(uSuedeRoughness, suedeUv).r;',
    '  vec2 baseNap = normalize((texture2D(uSuedeDirection, suedeUv).rg - 0.5) * 2.0 + vec2(0.0001));',
    '',
    '  vec4 sim = texture2D(uStateMap, vec2(vUv.x, 1.0 - vUv.y));',
    '  vec2 combNap = (sim.rg - uZero) * 2.0;',
    '  float hold = sim.b;',
    '  float strength = sim.a * uSuedeEnabled;',
    '',
    '  // Dynamic studio light shifted up to +-uLightAngleDeg around overhead studio key',
    '  float radMax = radians(uLightAngleDeg);',
    '  vec2 lTilt = uLightOffset * sin(radMax);',
    '  vec3 L = normalize(vec3(0.22 + lTilt.x * 1.35, -0.32 + lTilt.y * 0.95, 0.92));',
    '  vec3 LNeutral = normalize(vec3(0.22, -0.32, 0.92));',
    '  vec3 V = vec3(0.0, 0.0, 1.0);',
    '  vec3 H = normalize(L + V);',
    '',
    '  // Combine resting nap with finger-combed nap',
    '  vec2 effNap = baseNap;',
    '  float napLen = length(combNap);',
    '  if (strength > 0.002 && napLen > 0.01) {',
    '    effNap = normalize(mix(baseNap, combNap / napLen, clamp(strength * 0.92, 0.0, 1.0)));',
    '  }',
    '',
    '  // Organic high-frequency nubuck fiber modulation from real suede pore & roughness maps',
    '  float grainBand = clamp((suedeRough - 0.72) * 3.8, 0.0, 1.0);',
    '  float fiberRelief = dot(suedeN.xy, effNap) * 0.24;',
    '  float tactileStrength = clamp(strength * mix(0.72, 1.24, grainBand), 0.0, 1.0);',
    '',
    '  // Physical suede nap light interaction: moving right smooths nap, left lifts it',
    '  vec3 nPerturbed = normalize(vec3(',
    '    suedeN.x * 1.15 + effNap.x * tactileStrength * 0.30,',
    '    suedeN.y * 1.15 + effNap.y * tactileStrength * 0.26,',
    '    suedeN.z',
    '  ));',
    '  float ndl = max(0.0, dot(nPerturbed, L));',
    '  float ndlRest = max(0.0, dot(suedeN, LNeutral));',
    '  float lightDelta = (ndl - ndlRest) * (0.42 + (1.0 - suedeRough) * 1.05) + fiberRelief * tactileStrength * 0.45;',
    '',
    '  // Directional fiber sheen shift: right(+X) = smoothed powdery sand, left(-X) = lifted toasted suede',
    '  float alongLight = dot(combNap, normalize(vec2(0.88, -0.42)));',
    '  float shadeShift = alongLight * tactileStrength * uBrightnessShift;',
    '  vec3 smoothTint = vec3(1.028, 1.008, 0.972);',
    '  vec3 liftedTint = vec3(0.958, 0.928, 0.898);',
    '  vec3 tintShift = mix(vec3(1.0), alongLight >= 0.0 ? smoothTint : liftedTint, tactileStrength * clamp(uBrightnessShift * 6.5, 0.25, 0.88));',
    '',
    '  vec3 suedeCol = suedeAlbedo * tintShift * (1.0 + shadeShift + lightDelta * uBrightnessShift * 1.35 * clamp(uSuedeEnabled, 0.0, 1.0));',
    '  suedeCol = clamp(suedeCol, vec3(0.0), vec3(1.0));',
    '',
    '  // Logo bounds check in CSS px',
    '  vec2 lUv = vec2(',
    '    (cssPx.x - uLogoRect.x) / max(1.0, uLogoRect.z),',
    '    (cssPx.y - uLogoRect.y) / max(1.0, uLogoRect.w)',
    '  );',
    '  float inLogoBounds = step(0.0, lUv.x) * step(lUv.x, 1.0) * step(0.0, lUv.y) * step(lUv.y, 1.0);',
    '',
    '  // Micro-shadow cast onto suede from embroidery opposite the moving light',
    '  vec2 shPadUv = vec2(',
    '    (cssPx.x - (uLogoRect.x - 10.0)) / max(1.0, uLogoRect.z + 20.0),',
    '    (cssPx.y - (uLogoRect.y - 10.0)) / max(1.0, uLogoRect.w + 20.0)',
    '  );',
    '  float inShadowZone = step(0.0, shPadUv.x) * step(shPadUv.x, 1.0) * step(0.0, shPadUv.y) * step(shPadUv.y, 1.0);',
    '  if (uEmbroideryEnabled > 0.5 && inShadowZone > 0.5) {',
    '    vec2 shDirUv = L.xy * (vec2(4.2, 4.2) / max(vec2(1.0), uLogoRect.zw));',
    '    vec2 shUv = lUv + shDirUv * (0.45 + 0.55 * uShadowStrength);',
    '    float sh = 0.0;',
    '    vec2 blurOff = vec2(1.6, 1.6) / max(vec2(1.0), uLogoRect.zw);',
    '    for (int i = -1; i <= 1; i++) {',
    '      vec2 tap = shUv + vec2(float(i), 0.0) * blurOff;',
    '      if (tap.x >= 0.0 && tap.x <= 1.0 && tap.y >= 0.0 && tap.y <= 1.0) {',
    '        sh += texture2D(uLogoAlbedo, tap).a;',
    '      }',
    '    }',
    '    vec2 tapY1 = shUv + vec2(0.0, blurOff.y);',
    '    vec2 tapY2 = shUv - vec2(0.0, blurOff.y);',
    '    if (tapY1.x >= 0.0 && tapY1.x <= 1.0 && tapY1.y >= 0.0 && tapY1.y <= 1.0) sh += texture2D(uLogoAlbedo, tapY1).a;',
    '    if (tapY2.x >= 0.0 && tapY2.x <= 1.0 && tapY2.y >= 0.0 && tapY2.y <= 1.0) sh += texture2D(uLogoAlbedo, tapY2).a;',
    '    sh /= 5.0;',
    '    float shadowAlpha = clamp(sh * 0.42 * uShadowStrength, 0.0, 0.45);',
    '    // Warm deep espresso suede shadow (#311711 family, never pure black)',
    '    vec3 shadowTarget = suedeCol * vec3(0.56, 0.47, 0.41);',
    '    suedeCol = mix(suedeCol, shadowTarget, shadowAlpha);',
    '  }',
    '',
    '  vec3 finalCol = suedeCol;',
    '  vec3 visNormal = suedeN;',
    '  float visRough = suedeRough;',
    '  vec3 visDir = vec3(effNap * 0.5 + 0.5, strength);',
    '',
    '  // Embroidered logo anisotropic satin thread pass',
    '  vec4 logoTex = vec4(0.0);',
    '  if (inLogoBounds > 0.5) {',
    '    logoTex = texture2D(uLogoAlbedo, lUv);',
    '    vec3 lNorm = normalize(texture2D(uLogoNormal, lUv).rgb * 2.0 - 1.0);',
    '    float lRough = texture2D(uLogoRoughness, lUv).r;',
    '    vec3 lTanTex = texture2D(uLogoTangent, lUv).rgb;',
    '    vec2 tan2d = normalize((lTanTex.rg - 0.5) * 2.0 + vec2(0.0001));',
    '    float coherence = lTanTex.b;',
    '',
    '    if (uEmbroideryEnabled > 0.5 && logoTex.a > 0.01) {',
    '      float diffNow = max(0.22, dot(lNorm, L));',
    '      float diffBase = max(0.22, dot(lNorm, LNeutral));',
    '      float diffuseFactor = mix(1.0, diffNow / diffBase, 0.52);',
    '      vec3 litThread = logoTex.rgb * clamp(diffuseFactor, 0.78, 1.24);',
    '',
    '      // 3D thread tangent vector aligned in top-down screen space with H & L',
    '      vec3 tangent3 = normalize(vec3(tan2d.x, tan2d.y, lNorm.z * 0.16));',
    '      float shininess = mix(18.0, 56.0, clamp(1.0 - lRough, 0.0, 1.0));',
    '      float spec = kajiyaSpecular(tangent3, H, shininess) * (0.35 + 0.65 * coherence);',
    '      float ndv = max(0.0, lNorm.z);',
    '      float fresnel = pow(1.0 - ndv, 3.0) * 0.18;',
    '      // Warm silk/linen sheen tinted by thread tone so feathers & letters shimmer cleanly',
    '      vec3 sheenTint = mix(logoTex.rgb * 1.45, vec3(1.0, 0.96, 0.89), 0.58);',
    '      vec3 anisoAdd = sheenTint * (spec * 0.36 * uAnisoStrength + fresnel * uAnisoStrength * 0.25);',
    '      vec3 shadedLogo = clamp(litThread + anisoAdd, vec3(0.0), vec3(1.0));',
    '      finalCol = mix(finalCol, shadedLogo, logoTex.a);',
    '    }',
    '',
    '    visNormal = mix(visNormal, lNorm, logoTex.a);',
    '    visRough = mix(visRough, lRough, logoTex.a);',
    '    visDir = mix(visDir, vec3(tan2d * 0.5 + 0.5, coherence), logoTex.a);',
    '  }',
    '',
    '  // Visualization / Debug inspection modes',
    '  if (uViewMode > 0.5 && uViewMode < 1.5) {',
    '    // Mode 1: Nap Field (FBO) — right=warm sand glow, left=terracotta-clay velvet',
    '    vec3 rightCol = vec3(0.95, 0.86, 0.72);',
    '    vec3 leftCol = vec3(0.56, 0.27, 0.22);',
    '    vec3 dirTint = mix(leftCol, rightCol, clamp(combNap.x * 0.5 + 0.5, 0.0, 1.0));',
    '    vec3 baseMuted = finalCol * 0.76;',
    '    finalCol = mix(baseMuted, dirTint, clamp(strength * 0.78, 0.0, 0.85));',
    '  } else if (uViewMode >= 1.5 && uViewMode < 2.5) {',
    '    // Mode 2: Normal Map',
    '    finalCol = visNormal * 0.5 + 0.5;',
    '  } else if (uViewMode >= 2.5 && uViewMode < 3.5) {',
    '    // Mode 3: Roughness Map',
    '    finalCol = vec3(visRough);',
    '  } else if (uViewMode >= 3.5) {',
    '    // Mode 4: Direction / Stitch Tangent Map',
    '    finalCol = visDir;',
    '  }',
    '',
    '  gl_FragColor = vec4(finalCol, 1.0);',
    '}'
  ].join('\n');

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function compileShader(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      var info = gl.getShaderInfoLog(sh) || 'Shader compile failed';
      gl.deleteShader(sh);
      throw new Error(info);
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    var vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      var info = gl.getProgramInfoLog(prog) || 'Program link failed';
      gl.deleteProgram(prog);
      throw new Error(info);
    }
    return prog;
  }

  function loadTexture(gl, url, opts, cb) {
    var tex = gl.createTexture();
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, opts.flipY ? 1 : 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, opts.wrapS || gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      cb(null, tex, img);
    };
    img.onerror = function () {
      cb(new Error('Failed to load texture: ' + url));
    };
    img.src = url;
  }

  function createSimFbo(gl, width, height, preferHalfFloat) {
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    var fbo = gl.createFramebuffer();
    var fmtLabel = 'RGBA8';
    var isFloat = false;

    if (preferHalfFloat) {
      try {
        if (preferHalfFloat.isWebgl2) {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);
        } else {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, preferHalfFloat.halfFloatEnum, null);
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) {
          isFloat = true;
          fmtLabel = 'RGBA16F';
        }
      } catch (e) {
        isFloat = false;
      }
    }

    if (!isFloat) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      var clearData = new Uint8Array(width * height * 4);
      for (var i = 0; i < clearData.length; i += 4) {
        clearData[i] = 128;
        clearData[i + 1] = 128;
        clearData[i + 2] = 0;
        clearData[i + 3] = 0;
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, clearData);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      fmtLabel = 'RGBA8';
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { fbo: fbo, tex: tex, isFloat: isFloat, format: fmtLabel, w: width, h: height };
  }

  function createEngine(options) {
    var headerEl = options.headerEl;
    var canvas = options.canvasEl;
    var logoImgEl = options.logoImgEl;
    var mapsBase = (options.mapsBase || './maps/').replace(/\/?$/, '/');
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var cfg = Object.assign({
      enabled: !reducedMotion,
      suedeEnabled: true,
      embroideryEnabled: true,
      radiusPx: 48,
      brightnessShift: 0.065, // 6.5%
      holdSec: 4.0,
      recoverSec: 8.0,
      lightAngleDeg: 8.0,
      anisoStrength: 0.58,
      shadowStrength: 0.45,
      viewMode: 0
    }, options.config || {});

    var state = {
      ready: false,
      fallback: false,
      webglVersion: 'none',
      fboFormat: 'none',
      rendererName: 'Canvas Fallback',
      sleeping: true,
      hasTrace: false,
      fps: 0,
      canvasCssW: 1440,
      canvasCssH: 128,
      dpr: 1,
      logoRect: { x: 656, y: 17, w: 94, h: 94 },
      lightTargetX: 0,
      lightTargetY: 0,
      lightCurrX: 0,
      lightCurrY: 0,
      pointerActive: false,
      prevMouseX: 0,
      prevMouseY: 0,
      currMouseX: 0,
      currMouseY: 0,
      strokeDirX: 1,
      strokeDirY: 0,
      strokePower: 0,
      pendingStroke: false,
      lastStrokeAt: 0,
      simAcc: 0,
      rafId: 0,
      lastFrameTs: 0,
      fpsFrames: 0,
      fpsAccum: 0,
      demoAnimating: false,
      onStateChange: options.onStateChange || function () {}
    };

    var gl = null;
    var isWebgl2 = false;
    try {
      var ctxOpts = { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'low-power' };
      gl = canvas.getContext('webgl2', ctxOpts);
      if (gl) {
        isWebgl2 = true;
      } else {
        gl = canvas.getContext('webgl', ctxOpts) || canvas.getContext('experimental-webgl', ctxOpts);
      }
    } catch (e) {
      gl = null;
    }

    if (!gl) {
      state.fallback = true;
      headerEl.classList.add('is-effect-off', 'is-webgl-fallback');
      state.onStateChange(getStats());
      return buildPublicApi();
    }

    state.webglVersion = isWebgl2 ? 'WebGL 2.0' : 'WebGL 1.0';
    var dbgExt = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbgExt) {
      state.rendererName = gl.getParameter(dbgExt.UNMASKED_RENDERER_WEBGL) || state.webglVersion;
    } else {
      state.rendererName = state.webglVersion;
    }

    // Check float FBO capability safely
    var preferFloat = null;
    if (isWebgl2) {
      var cbf = gl.getExtension('EXT_color_buffer_float');
      var hfl = gl.getExtension('OES_texture_half_float_linear');
      if (cbf && hfl) preferFloat = { isWebgl2: true };
    } else {
      var ohf = gl.getExtension('OES_texture_half_float');
      var chf = gl.getExtension('EXT_color_buffer_half_float');
      var ohfl = gl.getExtension('OES_texture_half_float_linear');
      if (ohf && chf && ohfl) preferFloat = { isWebgl2: false, halfFloatEnum: ohf.HALF_FLOAT_OES };
    }

    var simProg, renderProg, quadBuf;
    try {
      simProg = createProgram(gl, VS_QUAD, FS_SIM);
      renderProg = createProgram(gl, VS_QUAD, FS_RENDER);
    } catch (err) {
      state.fallback = true;
      state.rendererName = 'GLSL Fallback: ' + err.message;
      headerEl.classList.add('is-effect-off', 'is-webgl-fallback');
      state.onStateChange(getStats());
      return buildPublicApi();
    }

    quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    // Simulation FBO at crisp tactile resolution (720x128)
    var SIM_W = 720;
    var SIM_H = 128;
    var fboA = createSimFbo(gl, SIM_W, SIM_H, preferFloat);
    var fboB = createSimFbo(gl, SIM_W, SIM_H, fboA.isFloat ? preferFloat : null);
    var readIdx = 0;
    state.fboFormat = fboA.format;
    var ZERO_VAL = fboA.isFloat ? 0.5 : 128.0 / 255.0;
    var MIN_STEP = fboA.isFloat ? 0.0005 : 1.25 / 255.0;

    function clearSimFbos() {
      var zeroNorm = ZERO_VAL;
      [fboA, fboB].forEach(function (target) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
        gl.viewport(0, 0, target.w, target.h);
        gl.clearColor(zeroNorm, zeroNorm, 0.0, 0.0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      state.hasTrace = false;
      state.pendingStroke = false;
    }
    clearSimFbos();

    // Pre-cache uniform locations
    var simU = {
      aPos: gl.getAttribLocation(simProg, 'aPos'),
      uPrevState: gl.getUniformLocation(simProg, 'uPrevState'),
      uResolution: gl.getUniformLocation(simProg, 'uResolution'),
      uPrevMousePx: gl.getUniformLocation(simProg, 'uPrevMousePx'),
      uCurrMousePx: gl.getUniformLocation(simProg, 'uCurrMousePx'),
      uStrokeDir: gl.getUniformLocation(simProg, 'uStrokeDir'),
      uHasStroke: gl.getUniformLocation(simProg, 'uHasStroke'),
      uStrokePower: gl.getUniformLocation(simProg, 'uStrokePower'),
      uRadiusPx: gl.getUniformLocation(simProg, 'uRadiusPx'),
      uDt: gl.getUniformLocation(simProg, 'uDt'),
      uHoldSec: gl.getUniformLocation(simProg, 'uHoldSec'),
      uRecoverSec: gl.getUniformLocation(simProg, 'uRecoverSec'),
      uZero: gl.getUniformLocation(simProg, 'uZero'),
      uMinStep: gl.getUniformLocation(simProg, 'uMinStep')
    };

    var renU = {
      aPos: gl.getAttribLocation(renderProg, 'aPos'),
      uStateMap: gl.getUniformLocation(renderProg, 'uStateMap'),
      uSuedeAlbedo: gl.getUniformLocation(renderProg, 'uSuedeAlbedo'),
      uSuedeNormal: gl.getUniformLocation(renderProg, 'uSuedeNormal'),
      uSuedeRoughness: gl.getUniformLocation(renderProg, 'uSuedeRoughness'),
      uSuedeDirection: gl.getUniformLocation(renderProg, 'uSuedeDirection'),
      uLogoAlbedo: gl.getUniformLocation(renderProg, 'uLogoAlbedo'),
      uLogoNormal: gl.getUniformLocation(renderProg, 'uLogoNormal'),
      uLogoRoughness: gl.getUniformLocation(renderProg, 'uLogoRoughness'),
      uLogoTangent: gl.getUniformLocation(renderProg, 'uLogoTangent'),
      uCanvasCss: gl.getUniformLocation(renderProg, 'uCanvasCss'),
      uDpr: gl.getUniformLocation(renderProg, 'uDpr'),
      uLogoRect: gl.getUniformLocation(renderProg, 'uLogoRect'),
      uSuedeTexSize: gl.getUniformLocation(renderProg, 'uSuedeTexSize'),
      uLightOffset: gl.getUniformLocation(renderProg, 'uLightOffset'),
      uLightAngleDeg: gl.getUniformLocation(renderProg, 'uLightAngleDeg'),
      uBrightnessShift: gl.getUniformLocation(renderProg, 'uBrightnessShift'),
      uAnisoStrength: gl.getUniformLocation(renderProg, 'uAnisoStrength'),
      uShadowStrength: gl.getUniformLocation(renderProg, 'uShadowStrength'),
      uSuedeEnabled: gl.getUniformLocation(renderProg, 'uSuedeEnabled'),
      uEmbroideryEnabled: gl.getUniformLocation(renderProg, 'uEmbroideryEnabled'),
      uViewMode: gl.getUniformLocation(renderProg, 'uViewMode'),
      uZero: gl.getUniformLocation(renderProg, 'uZero')
    };

    var textures = {};
    var suedeImgSize = [1440, 256];
    var manifest = [
      { key: 'suedeAlbedo', file: 'suede-albedo.jpg', wrapS: gl.REPEAT, flipY: false },
      { key: 'suedeNormal', file: 'suede-normal.png', wrapS: gl.REPEAT, flipY: false },
      { key: 'suedeRoughness', file: 'suede-roughness.png', wrapS: gl.REPEAT, flipY: false },
      { key: 'suedeDirection', file: 'suede-direction.png', wrapS: gl.REPEAT, flipY: false },
      { key: 'logoAlbedo', file: 'logo-albedo.png', wrapS: gl.CLAMP_TO_EDGE, flipY: false },
      { key: 'logoNormal', file: 'logo-normal.png', wrapS: gl.CLAMP_TO_EDGE, flipY: false },
      { key: 'logoRoughness', file: 'logo-roughness.png', wrapS: gl.CLAMP_TO_EDGE, flipY: false },
      { key: 'logoTangent', file: 'logo-tangent.png', wrapS: gl.CLAMP_TO_EDGE, flipY: false }
    ];

    var loadedCount = 0;
    manifest.forEach(function (item) {
      loadTexture(gl, mapsBase + item.file, item, function (err, tex, img) {
        if (err) {
          state.fallback = true;
          state.rendererName = err.message;
          headerEl.classList.add('is-effect-off');
          state.onStateChange(getStats());
          return;
        }
        textures[item.key] = tex;
        if (item.key === 'suedeAlbedo' && img) {
          suedeImgSize = [img.naturalWidth || 1440, img.naturalHeight || 256];
        }
        loadedCount += 1;
        if (loadedCount === manifest.length) {
          state.ready = true;
          measureMetrics();
          applyHeaderClasses();
          renderFrame();
          wakeLoop();
          state.onStateChange(getStats());
        }
      });
    });

    function measureMetrics() {
      var hRect = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(hRect.width));
      var h = Math.max(1, Math.round(hRect.height));
      state.canvasCssW = w;
      state.canvasCssH = h;
      state.dpr = dpr;
      var targetW = Math.round(w * dpr);
      var targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      if (logoImgEl) {
        var lRect = logoImgEl.getBoundingClientRect();
        state.logoRect = {
          x: lRect.left - hRect.left,
          y: lRect.top - hRect.top,
          w: Math.max(1, lRect.width),
          h: Math.max(1, lRect.height)
        };
      }
    }

    function applyHeaderClasses() {
      headerEl.classList.toggle('is-effect-off', !cfg.enabled || state.fallback);
      headerEl.classList.toggle('is-embroidery-off', !cfg.enabled || !cfg.embroideryEnabled || state.fallback);
    }

    var SIM_DT = 0.05; // Fixed 20Hz simulation accumulator

    function stepSimulation(dt, injectStroke) {
      var src = readIdx === 0 ? fboA : fboB;
      var dst = readIdx === 0 ? fboB : fboA;

      gl.useProgram(simProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(simU.aPos);
      gl.vertexAttribPointer(simU.aPos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, src.tex);
      gl.uniform1i(simU.uPrevState, 0);
      gl.uniform2f(simU.uResolution, state.canvasCssW, state.canvasCssH);
      gl.uniform2f(simU.uPrevMousePx, state.prevMouseX, state.prevMouseY);
      gl.uniform2f(simU.uCurrMousePx, state.currMouseX, state.currMouseY);
      gl.uniform2f(simU.uStrokeDir, state.strokeDirX, state.strokeDirY);
      gl.uniform1f(simU.uHasStroke, injectStroke ? 1.0 : 0.0);
      gl.uniform1f(simU.uStrokePower, state.strokePower);
      gl.uniform1f(simU.uRadiusPx, cfg.radiusPx);
      gl.uniform1f(simU.uDt, dt);
      gl.uniform1f(simU.uHoldSec, cfg.holdSec);
      gl.uniform1f(simU.uRecoverSec, cfg.recoverSec);
      gl.uniform1f(simU.uZero, ZERO_VAL);
      gl.uniform1f(simU.uMinStep, MIN_STEP);

      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
      gl.viewport(0, 0, dst.w, dst.h);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);

      readIdx = 1 - readIdx;
    }

    function renderFrame() {
      if (!state.ready || !cfg.enabled) return;
      var activeFbo = readIdx === 0 ? fboA : fboB;

      gl.useProgram(renderProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(renU.aPos);
      gl.vertexAttribPointer(renU.aPos, 2, gl.FLOAT, false, 0, 0);

      var texOrder = [
        [renU.uStateMap, activeFbo.tex],
        [renU.uSuedeAlbedo, textures.suedeAlbedo],
        [renU.uSuedeNormal, textures.suedeNormal],
        [renU.uSuedeRoughness, textures.suedeRoughness],
        [renU.uSuedeDirection, textures.suedeDirection],
        [renU.uLogoAlbedo, textures.logoAlbedo],
        [renU.uLogoNormal, textures.logoNormal],
        [renU.uLogoRoughness, textures.logoRoughness],
        [renU.uLogoTangent, textures.logoTangent]
      ];
      for (var i = 0; i < texOrder.length; i++) {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, texOrder[i][1]);
        gl.uniform1i(texOrder[i][0], i);
      }

      gl.uniform2f(renU.uCanvasCss, state.canvasCssW, state.canvasCssH);
      gl.uniform1f(renU.uDpr, state.dpr);
      gl.uniform4f(renU.uLogoRect, state.logoRect.x, state.logoRect.y, state.logoRect.w, state.logoRect.h);
      gl.uniform2f(renU.uSuedeTexSize, suedeImgSize[0], suedeImgSize[1]);
      gl.uniform2f(renU.uLightOffset, state.lightCurrX, state.lightCurrY);
      gl.uniform1f(renU.uLightAngleDeg, cfg.lightAngleDeg);
      gl.uniform1f(renU.uBrightnessShift, cfg.brightnessShift);
      gl.uniform1f(renU.uAnisoStrength, cfg.anisoStrength);
      gl.uniform1f(renU.uShadowStrength, cfg.shadowStrength);
      gl.uniform1f(renU.uSuedeEnabled, cfg.suedeEnabled ? 1.0 : 0.0);
      gl.uniform1f(renU.uEmbroideryEnabled, cfg.embroideryEnabled ? 1.0 : 0.0);
      gl.uniform1f(renU.uViewMode, cfg.viewMode);
      gl.uniform1f(renU.uZero, ZERO_VAL);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function tick(now) {
      state.rafId = 0;
      if (!cfg.enabled || !state.ready) {
        state.sleeping = true;
        state.fps = 0;
        state.onStateChange(getStats());
        return;
      }

      var dt = state.lastFrameTs ? Math.min(0.08, Math.max(0.001, (now - state.lastFrameTs) / 1000)) : 0.016;
      state.lastFrameTs = now;

      // FPS counter (1s window)
      state.fpsFrames += 1;
      state.fpsAccum += dt;
      if (state.fpsAccum >= 0.75) {
        state.fps = Math.round(state.fpsFrames / state.fpsAccum);
        state.fpsFrames = 0;
        state.fpsAccum = 0;
        state.onStateChange(getStats());
      }

      // Smoothly damp light direction toward pointer offset
      var lerpL = 1.0 - Math.exp(-dt * 9.5);
      state.lightCurrX += (state.lightTargetX - state.lightCurrX) * lerpL;
      state.lightCurrY += (state.lightTargetY - state.lightCurrY) * lerpL;

      if (state.pendingStroke) {
        stepSimulation(0.0, true);
        state.pendingStroke = false;
        state.prevMouseX = state.currMouseX;
        state.prevMouseY = state.currMouseY;
        state.hasTrace = true;
        state.lastStrokeAt = now;
      }

      if (state.hasTrace) {
        state.simAcc += dt;
        var steps = 0;
        while (state.simAcc >= SIM_DT && steps < 4) {
          stepSimulation(SIM_DT, false);
          state.simAcc -= SIM_DT;
          steps += 1;
        }
      }

      renderFrame();

      var lightSettled = Math.abs(state.lightCurrX - state.lightTargetX) < 0.002 &&
        Math.abs(state.lightCurrY - state.lightTargetY) < 0.002;
      var settleMs = (cfg.holdSec + cfg.recoverSec + 1.0) * 1000;
      var traceExpired = !state.hasTrace || (now - state.lastStrokeAt > settleMs);

      if (traceExpired && state.hasTrace) {
        clearSimFbos();
      }

      if (lightSettled && traceExpired && !state.demoAnimating && !state.pointerActive) {
        state.sleeping = true;
        state.fps = 0;
        state.lastFrameTs = 0;
        state.onStateChange(getStats());
        return;
      }

      state.sleeping = false;
      state.rafId = window.requestAnimationFrame(tick);
    }

    function wakeLoop() {
      if (!cfg.enabled || !state.ready) return;
      state.sleeping = false;
      if (!state.rafId) {
        state.lastFrameTs = 0;
        state.rafId = window.requestAnimationFrame(tick);
      }
    }

    function handlePointer(clientX, clientY, isStart) {
      if (!cfg.enabled || !state.ready) return;
      var rect = canvas.getBoundingClientRect();
      var x = clientX - rect.left;
      var y = clientY - rect.top;
      if (x < 0 || x > rect.width || y < 0 || y > rect.height) return;

      // Update dynamic light target (-1..1 across header width/height)
      state.lightTargetX = clamp((x / Math.max(1, rect.width)) * 2.0 - 1.0, -1.0, 1.0);
      state.lightTargetY = clamp((y / Math.max(1, rect.height)) * 2.0 - 1.0, -1.0, 1.0);

      if (isStart || !state.pointerActive) {
        state.prevMouseX = x;
        state.prevMouseY = y;
        state.currMouseX = x;
        state.currMouseY = y;
        state.pointerActive = true;
        wakeLoop();
        return;
      }

      var dx = x - state.currMouseX;
      var dy = y - state.currMouseY;
      var dist = Math.hypot(dx, dy);
      if (dist > 0.6) {
        state.strokeDirX = dx / dist;
        state.strokeDirY = dy / dist;
        state.strokePower = clamp(0.45 + dist / 24.0, 0.45, 1.0);
        state.prevMouseX = state.currMouseX;
        state.prevMouseY = state.currMouseY;
        state.currMouseX = x;
        state.currMouseY = y;
        state.pendingStroke = true;
      }
      wakeLoop();
    }

    headerEl.addEventListener('pointerenter', function (e) {
      handlePointer(e.clientX, e.clientY, true);
    });
    headerEl.addEventListener('pointermove', function (e) {
      handlePointer(e.clientX, e.clientY, false);
    });
    headerEl.addEventListener('pointerdown', function (e) {
      handlePointer(e.clientX, e.clientY, true);
    });
    headerEl.addEventListener('pointerleave', function () {
      state.pointerActive = false;
      state.lightTargetX = 0;
      state.lightTargetY = 0;
      wakeLoop();
    });
    headerEl.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches[0]) {
        handlePointer(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    }, { passive: true });
    headerEl.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches[0]) {
        handlePointer(e.touches[0].clientX, e.touches[0].clientY, false);
      }
    }, { passive: true });
    headerEl.addEventListener('touchend', function () {
      state.pointerActive = false;
      state.lightTargetX = 0;
      state.lightTargetY = 0;
      wakeLoop();
    }, { passive: true });

    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () {
        if (!state.ready) return;
        measureMetrics();
        renderFrame();
        wakeLoop();
      });
      ro.observe(headerEl);
      if (logoImgEl) ro.observe(logoImgEl);
    } else {
      window.addEventListener('resize', function () {
        measureMetrics();
        renderFrame();
      });
    }

    function simulateDemoStroke(instantMode) {
      if (!state.ready || state.fallback) return;
      if (!cfg.enabled) setEnabled(true);
      clearSimFbos();
      measureMetrics();

      var w = state.canvasCssW;
      var h = state.canvasCssH;
      // Two opposing tactile strokes cleanly framing the center embroidered logo:
      // Left side brushed rightwards (+X -> smooth), Right side brushed leftwards (-X -> lifted)
      var strokes = [
        { x0: w * 0.14, y0: h * 0.50, x1: w * 0.38, y1: h * 0.44, dirX: 0.98, dirY: -0.20 },
        { x0: w * 0.86, y0: h * 0.52, x1: w * 0.62, y1: h * 0.48, dirX: -0.99, dirY: -0.14 }
      ];

      if (instantMode) {
        strokes.forEach(function (st) {
          var steps = 10;
          for (var i = 0; i < steps; i++) {
            var t0 = i / steps;
            var t1 = (i + 1) / steps;
            state.prevMouseX = st.x0 + (st.x1 - st.x0) * t0;
            state.prevMouseY = st.y0 + (st.y1 - st.y0) * t0;
            state.currMouseX = st.x0 + (st.x1 - st.x0) * t1;
            state.currMouseY = st.y0 + (st.y1 - st.y0) * t1;
            state.strokeDirX = st.dirX;
            state.strokeDirY = st.dirY;
            state.strokePower = 0.92;
            stepSimulation(0.0, true);
          }
        });
        state.lightTargetX = 0.78;
        state.lightTargetY = -0.35;
        state.lightCurrX = 0.78;
        state.lightCurrY = -0.35;
        state.hasTrace = true;
        state.lastStrokeAt = performance.now();
        renderFrame();
        wakeLoop();
        return;
      }

      // Animated smooth glide across navbar for live client demo (~900ms)
      state.demoAnimating = true;
      var sIdx = 0;
      var prog = 0;
      var lastT = performance.now();

      function animStep(now) {
        if (!cfg.enabled || !state.demoAnimating) {
          state.demoAnimating = false;
          return;
        }
        var d = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        var st = strokes[sIdx];
        var nextProg = Math.min(1.0, prog + d * 3.1);
        state.prevMouseX = st.x0 + (st.x1 - st.x0) * prog;
        state.prevMouseY = st.y0 + (st.y1 - st.y0) * prog;
        state.currMouseX = st.x0 + (st.x1 - st.x0) * nextProg;
        state.currMouseY = st.y0 + (st.y1 - st.y0) * nextProg;
        state.strokeDirX = st.dirX;
        state.strokeDirY = st.dirY;
        state.strokePower = 0.94;
        state.pendingStroke = true;
        state.lightTargetX = clamp((state.currMouseX / Math.max(1, w)) * 2.0 - 1.0, -1.0, 1.0);
        state.lightTargetY = -0.35;
        wakeLoop();

        prog = nextProg;
        if (prog >= 1.0) {
          sIdx += 1;
          prog = 0;
        }
        if (sIdx < strokes.length) {
          window.requestAnimationFrame(animStep);
        } else {
          state.demoAnimating = false;
        }
      }
      window.requestAnimationFrame(animStep);
    }

    function setEnabled(on) {
      cfg.enabled = Boolean(on);
      applyHeaderClasses();
      if (cfg.enabled && !state.fallback) {
        measureMetrics();
        renderFrame();
        wakeLoop();
      } else {
        state.sleeping = true;
        state.fps = 0;
      }
      state.onStateChange(getStats());
    }

    function setConfig(partial) {
      Object.keys(partial || {}).forEach(function (k) {
        if (k === 'enabled') {
          cfg.enabled = Boolean(partial[k]);
        } else if (k === 'suedeEnabled' || k === 'embroideryEnabled') {
          cfg[k] = Boolean(partial[k]);
        } else if (Object.prototype.hasOwnProperty.call(cfg, k)) {
          cfg[k] = Number(partial[k]);
        }
      });
      applyHeaderClasses();
      if (cfg.enabled && state.ready && !state.fallback) {
        renderFrame();
        wakeLoop();
      }
      state.onStateChange(getStats());
    }

    function resetNap() {
      state.demoAnimating = false;
      state.lightTargetX = 0;
      state.lightTargetY = 0;
      if (!state.fallback && gl) {
        clearSimFbos();
        if (cfg.enabled && state.ready) renderFrame();
      }
      wakeLoop();
      state.onStateChange(getStats());
    }

    function getStats() {
      return {
        ready: state.ready,
        fallback: state.fallback,
        enabled: cfg.enabled,
        suedeEnabled: cfg.suedeEnabled,
        embroideryEnabled: cfg.embroideryEnabled,
        webglVersion: state.webglVersion,
        fboFormat: state.fboFormat,
        rendererName: state.rendererName,
        sleeping: state.sleeping,
        hasTrace: state.hasTrace,
        fps: state.fps,
        config: Object.assign({}, cfg)
      };
    }

    function buildPublicApi() {
      return {
        setEnabled: setEnabled,
        setConfig: setConfig,
        resetNap: resetNap,
        simulateDemoStroke: simulateDemoStroke,
        refreshMetrics: function () { measureMetrics(); if (cfg.enabled && state.ready) renderFrame(); },
        getStats: getStats
      };
    }

    return buildPublicApi();
  }

  global.TulumSuedeNavbar = { create: createEngine };
})(window);
