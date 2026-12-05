/* 第 1 课 · 课程简化分词器：自定义 BPE 规则 + 中文切分（零依赖，浏览器即用）
   暴露 window.L01TOKENIZER = { encode(text), decode(tokens), vocabSize }
   encode(text) 返回 [{ text, id }, ...] */
(function (global) {
  'use strict';

  /* ---------- 1. 英文 BPE 合并规则（按优先级排序） ----------
     采用 BPE 逐对合并算法，合并表为教学手工配置：每次寻找相邻对中 rank 最小的一对进行合并。
     优先构造经典教学词与高频词根/词缀，确保：
       strawberry -> str | aw | berry
       filmmaking -> film | making
       Transformer -> Trans | form | er
       Attention -> Att | ent | ion
  */
  var EN_MERGES = [
    /* 核心高频双字母与教学锚点（先于易冲突的通用双字母） */
    'r r', 's t', 'st r', 'a w', 'b e', 'rr y', 'be rry',
    'f i', 'fi l', 'fil m', 'm a', 'ma k', 'i n', 'in g', 'mak ing',
    /* 常见前缀与词根 */
    't h', 'th e', 'a n', 'an d', 'i o', 't io', 'tio n', 'e n', 'en t', 'ent ion',
    'a t', 'at t', 'att ent', 'a r', 'e r', 'o r', 'o n', 'i t', 'i s', 'e s',
    'r e', 'o u', 'a l', 'e d', 't o', 'o f', 'h a', 'h e', 's e', 'c o',
    'd e', 'm e', 'n e', 'c h', 's h', 'w h', 'p h', 'q u', 'c k', 'l l', 'o o', 'e e',
    'p r', 'pr o', 'pr e', 't r', 'tr an', 'tran s', 'f or', 'for m', 'form er',
    'c om', 'c on', 'p er', 's ub', 'd is', 'u n', 'i m', 'e x', 'a d',
    'm ent', 'n ess', 'a ble', 'i ble', 'f ul', 'l ess', 'i ty', 'i ze', 'i ve', 'o us', 'a te', 'i st',
    /* 常见英文词汇（电影 / AI / 日常高频） */
    'th at', 'th is', 'w ith', 'f rom', 'h ave', 'w as', 'w ere', 'w ill', 'w ould', 'c ould', 'sh ould',
    'a bout', 'in to', 'o ver', 'a fter', 'b efore', 'w hen', 'w here', 'w hat', 'w hich', 'th ere', 'th eir',
    'he ll', 'hell o', 'w orld', 'g ood', 'm orn', 'morn ing', 'n ight', 't ime', 'y ear', 'd ay', 'w ay',
    'p eople', 'h uman', 'f uture', 'd ream', 's tory', 's cript', 'm ovie', 'c inema', 's cene', 'sh ot',
    'c amera', 'l ight', 'f rame', 's ound', 'm usic', 'v ideo', 'i mage', 'p hoto', 'c olor', 's tyle',
    'd irect', 'direct or', 'e dit', 'edit or', 'a ctor', 's tage', 's creen', 'l ens', 'f ocus',
    'm odel', 't oken', 'v ector', 'p rompt', 't rain', 'train ing', 'l ayer', 'w eight', 'l oss', 'd ata',
    'c ode', 'p lay', 'm ake', 't ake', 'g ive', 'c ome', 'k now', 'th ink', 'l ook', 'w ant', 'w ork',
    'r ain', 'rain bow', 'a urora', 's pace', 's tar', 'p ort', 'm oon', 's ky', 'l ove', 'l ife', 'm ind',
    's oft', 'm ax', 'soft max', 'g pt', 'l lm', 'g pu', 'a i', 'a pp', 'w eb', 'n et', 'c hat',
    /* 通用补充高频双/三字母子词（低优先级，不破坏上面锚点） */
    'n d', 't i', 't e', 'n t', 'n g', 'a s', 'l e', 'v e', 'h i', 'r i', 'r o', 'i c', 'e a', 'r a', 'c e',
    'a c', 'a g', 'a m', 'a p', 'b a', 'b o', 'b u', 'c a', 'c l', 'c r', 'd a', 'd i', 'd o', 'd r',
    'e l', 'e m', 'e p', 'e t', 'e v', 'f a', 'f e', 'f l', 'f r', 'g a', 'g e', 'g o', 'g r',
    'h o', 'h u', 'i d', 'i f', 'i l', 'i r', 'k e', 'k i', 'l a', 'l i', 'l o', 'l u', 'l y',
    'm i', 'm o', 'm u', 'n a', 'n i', 'n o', 'n u', 'o l', 'o m', 'o p', 'o s', 'o t', 'o w',
    'p a', 'p e', 'p i', 'p l', 'p o', 'p u', 'r u', 's a', 's c', 's i', 's k', 's l', 's m', 's n', 's o', 's p', 's u',
    't a', 't u', 'u l', 'u m', 'u p', 'u r', 'u s', 'u t', 'v a', 'v i', 'w a', 'w e', 'w i', 'w o',
    'ter', 'ver', 'all', 'est', 'ers', 'out', 'man', 'new', 'one', 'two', 'art', 'act', 'age', 'air',
    'end', 'eye', 'far', 'fun', 'get', 'hot', 'ice', 'job', 'key', 'law', 'let', 'low', 'map', 'may',
    'now', 'old', 'own', 'pay', 'put', 'red', 'run', 'say', 'see', 'set', 'she', 'sun', 'top', 'try',
    'use', 'war', 'win', 'yes', 'yet', 'you', 'not', 'but', 'can', 'for', 'are', 'his', 'her', 'our'
  ];

  /* ---------- 2. 高频中文词表（650+ 个 2–4 字常见词） ----------
     覆盖高频日常词、影视制作词、AI 原理词、校园与自然意象，自动生成真实 BPE 合并树。 */
  var CN_WORDS_2 = (
    /* 超高频日常虚词/代词/动词/名词 */
    '我们 你们 他们 她们 它们 自己 大家 别人 什么 怎么 怎样 为什么 哪里 这里 那里 时候 时间 ' +
    '知道 明白 理解 觉得 认为 希望 喜欢 想要 需要 应该 可以 能够 必须 愿意 决定 选择 相信 ' +
    '一个 两个 三个 几个 一些 一下 一点 一起 一样 一直 一定 已经 还是 或者 但是 如果 虽然 ' +
    '因为 所以 而且 然后 接着 最后 首先 其次 另外 不过 只是 居然 竟然 突然 忽然 慢慢 缓缓 ' +
    '今天 明天 昨天 现在 以后 以前 之后 之前 刚才 刚刚 马上 立刻 终于 从来 永远 每天 每次 经常 总是 ' +
    '一道 一阵 一束 一缕 一片 一颗 一盏 一台 一把 一卷 一扇 一张 一声 一句 一段 一部 一座 ' +
    '开始 结束 完成 继续 变化 改变 发现 出现 消失 发生 存在 成为 变成 得到 失去 保持 保留 ' +
    '看见 看到 听见 听到 说话 告诉 回答 提问 问题 答案 办法 方法 原因 结果 过程 目标 目的 ' +
    '世界 生活 生命 人类 人们 社会 时代 历史 未来 过去 计划 方案 项目 规划 准备 梦想 记忆 回忆 秘密 真相 结局 ' +
    '宝宝 孩子 朋友 同学 老师 学生 家长 父母 家人 兄弟 姐妹 伙伴 团队 成员 观众 读者 用户 ' +
    '学习 工作 思考 研究 实验 练习 测试 检查 比较 对比 观察 分析 总结 讨论 交流 分享 表达 ' +
    '设计 制作 创作 编写 拍摄 剪辑 放映 展示 发布 运行 启动 停止 暂停 重置 调整 控制 管理 ' +
    '文字 语言 句子 词语 字母 汉字 字符 符号 标点 数字 声音 音乐 旋律 节奏 画面 图像 照片 ' +
    '颜色 光线 光影 阴影 色彩 轮廓 细节 质感 氛围 情绪 感情 情感 气氛 感觉 印象 风格 味道 ' +
    '地方 位置 空间 方向 距离 长度 高度 宽度 大小 多少 速度 力量 能量 温度 压力 重量 比例 ' +
    '东西 事情 事物 内容 信息 知识 经验 规律 原理 逻辑 规则 标准 条件 限制 边界 范围 程度 ' +
    '系统 平台 工具 软件 程序 代码 算法 数据 资料 档案 记录 文件 表格 曲线 图像 图标 按钮 ' +
    /* 本课核心 AI 词汇 */
    '人工 智能 模型 参数 向量 概率 损失 梯度 下降 权重 偏置 特征 分布 抽样 采样 预测 生成 ' +
    '训练 推理 预训 微调 蒸馏 评测 算力 芯片 显卡 集群 电力 能量 词表 切分 编码 加工 出货 ' +
    '注意 机制 结构 架构 网络 神经 深度 机器 拟合 幻觉 偏好 偏差 误差 步长 学习 迭代 收敛 ' +
    '震荡 谷底 斜率 导数 指数 对数 公式 数学 物理 化学 生物 科学 技术 工程 创新 研发 试产 ' +
    '投产 车间 工厂 园区 大门 原料 仓库 旋钮 封条 黑箱 窗口 回路 传送 流程 环节 步骤 阶段 ' +
    '对话 问答 指令 提示 续写 接龙 联想 推荐 检索 搜索 查表 记忆 遗忘 核查 隐私 标注 署名 ' +
    '轻量 旗舰 成本 效率 质量 准确 稳定 稳妥 发散 创意 脑洞 反转 惊喜 随机 平均 集中 笃定 ' +
    /* 本课影视与戏剧意象词汇 */
    '电影 影片 短片 剧本 台词 故事 剧情 情节 角色 人物 主角 配角 反派 特工 导演 编剧 制片 ' +
    '摄影 摄像 镜头 特写 全景 中景 近景 远景 推镜 拉镜 摇镜 移镜 景别 景深 构图 焦距 曝光 ' +
    '光圈 快门 胶片 相机 机位 片场 片名 片尾 字幕 分镜 粗剪 精修 配乐 音效 混音 调色 场记 ' +
    '首映 影展 路演 海报 展厅 作品 剧组 舞台 银幕 屏幕 投影 监视 录像 录音 耳机 话筒 灯光 ' +
    '科幻 悬疑 文艺 动画 喜剧 悲剧 动作 冒险 青春 爱情 纪录 写实 浪漫 奇幻 惊悚 黑色 复古 ' +
    '诺兰 宫崎 戛纳 星港 林夏 陈默 小林 回声 ' +
    /* 自然、城市与日常高画面感词汇 */
    '雨停 雨夜 雨幕 大雨 小雨 下雨 天边 天空 蓝天 白云 晚霞 夕阳 朝阳 太阳 月亮 星星 星光 ' +
    '彩虹 极光 裂缝 微光 霓虹 灯光 台灯 路灯 烛光 火焰 烟雾 薄雾 清风 晚风 海风 风声 雷声 ' +
    '地球 宇宙 星空 银河 轨道 飞船 太空 火星 木星 月球 空间 舱门 休眠 重力 脉冲 信号 航行 ' +
    '城市 街道 路口 广场 公园 操场 天台 礼堂 教室 学校 校园 宿舍 家里 房间 屋里 走廊 阳台 ' +
    '窗户 玻璃 镜子 门口 电梯 楼梯 车站 站台 地铁 机场 港口 码头 海岸 沙滩 森林 山谷 山顶 ' +
    '咖啡 奶茶 茶杯 书本 笔记 黑板 粉笔 书包 课桌 同桌 手机 电脑 键盘 鼠标 备忘 闹钟 怀表 ' +
    '钥匙 电影 门票 车票 书信 信封 照片 相册 耳机 吉他 钢琴 乐队 歌声 掌声 笑声 脚步 呼吸 ' +
    '背影 眼神 笑容 泪水 手指 声音 影子 轮廓 气息 温暖 清凉 安静 寂静 黑暗 明亮 清晰 模糊 ' +
    '清晨 早晨 中午 下午 傍晚 黄昏 夜晚 凌晨 深夜 半夜 午夜 春天 夏天 秋天 冬天 季节 年代 ' +
    '中国 北京 上海 广州 深圳 杭州 成都 南京 武汉 西安 香港 台北 东京 纽约 伦敦 巴黎 地球 ' +
    '红色 橙色 黄色 绿色 青色 蓝色 紫色 白色 黑色 灰色 金色 银色 彩色 透明 闪亮 闪烁 发光 ' +
    '开心 快乐 高兴 难过 伤心 紧张 害怕 惊讶 好奇 兴奋 激动 冷静 沉着 温柔 坚定 勇敢 自由 ' +
    '美丽 漂亮 好看 帅气 可爱 聪明 厉害 优秀 精彩 震撼 奇妙 神奇 神秘 特别 独特 稀缺 珍贵 ' +
    '简单 容易 困难 复杂 重要 关键 核心 基础 基本 主要 普通 一般 正常 异常 奇怪 离谱 荒诞 ' +
    '真实 虚假 虚构 存在 合理 流畅 自然 精准 精确 完整 清晰 直接 间接 迅速 缓慢 轻快 沉重 ' +
    '成功 失败 进步 成长 收获 突破 挑战 机会 机遇 冒险 探索 旅程 旅途 起点 终点 转折 伏笔 ' +
    '打开 关闭 推开 拉开 走进 走出 来到 离开 回到 返回 停下 停住 站着 坐着 看着 望着 盯着 ' +
    '拿起 放下 交给 递给 送给 带给 写下 写出 说出 喊出 吐出 涌出 驶出 跃上 亮起 熄灭 倒转 ' +
    '运行 运转 转动 移动 流动 飘过 吹过 穿过 经过 跳过 跨过 落到 落在 停在 藏在 挂在 挂着 ' +
    '进入 离开 通过 沿着 朝着 向着 对着 跟着 随着 围绕 面对 针对 根据 按照 关于 对于 由于 ' +
    '非常 特别 十分 极其 相当 比较 有点 稍微 几乎 大约 左右 大概 可能 也许 似乎 好像 仿佛 ' +
    '不会 不能 不要 不用 没有 没见过 不是 不再 不同 不一样 不知道 看不出 说不出 想不到 停不下 ' +
    '第一 第二 第三 第四 第五 第六 一次 两次 三次 多次 每天 每轮 每一 一切 所有 全部 整个 ' +
    '人类 大脑 意识 思想 灵魂 情绪 经验 体验 直觉 灵感 想象 审美 眼光 视角 立场 态度 原则 ' +
    '电脑 手机 网络 互联 信息 科技 产业 行业 公司 企业 市场 商业 产品 服务 体验 效率 价值 ' +
    '问题 答案 题目 题库 考试 分数 成绩 排名 比赛 竞赛 挑战 闯关 任务 实验 演示 互动 投票 ' +
    '教室 课堂 课程 教案 讲稿 课件 作业 练习 复习 预习 笔记 总结 复盘 展示 汇报 演讲 路演'
  ).trim().split(/\s+/);

  var CN_WORDS_3 = (
    '摄影师 宇航员 陌生人 纪录片 浅景深 注意力 上下文 过拟合 输入法 休眠舱 监视器 智能体 工作流 ' +
    '大模型 预训练 电影票 录像带 投影仪 制作人 作曲家 科学家 工程师 程序员 设计师 艺术家 主持人 ' +
    '雨停后 电影感 悬疑感 科技感 画面感 故事性 可能性 重要性 必然性 准确性 稳定性 创造力 想象力 ' +
    '宫崎骏 为什么 怎么样 没关系 不知道 看不清 听不见 停下来 走进去 站起来 回过头 一瞬间 一刹那 ' +
    '三脚架 电影院 图书馆 实验室 办公室 会议室 游乐场 咖啡馆 便利店 火车站 飞机场 空间站 生产线 ' +
    '研试区 试产区 投产线 切料间 编码间 加工间 出货间 培训楼 电力站 小模型 迷你厂 对话框 提示词 ' +
    '分镜表 故事板 关键帧 蒙太奇 慢动作 快节奏 闪回镜 纪录片 科幻片 悬疑片 青春片 文艺片 动画片'
  ).trim().split(/\s+/);

  var CN_WORDS_4 = (
    '人工智能 语言模型 梯度下降 自然语言 机器学习 深度学习 神经网络 正式投产 ' +
    '研发试产 自由切分 概率分布 温度抽样 语义空间 电影剧本 科幻短片 悬疑对白 文艺独白 青春电影 ' +
    '硬核科幻 模型蒸馏 对话微调 反向传播 词表大小 损失函数 初始损失 平均损失 算力集群 视听语言 ' +
    '摄影基础 责任创作 结课影展 轨道空间 休眠舱温 人工重力 未知脉冲 空无一人 万籁俱寂 不可或缺 ' +
    '显而易见 不可思议 出乎意料 死记硬背 一字不差 来回震荡 稳步下降 实事求是 顺理成章 周而复始'
  ).trim().split(/\s+/);

  /* ---------- 3. 构建真实 BPE Rank 表与确定性 Vocab ID 表 ---------- */
  var EN_RANKS = Object.create(null);
  var CN_RANKS = Object.create(null);
  var VOCAB = Object.create(null);
  var nextEnId = 256;
  var nextCnId = 50000;
  var enRank = 0;
  var cnRank = 0;

  /* 注册基础单字节 / ASCII */
  for (var b = 0; b < 256; b++) {
    VOCAB[String.fromCharCode(b)] = b;
  }

  function registerEnMerge(a, b) {
    var key = a + '\x00' + b;
    if (EN_RANKS[key] === undefined) {
      EN_RANKS[key] = enRank++;
      var merged = a + b;
      if (VOCAB[merged] === undefined) VOCAB[merged] = nextEnId++;
      if (VOCAB[' ' + merged] === undefined) VOCAB[' ' + merged] = nextEnId++;
    }
  }

  function addEnWordProgressive(pairStr) {
    var sp = pairStr.split(' ');
    if (sp.length === 2) {
      var left = sp[0], right = sp[1];
      /* 若左侧或右侧长度 > 1 且尚未形成，先递进补齐（左优先） */
      if (left.length > 1 && VOCAB[left] === undefined) {
        var acc = left[0];
        for (var i = 1; i < left.length; i++) {
          registerEnMerge(acc, left[i]);
          acc += left[i];
        }
      }
      if (right.length > 1 && VOCAB[right] === undefined) {
        var acc2 = right[0];
        for (var j = 1; j < right.length; j++) {
          registerEnMerge(acc2, right[j]);
          acc2 += right[j];
        }
      }
      registerEnMerge(left, right);
    } else if (sp.length === 1 && pairStr.length >= 2) {
      var cur = pairStr[0];
      for (var k = 1; k < pairStr.length; k++) {
        registerEnMerge(cur, pairStr[k]);
        cur += pairStr[k];
      }
    }
  }

  for (var ei = 0; ei < EN_MERGES.length; ei++) {
    addEnWordProgressive(EN_MERGES[ei]);
  }

  var cnPairs2 = Object.create(null);
  function registerCnMerge(a, b) {
    var key = a + '\x00' + b;
    if (CN_RANKS[key] === undefined) {
      CN_RANKS[key] = cnRank++;
      var merged = a + b;
      if (VOCAB[merged] === undefined) VOCAB[merged] = nextCnId++;
    }
  }

  /* Pass 1: 2-char Chinese words */
  for (var i2 = 0; i2 < CN_WORDS_2.length; i2++) {
    var w2 = CN_WORDS_2[i2];
    if (w2.length === 2) {
      cnPairs2[w2] = true;
      registerCnMerge(w2[0], w2[1]);
    }
  }

  /* Pass 2: 3-char Chinese words (prefer existing 2-char morpheme!) */
  for (var i3 = 0; i3 < CN_WORDS_3.length; i3++) {
    var w3 = CN_WORDS_3[i3];
    if (w3.length !== 3) continue;
    var pLeft = w3.slice(0, 2), pRight = w3.slice(1, 3);
    if (cnPairs2[pLeft]) {
      registerCnMerge(pLeft, w3[2]);
    } else if (cnPairs2[pRight]) {
      registerCnMerge(w3[0], pRight);
    } else {
      cnPairs2[pLeft] = true;
      registerCnMerge(w3[0], w3[1]);
      registerCnMerge(pLeft, w3[2]);
    }
  }

  /* Pass 3: 4-char Chinese words (split 2+2 when meaningful) */
  for (var i4 = 0; i4 < CN_WORDS_4.length; i4++) {
    var w4 = CN_WORDS_4[i4];
    if (w4.length !== 4) continue;
    var h1 = w4.slice(0, 2), h2 = w4.slice(2, 4);
    if (!cnPairs2[h1]) { cnPairs2[h1] = true; registerCnMerge(h1[0], h1[1]); }
    if (!cnPairs2[h2]) { cnPairs2[h2] = true; registerCnMerge(h2[0], h2[1]); }
    registerCnMerge(h1, h2);
  }

  /* ---------- 4. 真实 BPE 合并执行器 ---------- */
  function runBPE(chars, ranks, lowercaseMatch) {
    if (chars.length <= 1) return chars;
    var syms = chars.slice();
    while (syms.length > 1) {
      var bestRank = Infinity;
      var bestA = null, bestB = null;
      for (var i = 0; i < syms.length - 1; i++) {
        var a = lowercaseMatch ? syms[i].toLowerCase() : syms[i];
        var b = lowercaseMatch ? syms[i + 1].toLowerCase() : syms[i + 1];
        var r = ranks[a + '\x00' + b];
        if (r !== undefined && r < bestRank) {
          bestRank = r;
          bestA = a;
          bestB = b;
        }
      }
      if (bestRank === Infinity) break;
      var next = [];
      var j = 0;
      while (j < syms.length) {
        if (j < syms.length - 1) {
          var ca = lowercaseMatch ? syms[j].toLowerCase() : syms[j];
          var cb = lowercaseMatch ? syms[j + 1].toLowerCase() : syms[j + 1];
          if (ca === bestA && cb === bestB) {
            next.push(syms[j] + syms[j + 1]);
            j += 2;
            continue;
          }
        }
        next.push(syms[j]);
        j++;
      }
      syms = next;
    }
    return syms;
  }

  /* 确定性 Token ID 分配（对词表外生僻字/符号也稳定映射为逼真整数 ID） */
  function tokenId(tok) {
    if (VOCAB[tok] !== undefined) return VOCAB[tok];
    var low = tok.toLowerCase();
    if (VOCAB[low] !== undefined) return VOCAB[low] + 12000;
    /* FNV-1a 32-bit 哈希映射到 [100000, 199999] */
    var h = 2166136261;
    for (var i = 0; i < tok.length; i++) {
      h ^= tok.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 100000 + ((h >>> 0) % 100000);
  }

  /* 预分词正则（类 GPT-4 cl100k_base / o200k_base 规则） */
  var PRE_TOKENIZE_RE = /( ?[A-Za-z]+|\d{1,3}|[\u4e00-\u9fff]+|\s+|[^\sA-Za-z0-9\u4e00-\u9fff])/g;
  var CN_SEG = (typeof Intl !== 'undefined' && Intl.Segmenter)
    ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
    : null;
  var DOMAIN_WHOLE = Object.create(null);
  CN_WORDS_3.concat(CN_WORDS_4).forEach(function (w) { DOMAIN_WHOLE[w] = true; });

  function segmentChinese(chunk) {
    if (!CN_SEG) return runBPE(chunk.split(''), CN_RANKS, false);
    var raw = [];
    var it = CN_SEG.segment(chunk);
    for (var s of it) {
      if (s.segment) raw.push(s.segment);
    }
    /* 二次合并：把本课专有 3–4 字词（如 摄影师、大模型、休眠舱）及高频 2 字词拼整 */
    var out = [];
    var i = 0;
    while (i < raw.length) {
      if (i + 1 < raw.length && DOMAIN_WHOLE[raw[i] + raw[i + 1]]) {
        out.push(raw[i] + raw[i + 1]); i += 2; continue;
      }
      if (i + 2 < raw.length && DOMAIN_WHOLE[raw[i] + raw[i + 1] + raw[i + 2]]) {
        out.push(raw[i] + raw[i + 1] + raw[i + 2]); i += 3; continue;
      }
      if (i + 1 < raw.length && raw[i].length === 1 && raw[i + 1].length === 1 && cnPairs2[raw[i] + raw[i + 1]]) {
        out.push(raw[i] + raw[i + 1]); i += 2; continue;
      }
      out.push(raw[i]); i++;
    }
    return out;
  }

  function encode(text) {
    if (!text) return [];
    var str = String(text);
    var chunks = str.match(PRE_TOKENIZE_RE);
    if (!chunks) return [];
    var result = [];

    for (var i = 0; i < chunks.length; i++) {
      var chunk = chunks[i];
      if (/^ ?[A-Za-z]+$/.test(chunk)) {
        var hasLeadSpace = chunk[0] === ' ';
        var body = hasLeadSpace ? chunk.slice(1) : chunk;
        var pieces = runBPE(body.split(''), EN_RANKS, true);
        if (hasLeadSpace && pieces.length) pieces[0] = ' ' + pieces[0];
        for (var p = 0; p < pieces.length; p++) {
          result.push({ text: pieces[p], id: tokenId(pieces[p]) });
        }
      } else if (/^[\u4e00-\u9fff]+$/.test(chunk)) {
        var cPieces = segmentChinese(chunk);
        for (var cp = 0; cp < cPieces.length; cp++) {
          result.push({ text: cPieces[cp], id: tokenId(cPieces[cp]) });
        }
      } else {
        /* 数字(1-3位)、标点、空白直接作为独立 token */
        result.push({ text: chunk, id: tokenId(chunk) });
      }
    }
    return result;
  }

  function decode(tokens) {
    if (!tokens || !tokens.length) return '';
    return tokens.map(function (t) { return typeof t === 'string' ? t : t.text; }).join('');
  }

  global.L01TOKENIZER = {
    encode: encode,
    decode: decode,
    vocabSize: nextCnId + 100000
  };
})(typeof window !== 'undefined' ? window : globalThis);
