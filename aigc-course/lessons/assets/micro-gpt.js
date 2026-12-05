/* MicroGPT.js — 零依赖纯 JavaScript 真实因果 Transformer (GPT) 教学训练引擎
   包含：Token 嵌入 + 位置编码 + RMSNorm + 多头因果自注意力(Q/K/V/O) + 残差 + FFN(ReLU) + 精确反向传播 + AdamW + 实时 2D 词向量 PCA 投影 + 真实注意力热力图透视。 */
(function (root) {
  'use strict';

  function randn() {
    var u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  function makeParam(size, scale, isOnes) {
    var w = new Float32Array(size);
    if (isOnes) {
      for (var i = 0; i < size; i++) w[i] = 1.0;
    } else {
      for (var j = 0; j < size; j++) w[j] = randn() * scale;
    }
    return {
      w: w,
      g: new Float32Array(size),
      m: new Float32Array(size),
      v: new Float32Array(size)
    };
  }

  /* 通用矩阵乘: Y[S, Out] = X[S, In] @ W[In, Out] (+ optional bias b[Out]) */
  function matmulFwd(X, W, b, S, In, Out) {
    var Y = new Float32Array(S * Out);
    for (var s = 0; s < S; s++) {
      var xOff = s * In, yOff = s * Out;
      if (b) {
        for (var o = 0; o < Out; o++) Y[yOff + o] = b[o];
      }
      for (var i = 0; i < In; i++) {
        var xv = X[xOff + i];
        if (xv === 0) continue;
        var wOff = i * Out;
        for (var o2 = 0; o2 < Out; o2++) {
          Y[yOff + o2] += xv * W[wOff + o2];
        }
      }
    }
    return Y;
  }

  function matmulBwd(dY, X, W, dX, dW, db, S, In, Out) {
    for (var s = 0; s < S; s++) {
      var xOff = s * In, yOff = s * Out;
      if (db) {
        for (var o = 0; o < Out; o++) db[o] += dY[yOff + o];
      }
      for (var i = 0; i < In; i++) {
        var xv = X[xOff + i], wOff = i * Out, acc = 0;
        for (var o2 = 0; o2 < Out; o2++) {
          var dy = dY[yOff + o2];
          dW[wOff + o2] += xv * dy;
          acc += dy * W[wOff + o2];
        }
        dX[xOff + i] += acc;
      }
    }
  }

  /* RMSNorm: y = (x / rms) * g */
  function rmsNormFwd(X, g, S, D) {
    var Y = new Float32Array(S * D);
    var invRms = new Float32Array(S);
    var eps = 1e-5;
    for (var s = 0; s < S; s++) {
      var off = s * D, ss = 0;
      for (var d = 0; d < D; d++) { var v = X[off + d]; ss += v * v; }
      var ir = 1.0 / Math.sqrt(ss / D + eps);
      invRms[s] = ir;
      for (var d2 = 0; d2 < D; d2++) Y[off + d2] = X[off + d2] * ir * g[d2];
    }
    return { Y: Y, invRms: invRms };
  }

  function rmsNormBwd(dY, X, g, invRms, dX, dg, S, D) {
    for (var s = 0; s < S; s++) {
      var off = s * D, ir = invRms[s], dot = 0;
      for (var d = 0; d < D; d++) {
        var xh = X[off + d] * ir;
        dg[d] += dY[off + d] * xh;
        dot += (dY[off + d] * g[d]) * xh;
      }
      var c = dot / D;
      for (var d2 = 0; d2 < D; d2++) {
        var xh2 = X[off + d2] * ir;
        dX[off + d2] += ir * (dY[off + d2] * g[d2] - xh2 * c);
      }
    }
  }

  /* MicroGPT 类 */
  function MicroGPT(cfg) {
    this.vocab = cfg.vocab; // 数组，约定 vocab[0] = '<BOS>', vocab[1] = '<EOS>'
    this.t2i = {};
    for (var i = 0; i < this.vocab.length; i++) this.t2i[this.vocab[i]] = i;
    this.V = this.vocab.length;
    this.T = cfg.blockSize || 16;
    this.D = cfg.dModel || 24;
    this.H = cfg.nHeads || 2;
    this.hd = Math.floor(this.D / this.H);
    this.F = cfg.dFF || (this.D * 2);
    this.L = cfg.nLayers || 1;
    this.step = 0;

    var D = this.D, F = this.F, V = this.V, T = this.T;
    this.params = [];
    var self = this;
    function reg(p) { self.params.push(p); return p; }

    this.wte = reg(makeParam(V * D, 0.12));
    this.wpe = reg(makeParam(T * D, 0.08));
    this.layers = [];
    var sc = 1.0 / Math.sqrt(D);
    var scF = 1.0 / Math.sqrt(F);
    for (var l = 0; l < this.L; l++) {
      this.layers.push({
        g1: reg(makeParam(D, 0, true)),
        Wq: reg(makeParam(D * D, sc * 0.7)),
        Wk: reg(makeParam(D * D, sc * 0.7)),
        Wv: reg(makeParam(D * D, sc * 0.7)),
        Wo: reg(makeParam(D * D, sc * 0.5)),
        g2: reg(makeParam(D, 0, true)),
        W1: reg(makeParam(D * F, sc * 0.8)),
        b1: reg(makeParam(F, 0)),
        W2: reg(makeParam(F * D, scF * 0.5)),
        b2: reg(makeParam(D, 0))
      });
    }
    this.gf = reg(makeParam(D, 0, true));
    this.Wlm = reg(makeParam(D * V, sc * 0.6));
    this.blm = reg(makeParam(V, 0));

    var total = 0;
    for (var k = 0; k < this.params.length; k++) total += this.params[k].w.length;
    this.paramCount = total;

    // 固定采样 32 颗真实旋钮位置（横跨注意力 Q/K 与 FFN）用于前端可视化
    this.knobSpecs = [];
    var L0 = this.layers[0];
    var srcs = [L0.Wq, L0.Wk, L0.Wv, L0.W1];
    for (var n = 0; n < 32; n++) {
      var pObj = srcs[n % srcs.length];
      var idx = Math.floor((n * 37 + 11) % pObj.w.length);
      this.knobSpecs.push({ p: pObj, i: idx });
    }
  }

  MicroGPT.prototype.zeroGrad = function () {
    for (var i = 0; i < this.params.length; i++) this.params[i].g.fill(0);
  };

  /* 前向传播（支持推理不传 targets，或训练传入 targets 返回 loss 与反向缓存） */
  MicroGPT.prototype.forward = function (xs, ys) {
    var S = Math.min(xs.length, this.T);
    var D = this.D, H = this.H, hd = this.hd, F = this.F, V = this.V;
    var scale = 1.0 / Math.sqrt(hd);

    // 1. Embedding + Pos
    var h = new Float32Array(S * D);
    for (var s = 0; s < S; s++) {
      var tid = xs[s];
      var teOff = tid * D, peOff = s * D;
      for (var d = 0; d < D; d++) h[peOff + d] = this.wte.w[teOff + d] + this.wpe.w[peOff + d];
    }

    var layerCaches = [];
    var attnAll = [];

    // 2. Transformer Blocks
    for (var l = 0; l < this.L; l++) {
      var ly = this.layers[l];
      var hIn = h;
      var rn1 = rmsNormFwd(hIn, ly.g1.w, S, D);
      var Q = matmulFwd(rn1.Y, ly.Wq.w, null, S, D, D);
      var K = matmulFwd(rn1.Y, ly.Wk.w, null, S, D, D);
      var Val = matmulFwd(rn1.Y, ly.Wv.w, null, S, D, D);

      var ctx = new Float32Array(S * D);
      var probs = new Float32Array(H * S * S);
      var headMats = [];

      for (var hi = 0; hi < H; hi++) {
        var hOff = hi * hd;
        var pBase = hi * S * S;
        var mat = [];
        for (var t = 0; t < S; t++) {
          var maxv = -1e9;
          var scRow = new Float32Array(t + 1);
          var qBase = t * D + hOff;
          for (var j = 0; j <= t; j++) {
            var kBase = j * D + hOff, dot = 0;
            for (var c = 0; c < hd; c++) dot += Q[qBase + c] * K[kBase + c];
            var sv = dot * scale;
            scRow[j] = sv;
            if (sv > maxv) maxv = sv;
          }
          var sum = 0;
          var pRow = pBase + t * S;
          var rowArr = new Array(S);
          for (var j2 = 0; j2 <= t; j2++) {
            var ex = Math.exp(scRow[j2] - maxv);
            probs[pRow + j2] = ex;
            sum += ex;
          }
          for (var j3 = 0; j3 <= t; j3++) {
            probs[pRow + j3] /= sum;
            rowArr[j3] = probs[pRow + j3];
          }
          for (var j4 = t + 1; j4 < S; j4++) rowArr[j4] = 0;
          mat.push(rowArr);

          var cBase = t * D + hOff;
          for (var j5 = 0; j5 <= t; j5++) {
            var pw = probs[pRow + j5];
            var vBase = j5 * D + hOff;
            for (var c2 = 0; c2 < hd; c2++) ctx[cBase + c2] += pw * Val[vBase + c2];
          }
        }
        headMats.push(mat);
      }
      attnAll.push(headMats);

      var attnOut = matmulFwd(ctx, ly.Wo.w, null, S, D, D);
      var h1 = new Float32Array(S * D);
      for (var i1 = 0; i1 < S * D; i1++) h1[i1] = hIn[i1] + attnOut[i1];

      var rn2 = rmsNormFwd(h1, ly.g2.w, S, D);
      var ffPre = matmulFwd(rn2.Y, ly.W1.w, ly.b1.w, S, D, F);
      var ffAct = new Float32Array(S * F);
      for (var i2 = 0; i2 < S * F; i2++) ffAct[i2] = ffPre[i2] > 0 ? ffPre[i2] : 0;
      var ffOut = matmulFwd(ffAct, ly.W2.w, ly.b2.w, S, F, D);
      var h2 = new Float32Array(S * D);
      for (var i3 = 0; i3 < S * D; i3++) h2[i3] = h1[i3] + ffOut[i3];

      layerCaches.push({
        hIn: hIn, rn1: rn1, Q: Q, K: K, Val: Val, probs: probs, ctx: ctx,
        h1: h1, rn2: rn2, ffPre: ffPre, ffAct: ffAct
      });
      h = h2;
    }

    // 3. Final Norm + LM Head
    var rnf = rmsNormFwd(h, this.gf.w, S, D);
    var logits = matmulFwd(rnf.Y, this.Wlm.w, this.blm.w, S, D, V);

    var loss = 0, outProbs = null;
    if (ys) {
      outProbs = new Float32Array(S * V);
      for (var s2 = 0; s2 < S; s2++) {
        var lOff = s2 * V, maxl = -1e9, suml = 0;
        for (var v = 0; v < V; v++) if (logits[lOff + v] > maxl) maxl = logits[lOff + v];
        for (var v2 = 0; v2 < V; v2++) { var e = Math.exp(logits[lOff + v2] - maxl); outProbs[lOff + v2] = e; suml += e; }
        for (var v3 = 0; v3 < V; v3++) outProbs[lOff + v3] /= suml;
        loss += -Math.log(Math.max(1e-7, outProbs[lOff + ys[s2]]));
      }
      loss /= S;
    }

    return {
      S: S, xs: xs, ys: ys, logits: logits, outProbs: outProbs, loss: loss,
      hFinal: h, rnf: rnf, layerCaches: layerCaches, attn: attnAll
    };
  };

  /* 精确反向传播 */
  MicroGPT.prototype.backward = function (cache) {
    var S = cache.S, D = this.D, H = this.H, hd = this.hd, F = this.F, V = this.V;
    var scale = 1.0 / Math.sqrt(hd);
    var ys = cache.ys, outProbs = cache.outProbs;

    // 1. dLogits
    var dLogits = new Float32Array(S * V);
    var invS = 1.0 / S;
    for (var s = 0; s < S; s++) {
      var off = s * V, tgt = ys[s];
      for (var v = 0; v < V; v++) {
        dLogits[off + v] = (outProbs[off + v] - (v === tgt ? 1.0 : 0.0)) * invS;
      }
    }

    // 2. LM Head bwd
    var dRnfY = new Float32Array(S * D);
    matmulBwd(dLogits, cache.rnf.Y, this.Wlm.w, dRnfY, this.Wlm.g, this.blm.g, S, D, V);

    // 3. Final RMSNorm bwd
    var dh = new Float32Array(S * D);
    rmsNormBwd(dRnfY, cache.hFinal, this.gf.w, cache.rnf.invRms, dh, this.gf.g, S, D);

    // 4. Transformer Blocks bwd
    for (var l = this.L - 1; l >= 0; l--) {
      var ly = this.layers[l], lc = cache.layerCaches[l];

      // FFN bwd
      var dFfAct = new Float32Array(S * F);
      matmulBwd(dh, lc.ffAct, ly.W2.w, dFfAct, ly.W2.g, ly.b2.g, S, F, D);
      var dFfPre = new Float32Array(S * F);
      for (var i = 0; i < S * F; i++) dFfPre[i] = lc.ffPre[i] > 0 ? dFfAct[i] : 0;
      var dRn2Y = new Float32Array(S * D);
      matmulBwd(dFfPre, lc.rn2.Y, ly.W1.w, dRn2Y, ly.W1.g, ly.b1.g, S, D, F);

      var dh1 = new Float32Array(dh); // 残差直通
      rmsNormBwd(dRn2Y, lc.h1, ly.g2.w, lc.rn2.invRms, dh1, ly.g2.g, S, D);

      // Wo bwd
      var dCtx = new Float32Array(S * D);
      matmulBwd(dh1, lc.ctx, ly.Wo.w, dCtx, ly.Wo.g, null, S, D, D);

      // Multi-Head Attention bwd
      var dQ = new Float32Array(S * D);
      var dK = new Float32Array(S * D);
      var dVal = new Float32Array(S * D);
      var Q = lc.Q, K = lc.K, Val = lc.Val, probs = lc.probs;

      for (var hi = 0; hi < H; hi++) {
        var hOff = hi * hd, pBase = hi * S * S;
        for (var t = 0; t < S; t++) {
          var pRow = pBase + t * S, cBase = t * D + hOff;
          var dP = new Float32Array(t + 1);
          var dotSum = 0;
          for (var j = 0; j <= t; j++) {
            var pw = probs[pRow + j], vBase = j * D + hOff, dp = 0;
            for (var c = 0; c < hd; c++) {
              dp += dCtx[cBase + c] * Val[vBase + c];
              dVal[vBase + c] += pw * dCtx[cBase + c];
            }
            dP[j] = dp;
            dotSum += dp * pw;
          }
          var qBase = t * D + hOff;
          for (var j2 = 0; j2 <= t; j2++) {
            var dScore = probs[pRow + j2] * (dP[j2] - dotSum) * scale;
            var kBase = j2 * D + hOff;
            for (var c2 = 0; c2 < hd; c2++) {
              dQ[qBase + c2] += dScore * K[kBase + c2];
              dK[kBase + c2] += dScore * Q[qBase + c2];
            }
          }
        }
      }

      var dRn1Y = new Float32Array(S * D);
      matmulBwd(dQ, lc.rn1.Y, ly.Wq.w, dRn1Y, ly.Wq.g, null, S, D, D);
      matmulBwd(dK, lc.rn1.Y, ly.Wk.w, dRn1Y, ly.Wk.g, null, S, D, D);
      matmulBwd(dVal, lc.rn1.Y, ly.Wv.w, dRn1Y, ly.Wv.g, null, S, D, D);

      var dhIn = new Float32Array(dh1); // 残差直通
      rmsNormBwd(dRn1Y, lc.hIn, ly.g1.w, lc.rn1.invRms, dhIn, ly.g1.g, S, D);
      dh = dhIn;
    }

    // 5. Embeddings bwd
    var xs = cache.xs;
    for (var s2 = 0; s2 < S; s2++) {
      var teOff = xs[s2] * D, peOff = s2 * D;
      for (var d = 0; d < D; d++) {
        var g = dh[peOff + d];
        this.wte.g[teOff + d] += g;
        this.wpe.g[peOff + d] += g;
      }
    }
  };

  /* AdamW 参数更新（含全局梯度裁剪防止爆炸） */
  MicroGPT.prototype.adamStep = function (lr, wd) {
    this.step++;
    var b1 = 0.9, b2 = 0.99, eps = 1e-8;
    var bc1 = 1.0 - Math.pow(b1, this.step);
    var bc2 = 1.0 - Math.pow(b2, this.step);
    var weightDecay = wd != null ? wd : 0.005;

    // 计算总梯度范数做安全裁剪
    var normSq = 0;
    for (var i = 0; i < this.params.length; i++) {
      var gArr = this.params[i].g;
      for (var j = 0; j < gArr.length; j++) normSq += gArr[j] * gArr[j];
    }
    var gScale = normSq > 4.0 ? (2.0 / Math.sqrt(normSq)) : 1.0;

    for (var p = 0; p < this.params.length; p++) {
      var prm = this.params[p], w = prm.w, g = prm.g, m = prm.m, v = prm.v;
      var decay = w.length > this.D ? weightDecay : 0; // 只对矩阵权重施加轻微衰减
      for (var k = 0; k < w.length; k++) {
        var gk = g[k] * gScale;
        var mk = b1 * m[k] + (1.0 - b1) * gk;
        var vk = b2 * v[k] + (1.0 - b2) * gk * gk;
        m[k] = mk; v[k] = vk;
        var mh = mk / bc1, vh = vk / bc2;
        if (decay) w[k] -= lr * decay * w[k];
        w[k] -= lr * mh / (Math.sqrt(vh) + eps);
      }
    }
  };

  /* 小批量训练一步 */
  MicroGPT.prototype.trainBatch = function (batchSeqs, lr) {
    this.zeroGrad();
    var totLoss = 0, n = batchSeqs.length;
    var lastCache = null;
    for (var i = 0; i < n; i++) {
      var seq = batchSeqs[i];
      if (seq.length < 2) continue;
      var xs = seq.slice(0, Math.min(seq.length - 1, this.T));
      var ys = seq.slice(1, xs.length + 1);
      var c = this.forward(xs, ys);
      this.backward(c);
      totLoss += c.loss;
      lastCache = c;
    }
    if (n > 1) {
      var inv = 1.0 / n;
      for (var p = 0; p < this.params.length; p++) {
        var g = this.params[p].g;
        for (var j = 0; j < g.length; j++) g[j] *= inv;
      }
    }
    this.adamStep(lr || 0.015);
    return { loss: totLoss / Math.max(1, n), cache: lastCache };
  };

  /* 单步自回归生成（返回 Top-5 概率 + 真实多头注意力矩阵） */
  MicroGPT.prototype.predictNext = function (ids, temp, topK) {
    var T = temp != null ? temp : 0.85;
    var K = topK || 8;
    var ctx = ids.length > this.T ? ids.slice(ids.length - this.T) : ids.slice();
    var c = this.forward(ctx, null);
    var V = this.V, off = (c.S - 1) * V;
    var maxv = -1e9, probs = new Float32Array(V), sum = 0;
    for (var v = 1; v < V; v++) {
      var lv = c.logits[off + v] / Math.max(0.05, T);
      if (lv > maxv) maxv = lv;
    }
    probs[0] = 0; // 禁止采样 <BOS>
    for (var v2 = 1; v2 < V; v2++) {
      var e = Math.exp(c.logits[off + v2] / Math.max(0.05, T) - maxv);
      probs[v2] = e; sum += e;
    }
    var list = [];
    for (var v3 = 1; v3 < V; v3++) {
      probs[v3] /= sum;
      list.push({ id: v3, tok: this.vocab[v3], prob: probs[v3] });
    }
    list.sort(function (a, b) { return b.prob - a.prob; });
    var topList = list.slice(0, Math.min(K, V));
    var tSum = 0;
    for (var i = 0; i < topList.length; i++) tSum += topList[i].prob;
    var r = Math.random() * tSum, acc = 0, pick = topList[0];
    for (var i2 = 0; i2 < topList.length; i2++) {
      acc += topList[i2].prob;
      if (r <= acc) { pick = topList[i2]; break; }
    }
    return {
      pick: pick,
      top5: list.slice(0, 5),
      attn: c.attn,
      ctxIds: ctx
    };
  };

  /* 完整生成一条序列（支持超过 blockSize 的滑动窗口长生成，以及可选 minLen） */
  MicroGPT.prototype.generate = function (promptToks, maxLen, temp, topK, minLen) {
    var ids = [0]; // <BOS>
    if (promptToks && promptToks.length) {
      for (var i = 0; i < promptToks.length; i++) {
        var tid = this.t2i[promptToks[i]];
        if (tid != null && tid > 1) ids.push(tid);
      }
    }
    var trace = [];
    var limit = maxLen || this.T;
    var minTarget = minLen || 0;
    for (var step = 0; step < limit; step++) {
      var res = this.predictNext(ids, temp, topK);
      trace.push(res);
      var nextId = res.pick.id;
      if (nextId === 1) {
        if (step < minTarget && res.top5 && res.top5.length) {
          var alt = null;
          for (var k = 0; k < res.top5.length; k++) {
            if (res.top5[k].id !== 1 && res.top5[k].id !== 0) { alt = res.top5[k].id; break; }
          }
          if (alt != null) nextId = alt;
          else break;
        } else {
          break; // <EOS>
        }
      }
      ids.push(nextId);
      if (!minTarget && maxLen <= this.T && ids.length >= this.T) break;
    }
    var outToks = [];
    for (var j = 1; j < ids.length; j++) outToks.push(this.vocab[ids[j]]);
    var fwdIds = ids.length > this.T ? ids.slice(-this.T) : ids;
    var finalFwd = this.forward(fwdIds, null);
    return {
      tokens: outToks,
      ids: ids,
      trace: trace,
      attn: finalFwd.attn
    };
  };

  /* 抽样 32 颗真实参数旋钮数值 */
  MicroGPT.prototype.getKnobValues = function () {
    return this.knobSpecs.map(function (sp) { return sp.p.w[sp.i]; });
  };

  /* 实时 2D 词向量投影（把 wte 高维向量用快速幂迭代 PCA 投到 2D 平面，观察语义聚类） */
  MicroGPT.prototype.getEmbedding2D = function (maxPoints) {
    var V = this.V, D = this.D, w = this.wte.w;
    var count = Math.min(V - 2, maxPoints || 42);
    if (count < 2) return [];
    // 计算均值
    var mean = new Float32Array(D);
    for (var i = 2; i < 2 + count; i++) {
      for (var d = 0; d < D; d++) mean[d] += w[i * D + d];
    }
    for (var d2 = 0; d2 < D; d2++) mean[d2] /= count;

    // 去中心化矩阵 X[count, D]
    var X = new Float32Array(count * D);
    for (var i2 = 0; i2 < count; i2++) {
      var src = (i2 + 2) * D, dst = i2 * D;
      for (var d3 = 0; d3 < D; d3++) X[dst + d3] = w[src + d3] - mean[d3];
    }

    // 幂迭代求前 2 个主方向
    function powerIter(mat, n, dim, ortho) {
      var vec = new Float32Array(dim);
      for (var d = 0; d < dim; d++) vec[d] = Math.sin((d + 1) * (ortho ? 2.71 : 1.37));
      for (var it = 0; it < 12; it++) {
        var nxt = new Float32Array(dim);
        for (var r = 0; r < n; r++) {
          var off = r * dim, dot = 0;
          for (var c = 0; c < dim; c++) dot += mat[off + c] * vec[c];
          for (var c2 = 0; c2 < dim; c2++) nxt[c2] += dot * mat[off + c2];
        }
        if (ortho) {
          var proj = 0;
          for (var c3 = 0; c3 < dim; c3++) proj += nxt[c3] * ortho[c3];
          for (var c4 = 0; c4 < dim; c4++) nxt[c4] -= proj * ortho[c4];
        }
        var norm = 0;
        for (var c5 = 0; c5 < dim; c5++) norm += nxt[c5] * nxt[c5];
        norm = Math.sqrt(norm) || 1;
        for (var c6 = 0; c6 < dim; c6++) vec[c6] = nxt[c6] / norm;
      }
      return vec;
    }

    var pc1 = powerIter(X, count, D, null);
    var pc2 = powerIter(X, count, D, pc1);
    var pts = [], maxAbs = 1e-4;
    for (var r = 0; r < count; r++) {
      var off = r * D, x = 0, y = 0;
      for (var c = 0; c < D; c++) { x += X[off + c] * pc1[c]; y += X[off + c] * pc2[c]; }
      if (Math.abs(x) > maxAbs) maxAbs = Math.abs(x);
      if (Math.abs(y) > maxAbs) maxAbs = Math.abs(y);
      pts.push({ tok: this.vocab[r + 2], x: x, y: y });
    }
    for (var r2 = 0; r2 < pts.length; r2++) {
      pts[r2].nx = pts[r2].x / maxAbs;
      pts[r2].ny = pts[r2].y / maxAbs;
    }
    return pts;
  };

  root.MicroGPT = MicroGPT;
})(typeof window !== 'undefined' ? window : globalThis);
