import { LESSON_SYSTEM_PROMPTS } from './lesson-system-prompts'
import type { ActiveMvpJlpt, Register } from '../schemas/api'
import type { ParsedAssistantTurn } from '../ai/parser'

type Opening = [ja: string, en: string, tip: string, next: string]
type Step = [polite: string, casual: string, en: string, tip: string, next: string]

function opening([ja, en, tip, next]: Opening): ParsedAssistantTurn {
  return { ja, en, fix: 'ok', tip, next }
}

function scenario(id: keyof typeof LESSON_SYSTEM_PROMPTS, maxTurns: number, polite: Opening, casual: Opening, rows: Step[]) {
  // Share translations and coaching between registers. Short missions get a closing exchange.
  if (rows.length === 3) rows.push(['ありがとうございました。またお話ししましょう。', 'ありがとう。また話そうね。', 'Thanks, let’s talk again.', 'Match your closing to the listener.', 'COMPLETE'])
  const script = (column: 0 | 1) => rows.map(row => ({
    ja: row[column], en: row[2], fix: 'ok', tip: row[3], next: row[4],
  }))
  return {
    lesson_id: id, jlpt_level: id.slice(0, 2).toUpperCase() as ActiveMvpJlpt,
    starter_prompt_en: LESSON_SYSTEM_PROMPTS[id], maxTurns,
    opening: { teineigo: opening(polite), futsuukei: opening(casual) },
    fallback_script: { teineigo: script(0), futsuukei: script(1) } satisfies Record<Register, ParsedAssistantTurn[]>,
  }
}

export type ServerLessonPromptSpec = ReturnType<typeof scenario>
export const LESSON_PROMPTS: Record<string, ServerLessonPromptSpec> = {
  'n5-01': scenario('n5-01', 8,
    ["お名前は？","Your name?","Use です and よろしくお願いします at a first meeting. Save だよ for friends.","Introduce yourself"],
    ["お名前は？","Your name?","Use です and よろしくお願いします at a first meeting. Save だよ for friends.","Introduce yourself"], [
      ["はじめまして、佐藤です。今、東京に住んでいますか。","はじめまして、佐藤だよ。今、東京に住んでる？","Nice to meet you, I'm Satou. Do you live in Tokyo now?","Give your name with です, then your country with から来ました.","Ask for a slower repeat"],
      ["もちろんです！今、東京に住んでいますか。ゆっくり話しましょう。","もちろん！東京に住んでる？ゆっくり話そう。","Of course! Do you live in Tokyo now? Let's speak slowly.","Pair もう一度 with ゆっくり to ask for a slower repeat.","Say where you live and close"],
      ["こちらこそ、よろしくお願いします。","こちらこそ、よろしくね。","Likewise. Nice to meet you!","Mark your home with に in 東京に住んでいます.","COMPLETE"],
    ]),
  'n5-02': scenario('n5-02', 8,
    ["ナディアさんは毎日何時ごろ起きますか。","Around what time do you wake up every day, Nadia?","貸す means to lend. Ask the owner to lend you something with 貸してください.","Share your schedule"],
    ["ナディアって毎日何時ごろ起きるの？","Around what time do you wake up every day, Nadia?","貸す means to lend. Ask the owner to lend you something with 貸してください.","Share your schedule"], [
      ["じゃあ、昼休みに一緒に勉強しましょうか。12時半はどうですか。","昼休みに一緒に勉強しようよ。12時半はどう？","Then shall we study together during lunch break? How about 12:30?","Use から and まで to mark the start and end of class.","Agree on a time"],
      ["では、図書館で。","じゃ、図書館でね。","See you at the library.","にしましょう settles the time once you agree.","Borrow a charger"],
      ["はい、どうぞ。","うん、どうぞ。","Sure, here you go.","Use 貸してください when asking the owner to lend something.","COMPLETE"],
    ]),
  'n5-03': scenario('n5-03', 8,
    ["いらっしゃいませ！ご注文はお決まりですか。","Welcome! Ready to order?","Use 〜をお願いします to order politely.","Order a bento and a hot coffee."],
    ["いらっしゃいませ！何にしますか。","Welcome! What would you like?","Clerks always use polite form even in casual practice.","Order a bento and a drink."], [
      ["はい、分かりました。お弁当は温めますか。","分かった。お弁当、温める？","Sure. Shall I heat up the bento?","Natural polite order! 'Atatameru' = to heat up.","Say yes to heating and optionally ask for chopsticks."],
      ["はい、お箸ですね。レジ袋はいりますか。","お箸だね。袋はいる？","Sure, chopsticks. Would you like a shopping bag?","Great job using '〜もください' for polite N5 requests!","Politely decline the bag."],
      ["はい、全部で650円です。こちらにタッチをお願いします。","全部で650円だよ。ここにタッチしてね。","Yes, 650 yen in total. Please tap here.","'Daijoubu desu' is the gold-standard polite 'no thanks' in Japan.","Thank the clerk and finish checkout."],
      ["ありがとうございました！またお越しくださいませ。","ありがとう！また来てね。","Thank you! Please come again.","Mission complete! Notice past tense 'gozaimashita' once service finishes.","COMPLETE"],
    ]),
  'n5-04': scenario('n5-04', 8,
    ["アニメが好きなんですね！どんなジャンルが好きですか。","So you like anime! What genres do you like?","Answer with 〜が好きです.","Share 1–2 anime genres you enjoy."],
    ["アニメ好きなんだ！どんなジャンルが好き？","Oh, you like anime! What genres are you into?","Casual mode active! Try 〜が好きだよ or 〜とか好き.","Share your favorite anime genre casually."], [
      ["面白いですね。字幕がないですが、分かりますか。","へえ、面白いよね！字幕がないけど分かる？","Oh nice, fun stuff! Can you understand without subtitles?","Natural contraction: 'mite imasu' -> 'miteru nda'!","Answer whether you can watch without subtitles."],
      ["すごいですね。おすすめのアニメを教えてください。","すごいじゃん！今度おすすめのアニメ、教えてよ。","That's awesome! Tell me a recommendation next time.","Remember: ううん (long, dip-rise) = no; うん (short) = yes.","Agree and ask for Kenji's recommendation too."],
      ["では、リストを送りますね。また話しましょう。","よし、じゃあリスト送るね！また語ろう！","Alright, I'll send you my list! Let's nerd out again soon!","Mission complete! 'Katarou' = let's talk passionately about a topic.","COMPLETE"],
    ]),
  'n5-05': scenario('n5-05', 8,
    ["どうしましたか。","Can I help?","Open with すみません and ask どちらですか when approaching a stranger.","Find the east gate"],
    ["どうしましたか。","Can I help?","Open with すみません and ask どちらですか when approaching a stranger.","Find the east gate"], [
      ["この道を真っすぐ行って、右側にありますよ。","真っすぐ行って、右側だよ。","Go straight down this path and it's on your right.","すみません gets a stranger's attention politely.","Check the Shibuya train"],
      ["はい、乗り換えはありません。","うん、乗り換えはないよ。","Yes, it's direct.","Add に to the destination before 行きますか.","Ask how long and thank them"],
      ["10分ぐらいです。","10分ぐらいだよ。","About ten minutes.","何分 asks for a duration in minutes.","COMPLETE"],
    ]),
  'n5-06': scenario('n5-06', 8,
    ["先週末は何をしましたか。","What did you do last weekend?","A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.","Describe last weekend"],
    ["先週末、何してたの？","What did you do last weekend?","A trailing ちょっと… signals a conflict. Offer a different day to keep the invitation open.","Describe last weekend"], [
      ["いいですね！今週の土曜日、一緒に秋葉原へ行きませんか。","いいね！土曜日、一緒に秋葉原に行かない？","Nice! Would you like to go to Akihabara together this Saturday?","見に行きました describes the purpose of the trip.","Decline gently"],
      ["いつ大丈夫ですか。","いつ大丈夫？","When would work?","ちょっと softens a refusal politely at N5.","Suggest Sunday"],
      ["では、日曜日にしましょう！","じゃ、日曜日にしよう！","Sunday it is!","は + 大丈夫です offers an alternative day cleanly at N5.","COMPLETE"],
    ]),
  'n4-01': scenario('n4-01', 10,
    ["お疲れ様です！何かありましたか。","Good work today! Did you need something?","Start with 今少しよろしいでしょうか + 〜ていただけますか.","Politely ask Takahashi-senpai to check your slides."],
    ["おつかれ！どうしたの？","Hey! What's up?","Even if senpai uses casual speech, keeping polite ~te itadakemasu ka is safest.","Ask if they can check your slides."], [
      ["いいですよ！いつまでに必要ですか。","いいよ！いつまでに必要？","Sure thing! By when do you need it?","Textbook-perfect polite opening + ~te itadakemasu ka.","Give the 5 PM deadline politely with dekireba."],
      ["大丈夫ですよ。3時から時間があるので、見ておきますね。","大丈夫。3時から時間があるから、見ておくね。","No problem! I'm free from 3, so I'll check it then.","Ending with '〜のですが' + '急ですみません' softens tight deadlines nicely.","Thank them and ask permission to send the file via chat."],
      ["はい、送ってください！気になる点があればコメントを入れておきますね。","うん、送って！気になる点があればコメントを入れておくよ。","Yes, please send it! I'll leave comments if anything stands out.","Mission complete! Notice '~te okimasu' = do in advance for your convenience.","COMPLETE"],
    ]),
  'n4-02': scenario('n4-02', 8,
    ["今期のアニメ、テレビ版と原作のマンガはどちらが好きですか。","For this season's show, do you prefer the TV anime or the original manga?","かも softens a criticism among friends. Use かもしれません in polite conversation.","Compare the two versions"],
    ["今期のアニメ、テレビ版と原作マンガどっちが好き？","For this season's show, do you prefer the TV anime or the original manga?","かも softens a criticism among friends. Use かもしれません in polite conversation.","Compare the two versions"], [
      ["どんなところが好きですか。","どんなところが好き？","What do you like about it?","Place the alternative before より and the preferred option before ほうが.","Give two reasons"],
      ["たしかに！でも、話の展開は少し早いかもしれませんね。","たしかに！でも展開は少し早いかもね。","True! Though the story pacing might be a little fast.","Use し to add another reason.","Acknowledge the pacing and recommend the manga"],
      ["では、原作も読んでみます！","じゃ、原作も読んでみる！","I'll try the manga too!","なら connects your recommendation to what the listener wants.","COMPLETE"],
    ]),
  'n4-03': scenario('n4-03', 8,
    ["今日はどうしましたか。","What brings you in today?","Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.","Describe your symptoms"],
    ["今日はどうしましたか。","What brings you in today?","Listen for なきゃ in casual speech. Recognize the full なければなりません in formal instructions.","Describe your symptoms"], [
      ["それはお辛いですね。お薬のアレルギーはありますか。","つらいね。薬のアレルギーはある？","That sounds rough. Do you have any medication allergies?","昨日から tells the pharmacist when symptoms began.","Answer and ask when to take it"],
      ["食後に1日3回飲まなければなりません。今日は早めに休んだほうがいいですよ。","食後に1日3回だよ。今日は早めに休んだほうがいいよ。","You must take it three times a day after meals. You'd better get some rest early today.","いつ飲めばいいですか asks the pharmacist to clarify the timing.","Confirm the timing and say thanks"],
      ["どうぞお大事に。","お大事にね。","Take care.","Repeat 食後 to confirm what you heard.","COMPLETE"],
    ]),
  'n4-04': scenario('n4-04', 8,
    ["いらっしゃいませ。","Welcome.","Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.","Explain the booking mistake"],
    ["いらっしゃいませ。","Welcome.","Use てしまいました at reception. ちゃった is how you might tell a friend about the mistake.","Explain the booking mistake"], [
      ["お調べいたします。空きがあれば変更できますので、少々お待ちください。","調べるね。空きがあれば変更できるよ。ちょっと待ってね。","Let me check for you. If we have availability we can change it, so please wait a moment.","てしまいました signals an unintended outcome.","Request a non-smoking room"],
      ["お待たせしました。禁煙ルームに変更できました。","お待たせ。禁煙ルームに変更できたよ。","Thank you for waiting. We were able to switch you to a non-smoking room.","Use に for the new room type in 変更できますか.","Ask to leave your bags"],
      ["はい、お預かりします。","うん、預かるよ。","Certainly, we'll keep them here.","てもいいですか asks for permission.","COMPLETE"],
    ]),
  'n4-05': scenario('n4-05', 10,
    ["今日は手伝ってくれてありがとう！いつも敬語だと疲れませんか？","Thanks for helping today! Doesn't using keigo all the time get tiring?","Explain politely why you kept keigo first.","Tell Misaki-senpai you used keigo out of respect."],
    ["今日は手伝ってくれてありがとう！ねえ、いつも敬語だと疲れない？","Thanks for helping today! Hey, doesn't speaking keigo all the time get tiring?","Start politely before she explicitly invites tameguchi!","Answer politely why you used keigo."], [
      ["そんなことないですよ。カフェでは遠慮せずにタメ口で話しましょう。","そんなことないよ！カフェにいる時くらい、遠慮しないでタメ口で話そうよ。","Not at all! At least at a cafe, don't hold back—let's talk casually.","Green light received! 'Tameguchi de hanasou' invites casual speech.","Accept gently and ask to transition gradually."],
      ["もちろんです。敬語と混ざっても気にしないでください。","もちろん！最初は敬語と混ざっても全然気にしないで。","Of course! Don't mind at all if keigo mixes in at first.","Spot-on social balance! 'Mada narenai kedo' shows thoughtful humility.","Thank Misaki-senpai warmly using natural casual Japanese."],
      ["よかったです。好きなドリンクを頼みましょう。今日はおごりますよ。","よかった！じゃあ好きなドリンク頼もう、今日はおごるよ！","Glad to hear it! Let's order whatever drink you like—my treat today!","Mission complete! Keeping 'Misaki-senpai' with casual grammar is authentic Japan.","COMPLETE"],
    ]),
  'n3-01': scenario('n3-01', 10,
    ["お疲れ様です。例の仕様書、送ってくれましたか。","Good work today. Did you send over that spec sheet?","Office scene: use ご確認いただけますでしょうか / 承知いたしました.","Confirm you sent it and politely ask Suzuki-san to review it."],
    ["おつかれ！仕様書もう上がってる？","Hey! Is the spec sheet up yet?","Even if your lead sounds casual, reply with crisp office teineigo/keigo first.","Politely ask Suzuki-san to check the spec sheet."], [
      ["はい、ただいま確認しております。大きな問題はなさそうですね。","今、確認してるよ。大きな問題はなさそうだね。","Yes, I'm checking it right now. Looks free of major issues.","Impressive office keigo: 'ookuri shita' + 'gokakunin itadakemasu deshou ka'!","Acknowledge with shouchi itashimashita before heading out."],
      ["ありがとう！さて、仕事はここまで。居酒屋で乾杯しようか！","ありがとう！仕事はここまで。居酒屋で乾杯しようか！","Thanks! Alright, work's done for today. Let's grab drinks at the izakaya!","Scene shift -> Izakaya! You can soften from stiff keigo to warm polite/casual.","Toast kanpai and share how nervous you felt about today's presentation."],
      ["本当ですか。全然そう見えませんでした。分かりやすかったですよ。","うそ、マジで？全然そう見えなかったよ！めっちゃ分かりやすかったじゃん。","No way, really? You didn't look it at all! It was super clear.","Warm 'desu/masu + ndesu' is the sweet spot with bosses at an izakaya.","React warmly to Suzuki-san's compliment to finish."],
      ["来週も頼りにしています。まずは焼き鳥を食べましょう。","よし、来週も頼りにしてるよ！まずは焼き鳥食べよう！","Awesome, counting on you next week too! First, let's eat yakitori!","Mission complete! 'Hotto shimashita' = felt relieved (very natural N3!).","COMPLETE"],
    ]),
  'n3-02': scenario('n3-02', 10,
    ["最近、インドネシアのカフェで仕事をする人が増えていると聞きましたが、本当ですか。","I heard more people in Indonesia are working from cafes lately—is that true?","Use ために for an intentional goal and ように for a desired outcome.","Explain the purpose"],
    ["最近、インドネシアのカフェで仕事する人が増えてるって聞いたけど、本当？","I heard more people in Indonesia are working from cafes lately—is that true?","Use ために for an intentional goal and ように for a desired outcome.","Explain the purpose"], [
      ["なるほど！だからWi-Fiや電源が充実しているお店が多いわけですね。","なるほど！だからWi-Fiや電源が充実してる店が多いわけだね。","Ah, I see! So that explains why so many cafes have great Wi-Fi and power outlets.","ために states the purpose of working at a café.","Explain how the design helps"],
      ["日本と比べてどうですか。","日本と比べてどう？","How does it compare with Japan?","ように introduces the intended result of the design.","Compare your local cafés"],
      ["一度行ってみたいです。","一度行ってみたいな。","I'd love to visit one.","に比べて marks the point of comparison.","COMPLETE"],
    ]),
  'n3-03': scenario('n3-03', 10,
    ["あの、来週の月曜日が締め切りだと思っていたのですが、違いましたか。","Um, I thought next Monday was the deadline—was I wrong?","Avoid blaming ('あなたの間違いです'). Softly take partial ownership first.","Apologize for unclear communication and clarify gently."],
    ["あれ、来週の月曜が締め切りだと思ってたんだけど、違った？","Wait, I thought next Monday was the deadline—was that wrong?","Soften the correction with '伝え方が悪くてごめん'.","Clarify the deadline smoothly without blaming."], [
      ["いえいえ、こちらも早めに確認すればよかったです。最終締め切りはいつですか。","こっちも早めに確認すればよかったよ。締め切りはいつ？","Not at all, I should've checked earlier too. When is the final deadline?","Taking partial ownership instantly triggered Satou-san's cooperative '~ba yokatta'!","State Friday and soften using 〜というわけではない."],
      ["なるほど、少し安心しました。具体的にはどこまで進めればいいでしょうか。","なるほど、安心したよ。具体的にはどこまで進めればいい？","I see, that's a relief. Specifically, how far should I get?","Spot-on N3 grammar: '〜というわけではない' clarifies scope gracefully.","Propose a Friday rough draft using 恐れ入りますが + 〜と助かります."],
      ["それなら調整できます！金曜日の午前中にお送りして、月曜日に完成版を出しますね。","それなら調整できるよ！金曜の午前中に送って、月曜に完成版を出すね。","I can arrange that! I'll send the draft Friday morning and the final version Monday.","Mission complete! Cushion + '〜ていただけると助かります' seals deals smoothly.","COMPLETE"],
    ]),
  'n3-04': scenario('n3-04', 10,
    ["昨日はどうでしたか。","How was yesterday?","たところ introduces a discovery. てみたら makes the same story sound conversational.","Set up the mishap"],
    ["昨日はどうでしたか。","How was yesterday?","たところ introduces a discovery. てみたら makes the same story sound conversational.","Set up the mishap"], [
      ["うわあ、それは大変でしたね！しかも急いでいたんですよね。","うわあ、大変だったね！しかも急いでたんだよね。","Oh no, that must have been stressful! And you were in a hurry too, right?","つもりだったのに sets up the unexpected twist.","Explain the solution"],
      ["よかったですね！あ、私もよくイヤホンをつけっぱなしで乗り過ごすんですよ。","よかったね！私もよくイヤホンをつけっぱなしで乗り過ごすんだ。","What a relief! Actually, I often miss my stop too from leaving my earphones plugged in.","聞いたところ introduces what you found out.","Share a similar habit"],
      ["お互い気をつけましょうね。","お互い気をつけようね。","Let's both be careful next time.","っぱなし describes something left in the same state.","COMPLETE"],
    ]),
  'n3-05': scenario('n3-05', 10,
    ["原作に忠実なアニメ化のほうが良いと言われますが、ディマスさんはどう思いますか。","People say anime adaptations faithful to the source material are better—what do you think, Dimas?","Acknowledge a point with たしかに before challenging it with とは限らない.","Qualify the claim"],
    ["原作に忠実なアニメ化のほうが良いって言うけど、ディマスはどう思う？","People say anime adaptations faithful to the source material are better—what do you think, Dimas?","Acknowledge a point with たしかに before challenging it with とは限らない.","Qualify the claim"], [
      ["どんな違いがありますか。","どんな違いがある？","What differences do you see?","たしかに acknowledges the other view before you qualify it.","Contrast manga and anime"],
      ["では、アレンジはどうですか。","じゃ、アレンジはどう？","How about changing the story?","Use のに対して to contrast how each medium works.","Weigh the trade-offs"],
      ["なるほど、両方の視点が大切ですね。","なるほど、両方の視点が大切だね。","Both perspectives matter, then.","一方で connects a benefit to a risk.","COMPLETE"],
    ]),
}
