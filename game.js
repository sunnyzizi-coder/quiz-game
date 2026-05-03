const levels = [
  {
    "title": "谁先说得对",
    "topic": "证据",
    "difficulty": "入门",
    "story": "班里水杯不见了。小杰说：“一定是最后离开教室的小美拿的。”你觉得最好的判断是？",
    "answers": [
      "最后离开就一定拿了",
      "先找证据，再判断",
      "大家一起责怪小美"
    ],
    "correct": 1,
    "explain": "时间顺序只是线索，不是证据。思辨第一步是分清“可能”和“确定”。"
  },
  {
    "title": "广告里的秘密",
    "topic": "辨别",
    "difficulty": "入门",
    "story": "一款笔写着“全校第一都在用”。它真的能让你考第一吗？",
    "answers": [
      "能，因为广告这么说",
      "只要贵就一定好",
      "不一定，还要看学习方法"
    ],
    "correct": 2,
    "explain": "广告常用响亮的话吸引人。好工具有帮助，但不能代替练习和思考。"
  },
  {
    "title": "迟到的理由",
    "topic": "同理",
    "difficulty": "入门",
    "story": "同桌今天迟到了，老师问原因。他低头不说话。你会先怎么想？",
    "answers": [
      "他肯定懒",
      "以后不和他说话",
      "可能有没说出口的原因"
    ],
    "correct": 2,
    "explain": "在信息不够时，保留多种可能，是对别人也对事实更公平的做法。"
  },
  {
    "title": "多数人的选择",
    "topic": "独立",
    "difficulty": "入门",
    "story": "全组都说答案是 A，但你发现题干里有一个条件支持 B。你该怎么办？",
    "answers": [
      "跟大家一样最安全",
      "说出你的理由一起检查",
      "直接说别人都错了"
    ],
    "correct": 1,
    "explain": "独立思考不是硬顶，而是把理由拿出来接受讨论。"
  },
  {
    "title": "公平分蛋糕",
    "topic": "公平",
    "difficulty": "入门",
    "story": "三个人分一块蛋糕，有人切，有人先选。怎样更公平？",
    "answers": [
      "最饿的人全拿",
      "切的人先选最大块",
      "切的人最后选"
    ],
    "correct": 2,
    "explain": "切的人最后选，会让切的人更愿意切得平均，这是规则设计的智慧。"
  },
  {
    "title": "神奇许愿石",
    "topic": "因果",
    "difficulty": "进阶",
    "story": "小林摸了“许愿石”后考试进步了。他说石头让他变聪明。还可能是什么原因？",
    "answers": [
      "他最近复习更认真了",
      "石头一定有魔法",
      "以后不用学习了"
    ],
    "correct": 0,
    "explain": "两个事情先后发生，不代表前一个一定造成后一个。要寻找更合理的原因。"
  },
  {
    "title": "朋友圈消息",
    "topic": "信息",
    "difficulty": "进阶",
    "story": "有人转发“晚上吃水果会变笨”，没有来源。你最好怎么做？",
    "answers": [
      "查可靠来源再相信",
      "马上转给全班",
      "只要标题吓人就是真的"
    ],
    "correct": 0,
    "explain": "没有来源、只制造害怕的信息，需要先暂停。查证比转发更负责任。"
  },
  {
    "title": "奖状和努力",
    "topic": "评价",
    "difficulty": "进阶",
    "story": "小雨没拿奖，但她这次比上次多做对了 15 题。你怎么评价更全面？",
    "answers": [
      "看到进步，也看继续努力的地方",
      "没奖就等于失败",
      "只有第一名值得表扬"
    ],
    "correct": 0,
    "explain": "评价一个人，既可以看结果，也要看进步、过程和目标。"
  },
  {
    "title": "看起来一样",
    "topic": "分类",
    "difficulty": "进阶",
    "story": "两只书包都是蓝色。小航说它们完全一样。你会问什么？",
    "answers": [
      "蓝色就完全一样",
      "容量、重量、口袋也一样吗",
      "不用再看了"
    ],
    "correct": 1,
    "explain": "分类时要说明比较标准。颜色一样，不代表所有特点都一样。"
  },
  {
    "title": "奇怪的投票",
    "topic": "规则",
    "difficulty": "进阶",
    "story": "班级投票选活动，选项有足球、篮球、安静阅读。喜欢运动的同学有的投足球，有的投篮球，最后阅读票最多。说明什么？",
    "answers": [
      "所有人都最爱阅读",
      "运动没人喜欢",
      "投票规则会影响结果"
    ],
    "correct": 2,
    "explain": "结果不只来自喜好，也可能来自规则。好问题要看背后的设计。"
  },
  {
    "title": "一句话伤人",
    "topic": "表达",
    "difficulty": "进阶",
    "story": "你觉得朋友画得不像，怎样说更适合？",
    "answers": [
      "你画得太差了",
      "眼睛很有神，鼻子可以再观察一下",
      "我不说原因只笑"
    ],
    "correct": 1,
    "explain": "好的反馈既诚实又具体，还尽量保护别人的感受。"
  },
  {
    "title": "万能答案",
    "topic": "反例",
    "difficulty": "进阶",
    "story": "有人说“所有戴眼镜的人都爱看书”。哪个问题最能检查这句话？",
    "answers": [
      "眼镜有几种颜色",
      "能找到戴眼镜但不爱看书的人吗",
      "书有多厚"
    ],
    "correct": 1,
    "explain": "“所有”这样的词很强，一个反例就能推翻它。"
  },
  {
    "title": "借玩具",
    "topic": "责任",
    "difficulty": "进阶",
    "story": "你借了朋友的玩具，结果不小心弄坏了。最负责任的做法是？",
    "answers": [
      "藏起来不说",
      "怪玩具太脆",
      "说明情况并商量补救"
    ],
    "correct": 2,
    "explain": "负责不是永远不犯错，而是犯错后愿意面对和修复。"
  },
  {
    "title": "比赛输了",
    "topic": "归因",
    "difficulty": "进阶",
    "story": "球队输了，小楠说：“都怪守门员。”更好的分析是？",
    "answers": [
      "一起复盘传球、防守和配合",
      "只看最后一个失误",
      "以后不让守门员玩"
    ],
    "correct": 0,
    "explain": "复杂结果通常有多个原因。只怪一个人，容易错过真正能改进的地方。"
  },
  {
    "title": "免费礼物",
    "topic": "选择",
    "difficulty": "进阶",
    "story": "游戏弹出“免费领皮肤”，但要填家长手机号。你该怎么做？",
    "answers": [
      "马上填，反正免费",
      "先问家长再决定",
      "填同学手机号"
    ],
    "correct": 1,
    "explain": "免费不代表没有代价。涉及隐私信息时，要和可信任的大人确认。"
  },
  {
    "title": "两个好办法",
    "topic": "权衡",
    "difficulty": "挑战",
    "story": "周末想练球，也想帮奶奶买菜。两个都重要，你怎么决定？",
    "answers": [
      "安排时间，先做更有时间限制的事",
      "只做自己想做的",
      "什么都不做"
    ],
    "correct": 0,
    "explain": "权衡不是谁赢谁输，而是看重要性、紧急性和可安排性。"
  },
  {
    "title": "看见一半",
    "topic": "观察",
    "difficulty": "挑战",
    "story": "你只看到小文推了小强一下，就判断小文欺负人。还缺什么？",
    "answers": [
      "事情前后发生了什么",
      "小文的鞋子颜色",
      "教室有几盏灯"
    ],
    "correct": 0,
    "explain": "只看片段容易误判。完整背景能帮助我们更接近事实。"
  },
  {
    "title": "机器人朋友",
    "topic": "伦理",
    "difficulty": "挑战",
    "story": "机器人可以帮你写作文。怎样使用更合适？",
    "answers": [
      "让它全写并说是自己写的",
      "请它帮你提建议，自己完成",
      "再也不用学习写作"
    ],
    "correct": 1,
    "explain": "工具可以帮忙，但学习的核心仍是自己的理解、表达和诚实。"
  },
  {
    "title": "最响的声音",
    "topic": "倾听",
    "difficulty": "挑战",
    "story": "讨论时，一个同学说话最大声，所以大家都听他。这样一定好吗？",
    "answers": [
      "还要听安静同学的理由",
      "声音大就更有道理",
      "谁大声谁决定"
    ],
    "correct": 0,
    "explain": "好想法不一定最大声。公平讨论要给不同声音机会。"
  },
  {
    "title": "奇怪的地图",
    "topic": "视角",
    "difficulty": "挑战",
    "story": "地图上你的家在中心。小艾说：“世界就是围着我家转。”哪里不对？",
    "answers": [
      "地图中心是画地图的人安排的",
      "她家一定是地球中心",
      "地图没有用"
    ],
    "correct": 0,
    "explain": "同一件事从不同视角看，会有不同中心。视角不是事实本身。"
  },
  {
    "title": "猜数字",
    "topic": "策略",
    "difficulty": "挑战",
    "story": "1 到 100 猜一个数，每次告诉你大了还是小了。最聪明的第一猜通常是？",
    "answers": [
      "1",
      "50",
      "自己生日"
    ],
    "correct": 1,
    "explain": "从中间猜可以最快缩小范围，这叫二分思路。"
  },
  {
    "title": "善意的谎话",
    "topic": "价值",
    "difficulty": "挑战",
    "story": "朋友表演前很紧张，问你：“我一定不会失败吧？”你最好怎么说？",
    "answers": [
      "你绝对不会有任何错误",
      "你准备得很认真，我会支持你",
      "你可能很糟糕"
    ],
    "correct": 1,
    "explain": "鼓励可以真实又温暖。过度保证不一定负责，打击也没有帮助。"
  },
  {
    "title": "最快路线",
    "topic": "条件",
    "difficulty": "挑战",
    "story": "导航说 A 路最近，但正在修路。选择路线时还要看什么？",
    "answers": [
      "距离、路况和安全",
      "只看最短距离",
      "闭眼随便走"
    ],
    "correct": 0,
    "explain": "好决策要看多个条件。最短不一定最快，也不一定最安全。"
  },
  {
    "title": "谁更需要",
    "topic": "公平",
    "difficulty": "挑战",
    "story": "图书角只有一本新书。小安先排队，小米明天课堂上必须分享这本书。怎样讨论更好？",
    "answers": [
      "只按谁喊得响",
      "把书藏起来",
      "说明规则，也考虑特殊需要"
    ],
    "correct": 2,
    "explain": "公平有时是同样规则，有时也要考虑具体需要。关键是公开、可解释。"
  },
  {
    "title": "完美计划",
    "topic": "反思",
    "difficulty": "挑战",
    "story": "你做了详细计划，但第一天就没完成。最有用的想法是？",
    "answers": [
      "找出卡住的原因并调整计划",
      "我永远做不到",
      "把计划撕掉"
    ],
    "correct": 0,
    "explain": "计划不是用来证明自己完美，而是用来帮助自己不断调整。"
  },
  {
    "title": "同一个词",
    "topic": "概念",
    "difficulty": "高手",
    "story": "同学说“自由就是想干什么干什么”。还需要补充什么？",
    "answers": [
      "自由就是不用负责",
      "自由只属于自己",
      "不伤害别人，也遵守必要规则"
    ],
    "correct": 2,
    "explain": "很多重要概念都有边界。自由常常和责任一起出现。"
  },
  {
    "title": "看不见的成本",
    "topic": "经济",
    "difficulty": "高手",
    "story": "你用零花钱买盲盒，就不能买想要的书。这说明什么？",
    "answers": [
      "钱会自己变多",
      "盲盒永远最好",
      "选择一样东西会放弃另一些可能"
    ],
    "correct": 2,
    "explain": "每个选择都有机会成本，也就是被放弃的其他选择。"
  },
  {
    "title": "一次成功",
    "topic": "概率",
    "difficulty": "高手",
    "story": "小航第一次投篮就进了，说自己肯定每次都能进。你怎么看？",
    "answers": [
      "他以后百发百中",
      "不用再练",
      "一次成功不能代表每次成功"
    ],
    "correct": 2,
    "explain": "少量经历不能轻易推出稳定结论。需要更多尝试和数据。"
  },
  {
    "title": "改变想法",
    "topic": "成长",
    "difficulty": "高手",
    "story": "你原来支持 A，听到新证据后觉得 B 更合理。改变想法丢脸吗？",
    "answers": [
      "丢脸，必须坚持原答案",
      "谁变想法谁输了",
      "不丢脸，这是根据证据更新判断"
    ],
    "correct": 2,
    "explain": "愿意被好证据说服，是成熟的思考能力。"
  },
  {
    "title": "最后的侦探题",
    "topic": "综合",
    "difficulty": "高手",
    "story": "一个问题很复杂，大家都有不同意见。最像思辨侦探的做法是？",
    "answers": [
      "马上选一个最顺耳的答案",
      "只听和自己一样的人",
      "先问清概念、证据、原因和影响"
    ],
    "correct": 2,
    "explain": "复杂问题可以拆开：词是什么意思？证据是什么？为什么发生？会影响谁？"
  },
  {
    "title": "只听一边",
    "topic": "公平",
    "difficulty": "高手",
    "story": "两个同学吵架，你只听了其中一个人的说法。下一步更合理的是？",
    "answers": [
      "听听另一边和旁观者",
      "马上判另一个错",
      "谁哭谁有理"
    ],
    "correct": 0,
    "explain": "公平判断需要多方信息。只听一边，很容易被不完整的故事带偏。"
  },
  {
    "title": "漂亮包装",
    "topic": "消费",
    "difficulty": "高手",
    "story": "一盒彩笔包装很漂亮，但试色一般。买不买主要看什么？",
    "answers": [
      "外壳越亮越好",
      "颜色、手感和实际需要",
      "别人买我也买"
    ],
    "correct": 1,
    "explain": "包装会影响第一印象，但真正有用的是功能和需求是否匹配。"
  },
  {
    "title": "换位座位",
    "topic": "同理",
    "difficulty": "高手",
    "story": "你坐前排很开心，后排同学看不清黑板。怎么想更好？",
    "answers": [
      "只管自己舒服",
      "和老师讨论轮换或调整",
      "让他忍着"
    ],
    "correct": 1,
    "explain": "同理心不是放弃自己，而是把别人的困难也放进方案里。"
  },
  {
    "title": "秘密基地",
    "topic": "规则",
    "difficulty": "高手",
    "story": "几个同学建了秘密基地，规定“不许新同学加入”。这条规则需要检查什么？",
    "answers": [
      "名字够不够酷",
      "是否排挤别人",
      "门口要不要画星星"
    ],
    "correct": 1,
    "explain": "规则不只看方便不方便，也要看它是否尊重别人。"
  },
  {
    "title": "错题本",
    "topic": "学习",
    "difficulty": "高手",
    "story": "错题本越来越厚，小泽觉得很丢脸。你会怎么劝？",
    "answers": [
      "错题是发现漏洞的地图",
      "有错题说明没救了",
      "把错题本扔掉"
    ],
    "correct": 0,
    "explain": "错误能指出哪里需要练习。能看见问题，才有机会改进。"
  },
  {
    "title": "谁更勇敢",
    "topic": "概念",
    "difficulty": "高手",
    "story": "有人说“敢做危险的事才勇敢”。你觉得真正的勇敢还可以是什么？",
    "answers": [
      "害怕时仍做正确的事",
      "知道危险还乱来",
      "永远不害怕"
    ],
    "correct": 0,
    "explain": "勇敢不是没有害怕，也不是冒险逞强，而是面对困难仍选择负责。"
  },
  {
    "title": "神秘统计",
    "topic": "数据",
    "difficulty": "高手",
    "story": "小广告说“90%孩子喜欢”。你最想问什么？",
    "answers": [
      "调查了多少人、怎么调查",
      "海报用了什么字体",
      "是不是红色包装"
    ],
    "correct": 0,
    "explain": "数据要看来源、样本和方法。数字大不代表一定可靠。"
  },
  {
    "title": "生日礼物",
    "topic": "选择",
    "difficulty": "高手",
    "story": "朋友送了你不喜欢的礼物。你怎么做更合适？",
    "answers": [
      "当面嫌弃",
      "立刻转送给别人并告诉他",
      "感谢心意，礼貌表达"
    ],
    "correct": 2,
    "explain": "礼物有物品价值，也有心意价值。表达真实时也要照顾关系。"
  },
  {
    "title": "传言升级",
    "topic": "信息",
    "difficulty": "高手",
    "story": "有人说“听说小彤作弊”。没有证据时，你最好？",
    "answers": [
      "继续传播",
      "给她取外号",
      "停止传播并提醒要有证据"
    ],
    "correct": 2,
    "explain": "未经证实的传言可能伤害别人。思辨也包括对话语负责。"
  },
  {
    "title": "安静的贡献",
    "topic": "合作",
    "difficulty": "高手",
    "story": "小组展示时，发言的人被表扬，查资料的人没人提。更公平的是？",
    "answers": [
      "说明每个人的贡献",
      "只表扬上台的人",
      "资料不算贡献"
    ],
    "correct": 0,
    "explain": "合作成果常由很多看得见和看不见的努力组成。"
  },
  {
    "title": "最贵的球鞋",
    "topic": "判断",
    "difficulty": "高手",
    "story": "有人说穿最贵球鞋就会打球最强。你怎么看？",
    "answers": [
      "鞋贵就一定赢",
      "装备有帮助，但训练更关键",
      "便宜鞋不能运动"
    ],
    "correct": 1,
    "explain": "工具能影响表现，但不能替代能力、练习和配合。"
  },
  {
    "title": "路边小猫",
    "topic": "行动",
    "difficulty": "高手",
    "story": "你看到路边有受伤的小猫。最安全负责的做法是？",
    "answers": [
      "独自抱回家",
      "用石头吓它",
      "找家长或附近大人帮忙"
    ],
    "correct": 2,
    "explain": "善良也需要方法。遇到可能有风险的情况，找可靠大人更安全。"
  },
  {
    "title": "两个解释",
    "topic": "推理",
    "difficulty": "高手",
    "story": "教室地上有一滩水，有人说一定是值日生没拖干净。你发现今天很多同学带了湿雨伞。该怎么办？",
    "answers": [
      "寻找更多线索再判断",
      "先别急着怪人",
      "只凭第一感觉下结论"
    ],
    "correct": 0,
    "explain": "一个现象可能有好几个原因。先找更多线索，才能减少误会。"
  },
  {
    "title": "不一样的公平",
    "topic": "公平",
    "difficulty": "高手",
    "story": "体育课跑步，有同学脚受伤。让所有人跑同样距离一定公平吗？",
    "answers": [
      "一定公平",
      "不一定，要看身体情况",
      "受伤也必须一样"
    ],
    "correct": 1,
    "explain": "有时公平不是完全一样，而是让每个人在合理条件下参与。"
  },
  {
    "title": "夸张标题",
    "topic": "媒体",
    "difficulty": "高手",
    "story": "视频标题写“看完震惊一整年”，你应该？",
    "answers": [
      "标题夸张就一定重要",
      "立刻相信",
      "先看内容和来源"
    ],
    "correct": 2,
    "explain": "夸张标题常为了吸引点击。判断内容要回到证据和来源。"
  },
  {
    "title": "零食分享",
    "topic": "协商",
    "difficulty": "高手",
    "story": "你只有三块饼干，四个朋友都想吃。比较好的办法是？",
    "answers": [
      "偷偷给最熟的人",
      "谁抢到算谁的",
      "说明数量，一起商量分法"
    ],
    "correct": 2,
    "explain": "资源不够时，公开信息和一起商量能减少误会。"
  },
  {
    "title": "忘带作业",
    "topic": "责任",
    "difficulty": "高手",
    "story": "你忘带作业，朋友愿意把他的借你抄。你该怎么做？",
    "answers": [
      "抄完就好",
      "说是老师弄丢了",
      "承认忘带并补交"
    ],
    "correct": 2,
    "explain": "负责任的选择通常不最轻松，但能保护诚实和信任。"
  },
  {
    "title": "小队队长",
    "topic": "领导",
    "difficulty": "高手",
    "story": "当队长时，你最应该做什么？",
    "answers": [
      "让所有人只听你的",
      "把轻松任务留给自己",
      "分工、倾听并推动完成"
    ],
    "correct": 2,
    "explain": "领导不是命令别人，而是帮助团队更好合作。"
  },
  {
    "title": "反向证明",
    "topic": "反例",
    "difficulty": "高手",
    "story": "有人说“玩游戏的人学习都不好”。怎样检查这句话？",
    "answers": [
      "问游戏封面颜色",
      "只看一个沉迷的人",
      "找到是否有爱玩游戏又会安排时间，学习也很好的人"
    ],
    "correct": 2,
    "explain": "绝对化说法要找反例，也要注意不能用一个例子代表全部。"
  },
  {
    "title": "班级彩笔",
    "topic": "公共物",
    "difficulty": "高手",
    "story": "班级有一盒彩笔，大家用完常常不盖笔帽，结果很多颜色干掉了。你会建议？",
    "answers": [
      "谁拿到谁带走",
      "再也不准备彩笔",
      "制定使用后盖好、放回原处的规则"
    ],
    "correct": 2,
    "explain": "公共物需要大家一起维护。规则越清楚，越不容易浪费。"
  },
  {
    "title": "第一印象",
    "topic": "偏见",
    "difficulty": "高手",
    "story": "新同学很少说话，有人说他“不友好”。你怎么看？",
    "answers": [
      "沉默就一定坏",
      "不用认识他",
      "可能只是害羞或还不熟"
    ],
    "correct": 2,
    "explain": "第一印象可能不完整。给别人一点时间，也给自己更多信息。"
  },
  {
    "title": "画面之外",
    "topic": "观察",
    "difficulty": "高手",
    "story": "照片里小明在笑。能确定他当时很开心吗？",
    "answers": [
      "笑就一定开心",
      "不能，还要看背景和本人感受",
      "照片不会骗人"
    ],
    "correct": 1,
    "explain": "照片记录的是一瞬间，不一定能说明全部情绪和背景。"
  },
  {
    "title": "不懂就问",
    "topic": "学习",
    "difficulty": "高手",
    "story": "课堂上你没听懂，但怕别人笑。更好的想法是？",
    "answers": [
      "提问是学习的一部分",
      "装懂最安全",
      "以后都不听"
    ],
    "correct": 0,
    "explain": "不知道并不可怕。把不懂说出来，常常是进步的开始。"
  },
  {
    "title": "快速道歉",
    "topic": "关系",
    "difficulty": "高手",
    "story": "你撞到别人后说了“对不起”，但他还疼。道歉够了吗？",
    "answers": [
      "还要关心情况并补救",
      "说过就没事",
      "怪他站那里"
    ],
    "correct": 0,
    "explain": "道歉是开始，关心和补救能让责任更完整。"
  },
  {
    "title": "共同目标",
    "topic": "合作",
    "difficulty": "高手",
    "story": "小组里有人想画海报，有人想做模型。怎么推进？",
    "answers": [
      "先明确共同目标和时间",
      "各做各的互不管",
      "吵到谁赢"
    ],
    "correct": 0,
    "explain": "合作遇到分歧时，先回到目标，再安排方案。"
  },
  {
    "title": "看起来简单",
    "topic": "复杂性",
    "difficulty": "高手",
    "story": "有人说“垃圾分类就是多放几个桶”。还要考虑什么？",
    "answers": [
      "桶越多越好",
      "不用教大家",
      "标识、习惯、清运和监督"
    ],
    "correct": 2,
    "explain": "真实问题常有很多环节。只看到表面，方案可能不够用。"
  },
  {
    "title": "幸运手环",
    "topic": "因果",
    "difficulty": "高手",
    "story": "你戴手环赢了比赛，没戴时输了。能说明手环带来胜利吗？",
    "answers": [
      "不能，还要看训练和对手",
      "一定是手环",
      "以后只买手环"
    ],
    "correct": 0,
    "explain": "胜负由许多因素影响。先后关系不能直接当因果。"
  },
  {
    "title": "换一种问法",
    "topic": "提问",
    "difficulty": "高手",
    "story": "“你为什么总是这么慢？”换成哪句更利于解决问题？",
    "answers": [
      "你卡在哪一步了",
      "你就是不行",
      "大家都等你"
    ],
    "correct": 0,
    "explain": "好问题能找到原因，坏问题常让人防备。"
  },
  {
    "title": "沉没成本",
    "topic": "选择",
    "difficulty": "高手",
    "story": "你看了一半电影很无聊，但票已经买了。还必须看完吗？",
    "answers": [
      "可以考虑剩下时间是否更有价值",
      "花了钱就必须忍完",
      "永远不能改变计划"
    ],
    "correct": 0,
    "explain": "已经花掉的钱和时间回不来，后续选择要看接下来是否值得。"
  },
  {
    "title": "谁来决定",
    "topic": "民主",
    "difficulty": "高手",
    "story": "班级要布置图书角，老师让大家提方案。好的流程是？",
    "answers": [
      "只让班长决定",
      "收集意见、比较优缺点再决定",
      "谁先说谁赢"
    ],
    "correct": 1,
    "explain": "公共决定要让相关的人表达，并说明为什么这样选。"
  },
  {
    "title": "笑话边界",
    "topic": "尊重",
    "difficulty": "高手",
    "story": "一个笑话让某位同学难过。你该怎么判断这个笑话？",
    "answers": [
      "好笑也要看是否伤人",
      "有人笑就没问题",
      "难过的人太小气"
    ],
    "correct": 0,
    "explain": "幽默不该以伤害别人为代价。感受也是重要信息。"
  },
  {
    "title": "时间预算",
    "topic": "计划",
    "difficulty": "高手",
    "story": "你有 40 分钟，要写作业、收书包、洗漱。最先做什么？",
    "answers": [
      "随便刷视频",
      "估计每件事用时并排序",
      "只做最有趣的"
    ],
    "correct": 1,
    "explain": "时间也是资源。先估算和排序，能减少慌乱。"
  },
  {
    "title": "颜色偏好",
    "topic": "观点",
    "difficulty": "高手",
    "story": "你喜欢蓝色，朋友喜欢黄色。谁是对的？",
    "answers": [
      "我喜欢的才对",
      "多数人喜欢就对",
      "偏好可以不同，不必分对错"
    ],
    "correct": 2,
    "explain": "事实问题有真假，偏好问题常可以并存。分清两者很重要。"
  },
  {
    "title": "地图和现实",
    "topic": "模型",
    "difficulty": "高手",
    "story": "地铁图把线路画直了，现实轨道也一定很直吗？",
    "answers": [
      "一定完全一样",
      "地图没有任何价值",
      "不一定，地图是简化模型"
    ],
    "correct": 2,
    "explain": "模型会简化现实，方便理解，但不能把模型当成全部现实。"
  },
  {
    "title": "被打断时",
    "topic": "沟通",
    "difficulty": "高手",
    "story": "你说话总被打断。怎样表达更清楚？",
    "answers": [
      "大喊让大家闭嘴",
      "再也不说",
      "请让我先把这句说完"
    ],
    "correct": 2,
    "explain": "清楚表达边界，比攻击或沉默更有助于沟通。"
  },
  {
    "title": "安全密码",
    "topic": "网络",
    "difficulty": "高手",
    "story": "好友问你游戏账号密码，说帮你升级。你应该？",
    "answers": [
      "马上发给他",
      "发一半密码",
      "不分享密码，并告诉家长"
    ],
    "correct": 2,
    "explain": "密码是重要隐私。真正的朋友也不该索要你的账号密码。"
  },
  {
    "title": "一个人的错",
    "topic": "系统",
    "difficulty": "高手",
    "story": "图书总放错架。只批评一个值日生够吗？",
    "answers": [
      "够，找个人骂",
      "还要看标签和归还流程",
      "把书全锁起来"
    ],
    "correct": 1,
    "explain": "重复出现的问题常和流程有关。改善系统比只责怪个人更有效。"
  },
  {
    "title": "太容易相信",
    "topic": "怀疑",
    "difficulty": "高手",
    "story": "怀疑是不是代表不信任别人？",
    "answers": [
      "怀疑就是坏人",
      "什么都不能信",
      "合理怀疑是认真查证"
    ],
    "correct": 2,
    "explain": "健康的怀疑不是攻击，而是让判断更可靠。"
  },
  {
    "title": "不同答案",
    "topic": "开放题",
    "difficulty": "高手",
    "story": "语文题问“你喜欢哪个角色”。同学答案和你不同，说明？",
    "answers": [
      "只有我的答案对",
      "不同就是没读书",
      "理由充分就可以不同"
    ],
    "correct": 2,
    "explain": "开放题重在理由。不同观点可以通过证据和解释来交流。"
  },
  {
    "title": "迟到的说明",
    "topic": "责任",
    "difficulty": "高手",
    "story": "小明约好8点到学校排练，9点才到。他说路上堵车。判断这是原因还是借口，最好看什么？",
    "answers": [
      "是否真实、是否提前说明、之后是否补救",
      "他说话声音大不大",
      "今天衣服颜色好不好看"
    ],
    "correct": 0,
    "explain": "真正的原因能说明发生了什么；负责任的人还会提前告知，并想办法补救影响。"
  },
  {
    "title": "好心建议",
    "topic": "边界",
    "difficulty": "高手",
    "story": "看到朋友的发型乱七八糟，你该怎么做？",
    "answers": [
      "当众大笑",
      "拍照发群里",
      "悄悄告诉并给他选择"
    ],
    "correct": 2,
    "explain": "提醒别人时，保护对方的面子和选择权很重要。"
  },
  {
    "title": "分数之外",
    "topic": "评价",
    "difficulty": "高手",
    "story": "一个同学分数高，但常嘲笑别人。评价他时还要看什么？",
    "answers": [
      "品格和与人相处",
      "只看分数",
      "成绩好就都对"
    ],
    "correct": 0,
    "explain": "人的优秀不只在成绩，也包括责任、善意和合作能力。"
  },
  {
    "title": "新规则",
    "topic": "规则",
    "difficulty": "高手",
    "story": "学校新规不许课间奔跑。你想反对，最好怎么做？",
    "answers": [
      "了解原因并提出替代方案",
      "直接破坏规则",
      "只说我不喜欢"
    ],
    "correct": 0,
    "explain": "质疑规则可以，但最好理解目的，并提出更好的办法。"
  },
  {
    "title": "证据强弱",
    "topic": "证据",
    "difficulty": "高手",
    "story": "“我梦见会下雨”和“天气预报说降雨概率80%”，哪个证据更强？",
    "answers": [
      "天气预报",
      "梦",
      "一样强"
    ],
    "correct": 0,
    "explain": "证据有强弱。可靠方法和数据通常比个人梦境更可信。"
  },
  {
    "title": "学习搭子",
    "topic": "合作",
    "difficulty": "高手",
    "story": "同伴总让你讲题，却从不自己尝试。你可以？",
    "answers": [
      "先请他讲思路，再一起看",
      "直接替他写",
      "再也不理他"
    ],
    "correct": 0,
    "explain": "帮助别人也要帮助他学会思考，而不是替他完成。"
  },
  {
    "title": "情绪信号",
    "topic": "情绪",
    "difficulty": "高手",
    "story": "你很生气，想马上发一条很冲的消息。更好的做法是？",
    "answers": [
      "越气越要立刻发",
      "先停一会儿再决定",
      "发完再说"
    ],
    "correct": 1,
    "explain": "情绪是真实信号，但行动可以延迟。停一停能减少后悔。"
  },
  {
    "title": "太绝对了",
    "topic": "语言",
    "difficulty": "高手",
    "story": "“你每次都迟到！”这句话可能有什么问题？",
    "answers": [
      "一定完全准确",
      "越绝对越公平",
      "可能夸大了事实"
    ],
    "correct": 2,
    "explain": "绝对词容易让讨论变成攻击。具体事实更利于解决问题。"
  },
  {
    "title": "选班徽",
    "topic": "设计",
    "difficulty": "高手",
    "story": "班徽方案很漂亮，但印出来看不清。评选时该怎么判断？",
    "answers": [
      "平衡好看与实际使用效果",
      "只看屏幕上漂亮",
      "谁画的就选谁"
    ],
    "correct": 0,
    "explain": "设计既要好看，也要在真实使用时清楚、方便。"
  },
  {
    "title": "小概率",
    "topic": "概率",
    "difficulty": "高手",
    "story": "抽奖中奖概率 1%。买 100 次一定中奖吗？",
    "answers": [
      "一定中奖",
      "不一定，只是机会变多",
      "第一次必中奖"
    ],
    "correct": 1,
    "explain": "概率不是保证。次数越多机会可能增加，但结果仍不确定。"
  },
  {
    "title": "谁的信息",
    "topic": "隐私",
    "difficulty": "高手",
    "story": "你拍到朋友出丑的视频，想发到群里。应该先？",
    "answers": [
      "征得朋友同意",
      "立刻发",
      "加个搞笑标题"
    ],
    "correct": 0,
    "explain": "别人的影像也属于隐私。分享前要尊重对方意愿。"
  },
  {
    "title": "反对也友好",
    "topic": "讨论",
    "difficulty": "高手",
    "story": "你不同意同学观点，哪句更适合？",
    "answers": [
      "我有另一个理由，可以说说吗",
      "你太笨了",
      "你的想法没价值"
    ],
    "correct": 0,
    "explain": "反对观点不等于攻击人。好的讨论把人和观点分开。"
  },
  {
    "title": "看见结果",
    "topic": "幸存偏差",
    "difficulty": "高手",
    "story": "你只看到成功的人说“我从不做计划”。能证明计划没用吗？",
    "answers": [
      "能，计划没用",
      "不能，还要看失败的人和更多情况",
      "成功的人永远对"
    ],
    "correct": 1,
    "explain": "只看成功样本会漏掉很多信息。判断要看更完整的数据。"
  },
  {
    "title": "热心帮忙",
    "topic": "尊重",
    "difficulty": "高手",
    "story": "你想帮同学整理书桌，但他不在。应该？",
    "answers": [
      "直接翻他的东西",
      "先征得同意",
      "把不喜欢的扔掉"
    ],
    "correct": 1,
    "explain": "好心也要尊重边界。别人的物品需要得到允许再动。"
  },
  {
    "title": "团队失误",
    "topic": "复盘",
    "difficulty": "高手",
    "story": "演出忘词了。复盘时最有用的是？",
    "answers": [
      "找原因和下次提醒办法",
      "只说谁最差",
      "以后不演了"
    ],
    "correct": 0,
    "explain": "复盘的目的不是羞辱，而是让下一次更好。"
  },
  {
    "title": "真假专家",
    "topic": "权威",
    "difficulty": "高手",
    "story": "一个人自称专家，推荐神奇药水。你该看什么？",
    "answers": [
      "他说话很自信",
      "资质、证据和正规来源",
      "瓶子很亮"
    ],
    "correct": 1,
    "explain": "权威也需要验证。真正可靠的建议应有证据和透明来源。"
  },
  {
    "title": "爱的方式",
    "topic": "关系",
    "difficulty": "高手",
    "story": "家长让你少玩手机，你觉得烦。还可能是什么原因？",
    "answers": [
      "他们担心健康和时间",
      "他们一定讨厌你",
      "手机是唯一重要的事"
    ],
    "correct": 0,
    "explain": "理解对方动机，不代表你必须完全同意，但能让沟通更好。"
  },
  {
    "title": "环境选择",
    "topic": "公共",
    "difficulty": "高手",
    "story": "野餐后垃圾袋满了，垃圾桶很远。你该？",
    "answers": [
      "藏在草丛",
      "留给别人收",
      "带到合适地点再丢"
    ],
    "correct": 2,
    "explain": "公共环境靠每个人的小选择维护。方便不能成为破坏的理由。"
  },
  {
    "title": "过度概括",
    "topic": "逻辑",
    "difficulty": "高手",
    "story": "一只狗冲你叫，你说“所有狗都凶”。问题在哪里？",
    "answers": [
      "观察太多了",
      "用一个例子概括全部",
      "说得太温柔"
    ],
    "correct": 1,
    "explain": "从少数例子推出全部，很可能过度概括。"
  },
  {
    "title": "可逆决定",
    "topic": "决策",
    "difficulty": "高手",
    "story": "选午餐和选兴趣班，哪个通常更需要慎重？",
    "answers": [
      "午餐，因为马上吃",
      "兴趣班，因为影响更久",
      "都不用想"
    ],
    "correct": 1,
    "explain": "影响时间更长、改变成本更高的决定，通常需要更多思考。"
  },
  {
    "title": "声音证据",
    "topic": "证据",
    "difficulty": "高手",
    "story": "你听见隔壁有响声，就说有人摔倒了。还可能是什么？",
    "answers": [
      "只能是摔倒",
      "书掉了、椅子动了等多种情况",
      "一定是地震"
    ],
    "correct": 1,
    "explain": "一个线索可对应多个解释。要继续观察或询问。"
  },
  {
    "title": "真正的节省",
    "topic": "消费",
    "difficulty": "高手",
    "story": "买一送一很划算，但你根本用不完。还划算吗？",
    "answers": [
      "一定划算",
      "不一定，用不上也是浪费",
      "越多越好"
    ],
    "correct": 1,
    "explain": "便宜不是唯一标准。需要、质量和是否浪费都要考虑。"
  },
  {
    "title": "安慰朋友",
    "topic": "同理",
    "difficulty": "高手",
    "story": "朋友比赛输了很难过。哪句更好？",
    "answers": [
      "我知道你很失望，要不要聊聊",
      "这有什么好哭的",
      "你就是不行"
    ],
    "correct": 0,
    "explain": "安慰先承认感受，再陪伴或帮助。急着否定感受常没效果。"
  },
  {
    "title": "长期目标",
    "topic": "自控",
    "difficulty": "高手",
    "story": "你想学会游泳，但练习很累。思辨地看，这是？",
    "answers": [
      "累就说明不值得",
      "短期辛苦换长期能力",
      "只想不练也能会"
    ],
    "correct": 1,
    "explain": "很多重要能力需要延迟满足。短期感受和长期目标都要看。"
  },
  {
    "title": "谁被影响",
    "topic": "影响",
    "difficulty": "高手",
    "story": "你在楼道奔跑，觉得只是自己的事。还应想到？",
    "answers": [
      "和别人无关",
      "可能撞到别人或影响秩序",
      "跑得快就没事"
    ],
    "correct": 1,
    "explain": "行动会影响周围的人。判断时要看影响范围。"
  },
  {
    "title": "提早下结论",
    "topic": "推理",
    "difficulty": "高手",
    "story": "看到同学没回消息，你觉得他讨厌你。还可能？",
    "answers": [
      "只有讨厌一种可能",
      "他在忙、没看到或手机没电",
      "必须立刻质问"
    ],
    "correct": 1,
    "explain": "人的大脑容易补故事。先保留多种解释，可以少很多误会。"
  },
  {
    "title": "奖励设计",
    "topic": "规则",
    "difficulty": "高手",
    "story": "班级只奖励成绩最好的人，可能忽略什么？",
    "answers": [
      "成绩就是全部",
      "认真、进步和帮助别人",
      "成绩暂时落后的人都不努力"
    ],
    "correct": 1,
    "explain": "奖励什么，就会鼓励大家重视什么。好的规则也应该看见努力、进步和互相帮助。"
  },
  {
    "title": "好朋友提醒",
    "topic": "诚实",
    "difficulty": "高手",
    "story": "朋友作业明显抄错了答案。你怎么做？",
    "answers": [
      "假装没看见",
      "提醒他检查思路",
      "嘲笑他"
    ],
    "correct": 1,
    "explain": "诚实的提醒可以友好而具体，目的是帮对方变好。"
  },
  {
    "title": "解释和借鉴",
    "topic": "创作",
    "difficulty": "高手",
    "story": "你喜欢别人的画风，想学着画。怎么更合适？",
    "answers": [
      "完全照抄并署自己名",
      "学习方法并加入自己的想法",
      "说原作者不重要"
    ],
    "correct": 1,
    "explain": "借鉴要尊重原创。学习技巧可以，抄袭和冒名不可以。"
  },
  {
    "title": "证据更新",
    "topic": "科学",
    "difficulty": "高手",
    "story": "科学家改变了以前的说法，是不是科学不可靠？",
    "answers": [
      "是，永远不能改",
      "谁先说谁对",
      "不一定，可能是新证据让解释更准确"
    ],
    "correct": 2,
    "explain": "科学会根据新证据修正，这是追求更接近事实的方式。"
  },
  {
    "title": "最终选择",
    "topic": "综合",
    "difficulty": "高手",
    "story": "遇到难题时，哪套步骤最有帮助？",
    "answers": [
      "凭第一感觉马上定",
      "只问最像自己的人",
      "问清问题、找证据、想反例、看影响"
    ],
    "correct": 2,
    "explain": "思辨不是把事情想复杂，而是用清楚步骤减少误判。"
  }
];

const startScreen = document.querySelector("#start-screen");
const gameScreen = document.querySelector("#game-screen");
const finishScreen = document.querySelector("#finish-screen");
const startBtn = document.querySelector("#start-btn");
const continueBtn = document.querySelector("#continue-btn");
const homeBtn = document.querySelector("#home-btn");
const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");
const restartBtn = document.querySelector("#restart-btn");
const levelKicker = document.querySelector("#level-kicker");
const levelTitle = document.querySelector("#level-title");
const topicBadge = document.querySelector("#topic-badge");
const difficultyBadge = document.querySelector("#difficulty-badge");
const story = document.querySelector("#story");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackText = document.querySelector("#feedback-text");
const progressBar = document.querySelector("#progress-bar");
const scoreEl = document.querySelector("#score");
const finalScore = document.querySelector("#final-score");
const totalLevels = document.querySelector("#total-levels");
const finishCopy = document.querySelector("#finish-copy");

let current = 0;
let score = 0;
let solved = Array(levels.length).fill(false);
let selected = Array(levels.length).fill(null);

const saveKey = "thinking-detective-save-v2";

function normalizeProgress() {
  solved = Array.from({ length: levels.length }, (_, index) => Boolean(solved[index]));
  selected = Array.from({ length: levels.length }, (_, index) => selected[index] ?? null);
  score = solved.reduce((total, isSolved, index) => {
    return total + (isSolved && selected[index] === levels[index].correct ? 1 : 0);
  }, 0);
  current = Math.min(Math.max(current, 0), levels.length - 1);
}

function save() {
  normalizeProgress();
  localStorage.setItem(saveKey, JSON.stringify({ current, score, solved, selected }));
}

function load() {
  const raw = localStorage.getItem(saveKey);
  if (!raw) return false;

  try {
    const data = JSON.parse(raw);
    current = Math.min(data.current ?? 0, levels.length - 1);
    score = data.score ?? 0;
    solved = Array.isArray(data.solved) ? data.solved : solved;
    selected = Array.isArray(data.selected) ? data.selected : selected;
    normalizeProgress();
    return true;
  } catch {
    return false;
  }
}

function showScreen(screen) {
  [startScreen, gameScreen, finishScreen].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
}

function renderStart() {
  continueBtn.classList.toggle("hidden", !localStorage.getItem(saveKey));
  showScreen(startScreen);
}

function renderLevel() {
  const level = levels[current];
  levelKicker.textContent = `第 ${current + 1} / ${levels.length} 关`;
  levelTitle.textContent = level.title;
  topicBadge.textContent = level.topic;
  difficultyBadge.textContent = level.difficulty;
  story.textContent = level.story;
  scoreEl.textContent = score;
  progressBar.style.width = `${((current + 1) / levels.length) * 100}%`;
  prevBtn.disabled = current === 0;
  nextBtn.textContent = current === levels.length - 1 ? "完成挑战" : "下一关";
  nextBtn.disabled = !solved[current];
  feedback.classList.toggle("hidden", !solved[current]);

  if (solved[current]) {
    const pickedRight = selected[current] === level.correct;
    feedbackTitle.textContent = pickedRight ? "判断正确" : "再想一步";
    feedbackText.textContent = level.explain;
  }

  answers.innerHTML = "";
  level.answers.forEach((text, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.textContent = text;
    button.disabled = solved[current];

    if (solved[current]) {
      if (index === level.correct) button.classList.add("correct");
      if (index === selected[current] && index !== level.correct) button.classList.add("wrong");
    }

    button.addEventListener("click", () => chooseAnswer(index));
    answers.appendChild(button);
  });

  showScreen(gameScreen);
  save();
}

function chooseAnswer(index) {
  if (solved[current]) return;

  const level = levels[current];
  selected[current] = index;
  solved[current] = true;
  if (index === level.correct) score += 1;
  renderLevel();
}

function getTopicAdvice() {
  const wrongTopics = solved
    .map((isSolved, index) => (isSolved && selected[index] !== levels[index].correct ? levels[index].topic : null))
    .filter(Boolean);

  if (wrongTopics.length === 0) {
    return "错题很少，可以继续挑战更难的开放问题：先说观点，再说证据和理由。";
  }

  const topicCounts = wrongTopics.reduce((counts, topic) => {
    counts[topic] = (counts[topic] || 0) + 1;
    return counts;
  }, {});
  const mainTopic = Object.entries(topicCounts).sort((a, b) => b[1] - a[1])[0][0];
  const adviceMap = {
    证据: "错题多和证据有关。下次先问：我是真的知道，还是只是猜？",
    推理: "错题多和推理有关。遇到题目时，可以先想两个可能原因，再选最有证据的。",
    规则: "错题多和规则有关。多想一步：这个规则会鼓励什么，又会忽略谁？",
    公平: "错题多和公平有关。公平不总是完全一样，也要看谁受影响、谁有特殊需要。",
    同理: "错题多和同理有关。先停一下，想想对方可能遇到了什么困难。",
    概念: "错题多和概念有关。遇到自由、勇敢、责任这类词，先想清它的边界。",
    反例: "错题多和反例有关。看到‘所有、一定、都’这样的说法，就试着找反例。",
    信息: "错题多和信息判断有关。看到吓人或夸张的话，先查来源，再决定信不信。"
  };

  return adviceMap[mainTopic] || "错题比较集中在“" + mainTopic + "”。再挑战时，先找关键词，再问自己：证据是什么，还有没有别的可能？";
}

function finishGame() {
  const excellent = Math.ceil(levels.length * 0.86);
  const solid = Math.ceil(levels.length * 0.6);
  const advice = getTopicAdvice();
  finalScore.textContent = score;
  totalLevels.textContent = levels.length;
  if (score >= excellent) {
    finishCopy.textContent = "你很会从证据、规则和别人感受里找线索，已经是可靠的小侦探了。" + advice;
  } else if (score >= solid) {
    finishCopy.textContent = "你已经有不错的思辨力。" + advice;
  } else {
    finishCopy.textContent = "思考力就是练出来的。" + advice;
  }
  showScreen(finishScreen);
}

startBtn.addEventListener("click", () => {
  current = 0;
  score = 0;
  solved = Array(levels.length).fill(false);
  selected = Array(levels.length).fill(null);
  renderLevel();
});

continueBtn.addEventListener("click", () => {
  load();
  renderLevel();
});

homeBtn.addEventListener("click", renderStart);

prevBtn.addEventListener("click", () => {
  current = Math.max(0, current - 1);
  renderLevel();
});

nextBtn.addEventListener("click", () => {
  if (current === levels.length - 1) {
    finishGame();
    return;
  }
  current += 1;
  renderLevel();
});

restartBtn.addEventListener("click", () => {
  localStorage.removeItem(saveKey);
  current = 0;
  score = 0;
  solved = Array(levels.length).fill(false);
  selected = Array(levels.length).fill(null);
  renderLevel();
});

renderStart();
