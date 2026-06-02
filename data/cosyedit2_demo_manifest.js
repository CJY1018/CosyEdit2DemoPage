window.COSYEDIT2_DEMO_DATA = {
  "speechEdit": [
    {
      "language": "zh",
      "languageLabel": "Chinese",
      "task": "insertion",
      "taskLabel": "Insertion",
      "originalText": "防止因过快而过急而出现处置风险",
      "targetText": "防止因操作过快而过急而出现处置风险",
      "reference": {
        "label": "Original Speech (GT)",
        "path": "wavs/speech_edit/GroundTruth/zh/insertion/00004931-00000024.wav"
      },
      "note": "Note: The pronunciation of the character '急' involves a tone modification or mispronunciation. CosyEdit2 is able to preserve this detail in the edited speech.",
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/speech_edit/CosyEdit2/zh/insertion/00004931-00000024.wav" },
        { "model": "CosyVoice2",  "path": "wavs/speech_edit/CosyVoice2/zh/insertion/00004931-00000024.wav" },
        { "model": "Ming-UniAudio","path": "wavs/speech_edit/Ming-UniAudio/zh/insertion/00004931-00000024.wav" },
        { "model": "LEMAS-Edit",  "path": "wavs/speech_edit/LEMAS-Edit/zh/insertion/00004931-00000024.wav" },
        { "model": "VoiceCraft-X","path": "wavs/speech_edit/VoiceCraft-X/zh/insertion/00004931-00000024.wav" }
      ]
    },
    {
      "language": "zh",
      "languageLabel": "Chinese",
      "task": "deletion",
      "taskLabel": "Deletion",
      "originalText": "另外根据中央气象台的未来七天降雨预报",
      "targetText": "根据中央气象台的未来七天降雨预报",
      "reference": {
        "label": "Original Speech (GT)",
        "path": "wavs/speech_edit/GroundTruth/zh/deletion/00004648-00000033.wav"
      },
      "note": "Note: Two short audio click (or tapping sound) can be heard right at the moment the speaker says '未' and '七'. CosyEdit2 is able to preserve this detail in the edited speech.",
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/speech_edit/CosyEdit2/zh/deletion/00004648-00000033.wav" },
        { "model": "CosyVoice2",  "path": "wavs/speech_edit/CosyVoice2/zh/deletion/00004648-00000033.wav" },
        { "model": "Ming-UniAudio","path": "wavs/speech_edit/Ming-UniAudio/zh/deletion/00004648-00000033.wav" },
        { "model": "LEMAS-Edit",  "path": "wavs/speech_edit/LEMAS-Edit/zh/deletion/00004648-00000033.wav" },
        { "model": "VoiceCraft-X","path": "wavs/speech_edit/VoiceCraft-X/zh/deletion/00004648-00000033.wav" }
      ]
    },
    {
      "language": "zh",
      "languageLabel": "Chinese",
      "task": "substitution",
      "taskLabel": "Substitution",
      "originalText": "消费者更倾向于用衣服彰显自身的个性与独特",
      "targetText": "消费者更倾向于用配饰彰显自身的个性与独特",
      "reference": {
        "label": "Original Speech (GT)",
        "path": "wavs/speech_edit/GroundTruth/zh/substitution/00005112-00000034.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/speech_edit/CosyEdit2/zh/substitution/00005112-00000034.wav" },
        { "model": "CosyVoice2",  "path": "wavs/speech_edit/CosyVoice2/zh/substitution/00005112-00000034.wav" },
        { "model": "Ming-UniAudio","path": "wavs/speech_edit/Ming-UniAudio/zh/substitution/00005112-00000034.wav" },
        { "model": "LEMAS-Edit",  "path": "wavs/speech_edit/LEMAS-Edit/zh/substitution/00005112-00000034.wav" },
        { "model": "VoiceCraft-X","path": "wavs/speech_edit/VoiceCraft-X/zh/substitution/00005112-00000034.wav" }
      ]
    },
    {
      "language": "en",
      "languageLabel": "English",
      "task": "insertion",
      "taskLabel": "Insertion",
      "originalText": "One who performs conjurations is called a conjurer or conjuror",
      "targetText": "One who performs conjurations is commonly called a conjurer or conjuror",
      "reference": {
        "label": "Original Speech (GT)",
        "path": "wavs/speech_edit/GroundTruth/en/insertion/common_voice_en_21184954.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/speech_edit/CosyEdit2/en/insertion/common_voice_en_21184954.wav" },
        { "model": "CosyEdit",    "path": "wavs/speech_edit/CosyEdit/en/insertion/common_voice_en_21184954.wav" },
        { "model": "CosyVoice2",  "path": "wavs/speech_edit/CosyVoice2/en/insertion/common_voice_en_21184954.wav" },
        { "model": "Ming-UniAudio","path": "wavs/speech_edit/Ming-UniAudio/en/insertion/common_voice_en_21184954.wav" },
        { "model": "SSR-Speech",  "path": "wavs/speech_edit/SSR-Speech/en/insertion/common_voice_en_21184954.wav" },
        { "model": "VoiceCraft",  "path": "wavs/speech_edit/VoiceCraft/en/insertion/common_voice_en_21184954.wav" }
      ]
    },
    {
      "language": "en",
      "languageLabel": "English",
      "task": "deletion",
      "taskLabel": "Deletion",
      "originalText": "The stems of the tall glasses cracked and broke",
      "targetText": "The stems of the tall glasses",
      "reference": {
        "label": "Original Speech (GT)",
        "path": "wavs/speech_edit/GroundTruth/en/deletion/common_voice_en_17851231.wav"
      },
      "note": "Note: A short audio click (or tapping sound) can be heard right at the moment the speaker says 'stems'. CosyEdit2 is able to preserve this detail in the edited speech.",
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/speech_edit/CosyEdit2/en/deletion/common_voice_en_17851231.wav" },
        { "model": "CosyEdit",    "path": "wavs/speech_edit/CosyEdit/en/deletion/common_voice_en_17851231.wav" },
        { "model": "CosyVoice2",  "path": "wavs/speech_edit/CosyVoice2/en/deletion/common_voice_en_17851231.wav" },
        { "model": "Ming-UniAudio","path": "wavs/speech_edit/Ming-UniAudio/en/deletion/common_voice_en_17851231.wav" },
        { "model": "SSR-Speech",  "path": "wavs/speech_edit/SSR-Speech/en/deletion/common_voice_en_17851231.wav" },
        { "model": "VoiceCraft",  "path": "wavs/speech_edit/VoiceCraft/en/deletion/common_voice_en_17851231.wav" }
      ]
    },
    {
      "language": "en",
      "languageLabel": "English",
      "task": "substitution",
      "taskLabel": "Substitution",
      "originalText": "Women are selling grains in a stall in an urban environment",
      "targetText": "Women are selling grains in a stall in a city setting",
      "reference": {
        "label": "Original Speech (GT)",
        "path": "wavs/speech_edit/GroundTruth/en/substitution/common_voice_en_591530.wav"
      },
      "note": "Note: A short audio click (or tapping sound) can be heard right at the moment the speaker says 'selling'. CosyEdit2 is able to preserve this detail in the edited speech.",
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/speech_edit/CosyEdit2/en/substitution/common_voice_en_591530.wav" },
        { "model": "CosyEdit",    "path": "wavs/speech_edit/CosyEdit/en/substitution/common_voice_en_591530.wav" },
        { "model": "CosyVoice2",  "path": "wavs/speech_edit/CosyVoice2/en/substitution/common_voice_en_591530.wav" },
        { "model": "Ming-UniAudio","path": "wavs/speech_edit/Ming-UniAudio/en/substitution/common_voice_en_591530.wav" },
        { "model": "SSR-Speech",  "path": "wavs/speech_edit/SSR-Speech/en/substitution/common_voice_en_591530.wav" },
        { "model": "VoiceCraft",  "path": "wavs/speech_edit/VoiceCraft/en/substitution/common_voice_en_591530.wav" }
      ]
    }
  ],
  "zeroShotTts": [
    {
      "language": "zh",
      "languageLabel": "Chinese",
      "subset": "standard",
      "subsetLabel": "Standard",
      "promptText": "为了咨询、授权和索赔，他们需要出示保险公司的邮箱地址和国际电话号码。",
      "targetText": "科斯特洛先生说，当核能发电在经济上有可行性的时候，澳大利亚应当推进核电的使用。",
      "reference": {
        "label": "Prompt Speech (GT)",
        "path": "wavs/zero_shot_tts/Prompt_Wav/zh/standard/uttid_448.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/zero_shot_tts/CosyEdit2/zh/standard/uttid_448.wav" },
        { "model": "CosyEdit",    "path": "wavs/zero_shot_tts/CosyEdit/zh/standard/uttid_448.wav" },
        { "model": "CosyVoice2",  "path": "wavs/zero_shot_tts/CosyVoice2/zh/standard/uttid_448.wav" },
        { "model": "VoiceCraft-X","path": "wavs/zero_shot_tts/VoiceCraft-X/zh/standard/uttid_448.wav" }
      ]
    },
    {
      "language": "zh",
      "languageLabel": "Chinese",
      "subset": "hard",
      "subsetLabel": "Hard",
      "promptText": "最初主要专注于室内及城市照明。",
      "targetText": "氢 氦 锂 铍 硼 碳 氮 氧 氟 氖 钠 镁 铝 硅 磷 硫 氯 氩 钾 钙",
      "reference": {
        "label": "Prompt Speech (GT)",
        "path": "wavs/zero_shot_tts/Prompt_Wav/zh/hard/uttid_15.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/zero_shot_tts/CosyEdit2/zh/hard/uttid_15.wav" },
        { "model": "CosyEdit",    "path": "wavs/zero_shot_tts/CosyEdit/zh/hard/uttid_15.wav" },
        { "model": "CosyVoice2",  "path": "wavs/zero_shot_tts/CosyVoice2/zh/hard/uttid_15.wav" },
        { "model": "VoiceCraft-X","path": "wavs/zero_shot_tts/VoiceCraft-X/zh/hard/uttid_15.wav" }
      ]
    },
    {
      "language": "en",
      "languageLabel": "English",
      "subset": "standard",
      "subsetLabel": "Standard",
      "promptText": "That damn mouse could sense my anger.",
      "targetText": "My niece wants tickets to the zoo.",
      "reference": {
        "label": "Prompt Speech (GT)",
        "path": "wavs/zero_shot_tts/Prompt_Wav/en/standard/uttid_208.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/zero_shot_tts/CosyEdit2/en/standard/uttid_208.wav" },
        { "model": "CosyEdit",    "path": "wavs/zero_shot_tts/CosyEdit/en/standard/uttid_208.wav" },
        { "model": "CosyVoice2",  "path": "wavs/zero_shot_tts/CosyVoice2/en/standard/uttid_208.wav" },
        { "model": "VoiceCraft-X","path": "wavs/zero_shot_tts/VoiceCraft-X/en/standard/uttid_208.wav" }
      ]
    },
    {
      "language": "en",
      "languageLabel": "English",
      "subset": "hard",
      "subsetLabel": "Hard",
      "promptText": "Ring also settled a lawsuit with competing security company, the ADT Corporation.",
      "targetText": "In the old, abandoned factory, the drip drip drip of leaking water pipes and the creak creak creak of rusty metal beams created a soundtrack of decay and neglect neglect neglect.",
      "reference": {
        "label": "Prompt Speech (GT)",
        "path": "wavs/zero_shot_tts/Prompt_Wav/en/hard/uttid_49.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/zero_shot_tts/CosyEdit2/en/hard/uttid_49.wav" },
        { "model": "CosyEdit",    "path": "wavs/zero_shot_tts/CosyEdit/en/hard/uttid_49.wav" },
        { "model": "CosyVoice2",  "path": "wavs/zero_shot_tts/CosyVoice2/en/hard/uttid_49.wav" },
        { "model": "VoiceCraft-X","path": "wavs/zero_shot_tts/VoiceCraft-X/en/hard/uttid_49.wav" }
      ]
    }
  ],
  "multilingualZeroShotTts": [
    {
      "language": "en",
      "languageLabel": "English",
      "nativeLabel": "English",
      "subset": "hard",
      "subsetLabel": "Hard",
      "promptText": "These aren't very nimble so the trail has to take a long swerve around the Transantarctic Mountains to come onto the plateau.",
      "targetText": "In the dense jungle, the repetitive chirp chirp chirp of crickets and the distant roar roar roar of a waterfall created a unique symphony of nature's untamed wildness wildness wildness.",
      "reference": {
        "label": "Prompt Speech (GT)",
        "path": "wavs/multilingual-zero-shot_tts/Prompt_Wav/en/hard/uttid_52.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/multilingual-zero-shot_tts/CosyEdit2/en/hard/uttid_52.wav" },
        { "model": "CosyEdit",    "path": "wavs/multilingual-zero-shot_tts/CosyEdit/en/hard/uttid_52.wav" },
        { "model": "CosyVoice2",  "path": "wavs/multilingual-zero-shot_tts/CosyVoice2/en/hard/uttid_52.wav" },
        { "model": "VoiceCraft-X","path": "wavs/multilingual-zero-shot_tts/VoiceCraft-X/en/hard/uttid_52.wav" }
      ]
    },
    {
      "language": "zh",
      "languageLabel": "Chinese",
      "nativeLabel": "中文",
      "subset": "hard",
      "subsetLabel": "Hard",
      "promptText": "交易毒品时，联邦调查局攻入交易现场。",
      "targetText": "吕小绿家养了红鲤鱼绿鲤鱼和驴。李小莉家养了红驴绿驴和鲤鱼。吕小绿家的红鲤鱼绿鲤鱼和驴要跟李小莉家的红驴绿驴和鲤鱼比一比谁更红谁更绿。吕小绿说他家的绿鲤鱼比李小莉家的绿驴绿，李小莉说她家的绿驴比吕小绿家的绿鲤鱼绿。",
      "reference": {
        "label": "Prompt Speech (GT)",
        "path": "wavs/multilingual-zero-shot_tts/Prompt_Wav/zh/hard/uttid_9.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/multilingual-zero-shot_tts/CosyEdit2/zh/hard/uttid_9.wav" },
        { "model": "CosyEdit",    "path": "wavs/multilingual-zero-shot_tts/CosyEdit/zh/hard/uttid_9.wav" },
        { "model": "CosyVoice2",  "path": "wavs/multilingual-zero-shot_tts/CosyVoice2/zh/hard/uttid_9.wav" },
        { "model": "VoiceCraft-X","path": "wavs/multilingual-zero-shot_tts/VoiceCraft-X/zh/hard/uttid_9.wav" }
      ]
    },
    {
      "language": "ja",
      "languageLabel": "Japanese",
      "nativeLabel": "日本語",
      "subset": "standard",
      "subsetLabel": "Standard",
      "promptText": "彼は産科医として研修を受け、1959年にオークランドの国立女性病院で働き始めました。",
      "targetText": "今年、歴史的に最も被害が甚大だった地域にワクチンを届けるという計画でしたが、資金不足と他の疾病に比べて優先順位が低いという理由で遅れていました。",
      "reference": {
        "label": "Prompt Speech (GT)",
        "path": "wavs/multilingual-zero-shot_tts/Prompt_Wav/ja/standard/uttid_432.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/multilingual-zero-shot_tts/CosyEdit2/ja/standard/uttid_432.wav" },
        { "model": "CosyEdit",    "path": "wavs/multilingual-zero-shot_tts/CosyEdit/ja/standard/uttid_432.wav" },
        { "model": "CosyVoice2",  "path": "wavs/multilingual-zero-shot_tts/CosyVoice2/ja/standard/uttid_432.wav" },
        { "model": "VoiceCraft-X","path": "wavs/multilingual-zero-shot_tts/VoiceCraft-X/ja/standard/uttid_432.wav" }
      ]
    },
    {
      "language": "ko",
      "languageLabel": "Korean",
      "nativeLabel": "한국어",
      "subset": "standard",
      "subsetLabel": "Standard",
      "promptText": "신경계는 몸 전체에 신경 신호를 보내서 혈류가 방해받지 않도록 하여 항상성을 유지한다.",
      "targetText": "그의 발견에 상관없이 에스키모 부족은 그 당시, 이미 그곳에 거주하고 있었다.",
      "reference": {
        "label": "Prompt Speech (GT)",
        "path": "wavs/multilingual-zero-shot_tts/Prompt_Wav/ko/standard/uttid_457.wav"
      },
      "targets": [
        { "model": "CosyEdit2",   "path": "wavs/multilingual-zero-shot_tts/CosyEdit2/ko/standard/uttid_457.wav" },
        { "model": "CosyEdit",    "path": "wavs/multilingual-zero-shot_tts/CosyEdit/ko/standard/uttid_457.wav" },
        { "model": "CosyVoice2",  "path": "wavs/multilingual-zero-shot_tts/CosyVoice2/ko/standard/uttid_457.wav" },
        { "model": "VoiceCraft-X","path": "wavs/multilingual-zero-shot_tts/VoiceCraft-X/ko/standard/uttid_457.wav" }
      ]
    }
  ],
  "paralinguisticEventEditing": [
    {
      "language": "zh",
      "languageLabel": "Chinese",
      "event": "laughter",
      "eventLabel": "Laughter",
      "originalText": "希望你以后能够做的比我还好呦。",
      "targetText": "希望你以后[laughter][laughter]能够做的比我还好呦。[laughter][laughter][laughter]",
      "reference": {
        "label": "Original Speech (GT)",
        "path": "wavs/paralinguistic_event_editing/Prompt_Wav/laughter/paralinguistic_prompt1.wav"
      },
      "targets": [
        { "model": "CosyEdit2", "path": "wavs/paralinguistic_event_editing/CosyEdit2/laughter/laughter.wav" }
      ]
    },
    {
      "language": "en",
      "languageLabel": "English",
      "event": "cough",
      "eventLabel": "Cough & Breath",
      "originalText": "I woke up feeling exhausted with a sore throat and now this dry cough won't quit.",
      "targetText": "[cough] [cough] I woke up feeling exhausted [cough] [cough] with a sore throat and now this [breath] dry cough won't quit.",
      "reference": {
        "label": "Original Speech (GT)",
        "path": "wavs/paralinguistic_event_editing/Prompt_Wav/cough/paralinguistic_prompt2.wav"
      },
      "targets": [
        { "model": "CosyEdit2", "path": "wavs/paralinguistic_event_editing/CosyEdit2/cough/cough.wav" }
      ]
    }
  ]
};
