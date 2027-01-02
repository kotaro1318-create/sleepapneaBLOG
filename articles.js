// 睡眠時無呼吸症ブログ:記事データ
// 出典は米国国立心肺血液研究所(NHLBI)、Mayo Clinic、米国睡眠医学会(AASM)、
// The Sleep Foundation、New England Journal of Medicine、The Lancet などの
// 信頼できる医療機関サイト・査読付き論文から選定しています。
//
// date は "YYYY-MM-DD" 形式。表示形式は config.js の SITE_CONFIG.dateFormat で
// 一括変更できます(この配列の日付そのものは変更していません)。

const ARTICLES = [
  {
    title: "そのいびき、実は体からのSOSかもしれません",
    date: "2026-09-04",
    conclusion: "いびきは、眠っている間に気道が狭くなっているサインで、無呼吸が隠れている可能性があります。",
    body: "「いびきうるさいよ」と言われたことはありませんか?実はいびきは、寝ている間に喉の奥の空気の通り道が狭くなっているサインなんです。特に、大きな音の後に一瞬シーンと静かになり、また「ガー」っと再開する…というパターンがあれば要注意。それは呼吸が一時的に止まる「無呼吸」が起きている可能性があります。肥満気味の人だけでなく、痩せ型でも顎の形や年齢によっては起こりうるので、「自分は太っていないから平気」とは言い切れません。単なる迷惑な音だと片付けず、パートナーや家族に指摘されたら、自分の眠りを見直す良いきっかけにしてみましょう。放置すると体への負担がじわじわ蓄積していくこともあるので、早めに気づけるだけで安心感がぐっと変わってきます。「いつからいびきをかくようになったか」「呼吸が止まっていると言われたことがあるか」を家族に聞いてみるだけでも、大事な手がかりになります。まずは知ることから始めてみませんか。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:気道の断面イメージ</p>
        <div class="viz-diagram-wrap">
          <svg viewBox="0 0 420 190" role="img" aria-label="正常な気道といびき・無呼吸時の狭くなった気道の断面比較図">
            <g transform="translate(85,90)">
              <circle r="72" class="d-wall"/>
              <path d="M -60 40 Q 0 62 60 40 L 60 72 Q 0 92 -60 72 Z" class="d-tissue"/>
              <path d="M -68 0 L 68 0" class="d-airflow" marker-end="url(#arrow)"/>
              <text y="105" text-anchor="middle" class="d-label">正常な気道</text>
              <text y="122" text-anchor="middle" class="d-sublabel">空気がスムーズに通る</text>
            </g>
            <g transform="translate(295,90)">
              <circle r="72" class="d-wall"/>
              <path d="M -66 -6 Q 0 58 66 -6 L 66 72 Q 0 96 -66 72 Z" class="d-tissue"/>
              <text y="-2" text-anchor="middle" class="d-blocked">✕</text>
              <text y="105" text-anchor="middle" class="d-label">いびき・無呼吸時</text>
              <text y="122" text-anchor="middle" class="d-sublabel">舌や軟口蓋が落ち込み塞がる</text>
            </g>
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" class="d-arrowhead"/>
              </marker>
            </defs>
          </svg>
        </div>
      </div>
    `,
    sources: [
      { label: "Mayo Clinic「Obstructive sleep apnea - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/obstructive-sleep-apnea/symptoms-causes/syc-20352090" },
      { label: "NHLBI「Sleep Apnea - Causes and Risk Factors」", url: "https://www.nhlbi.nih.gov/health/sleep-apnea/causes" }
    ]
  },
  {
    title: "「よく寝たのに眠い」その正体、寝不足じゃないかも",
    date: "2026-09-04",
    conclusion: "日中の強い眠気は単純な寝不足ではなく、睡眠時無呼吸による眠りの質の低下が原因のことがあります。",
    body: "毎日ちゃんとベッドに入っているのに、日中どうしようもなく眠い…そんな経験はありませんか?それ、単純な寝不足ではなく、眠っている間に呼吸が何度も止まって、脳が浅い眠りを繰り返している「無呼吸」のサインかもしれません。体は横になっていても、脳はしっかり休めていない状態です。会議中にウトウトしてしまう、集中力が続かない、イライラしやすい、朝起きても疲れが取れた感じがしない――こうした症状に心当たりがある人は意外と多いものです。「歳のせいかな」「最近忙しいから」と自己判断で片付けてしまいがちですが、原因が別のところにある可能性も十分にあります。まずは自分の日中の眠気を軽く見ずに、「もしかしたら眠りの質そのものに原因があるかも」と考えてみることが、体調を取り戻す第一歩になります。仕事のパフォーマンスや家族との時間の質にも関わってくることなので、放っておくにはもったいない話です。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:一晩の眠りの深さ(イメージ)</p>
        <div class="viz-diagram-wrap">
          <svg viewBox="0 0 560 150" role="img" aria-label="正常な睡眠と無呼吸のある睡眠での眠りの深さの違いを示す折れ線図">
            <text x="0" y="14" class="d-sublabel">正常な眠り</text>
            <polyline points="0,40 60,38 90,70 160,74 220,72 280,40 340,38 400,70 460,72 520,40 560,38" class="line-good"/>
            <text x="0" y="90" class="d-sublabel">無呼吸のある眠り</text>
            <polyline points="0,120 20,118 34,132 48,102 62,130 80,104 96,128 112,100 128,130 146,104 162,128 180,102 198,130 214,104 232,128 250,102 268,130 286,104 304,128 322,102 340,130 358,104 376,128 394,102 412,130 430,104 448,128 466,102 484,130 502,104 520,128 538,102 556,118" class="line-bad"/>
            <text x="560" y="30" text-anchor="end" class="d-sublabel">深い睡眠が持続</text>
            <text x="560" y="146" text-anchor="end" class="d-sublabel">浅い覚醒を繰り返す</text>
          </svg>
        </div>
      </div>
    `,
    sources: [
      { label: "Mayo Clinic Press「7 signs you might have sleep apnea」", url: "https://mcpress.mayoclinic.org/sleep-apnea/7-signs-you-might-have-sleep-apnea/" },
      { label: "Sleep Education (AASM)「New data released by CDC on drowsy driving」", url: "https://sleepeducation.org/new-data-released-cdc-drowsy-driving/" }
    ]
  },
  {
    title: "そもそも「睡眠時無呼吸症候群」って何?",
    date: "2026-09-04",
    conclusion: "睡眠時無呼吸症候群とは、眠っている間に呼吸が繰り返し止まる病気で、世界で9億人以上が罹患していると推計されています。",
    body: "睡眠時無呼吸症候群(OSA)は、眠っている間に喉の筋肉が緩んで気道が塞がり、呼吸が繰り返し止まったり浅くなったりする病気です。一晩に何十回、重症の場合は何百回も呼吸が止まることもあり、そのたびに脳は「息ができない」と気づいて浅い覚醒を繰り返します。本人は熟睡しているつもりでも、実際には体も脳も休めていないのです。肥満、首まわりの脂肪、顎の形、加齢などが主なリスク要因として知られていますが、痩せ型の人や女性、若い世代でも決してゼロではありません。決して珍しい病気ではなく、世界中で非常に多くの人が抱えていながら、自覚がないまま過ごしているケースも少なくありません。まずは「自分にも起こりうること」として知っておくのが、体を守る最初の一歩になります。幸い、原因や仕組みがはっきりしている分、対策の選択肢もいくつも用意されているのが救いです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:重症度の分類(AHI = 1時間あたりの無呼吸・低呼吸回数)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>分類</th><th>AHI(回/時)</th></tr>
            </thead>
            <tbody>
              <tr><td>正常</td><td class="num">5未満</td></tr>
              <tr><td>軽度</td><td class="num">5〜14.9</td></tr>
              <tr><td>中等度</td><td class="num">15〜29.9</td></tr>
              <tr><td>重度</td><td class="num">30以上</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:世界の患者数推計(30〜69歳)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">軽度〜重度<br><span class="bar-sub">AHI 5以上</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">9.36億人</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">中等度〜重度<br><span class="bar-sub">AHI 15以上</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:45.4%"></span></span>
            <span class="bar-value">4.25億人</span>
          </div>
        </div>
        <p class="viz-note">出典:Benjafield AV, et al. Lancet Respir Med. 2019(30〜69歳人口における推計)</p>
      </div>
    `,
    sources: [
      { label: "NHLBI「Sleep Apnea - Causes and Risk Factors」", url: "https://www.nhlbi.nih.gov/health/sleep-apnea/causes" },
      { label: "Mayo Clinic「Obstructive sleep apnea - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/obstructive-sleep-apnea/symptoms-causes/syc-20352090" }
    ]
  },
  {
    title: "実は高血圧とも深い関係があるんです",
    date: "2026-09-04",
    conclusion: "睡眠時無呼吸の重症度が上がるほど、高血圧を発症するリスクは段階的に高くなることが分かっています。",
    body: "無呼吸と聞くと「いびきや眠気の話でしょ」と思われがちですが、実は血圧にも深く関わっています。ウィスコンシン睡眠コホート研究という大規模な追跡調査では、睡眠中の呼吸障害が重いほど、その後高血圧を発症するリスクが段階的に高くなることが示されました。呼吸が止まるたびに体は軽いストレス状態になり、血管がキュッと収縮することを一晩に何十回も繰り返すためと考えられています。この状態が毎晩続けば、血管や心臓に長期的な負担がかかっていくのは想像がつきますよね。降圧剤を飲んでいるのになかなか血圧が下がらない、という人の中には、背景に無呼吸が隠れているケースもあります。血圧の数値だけを追いかけるのではなく、眠りの質にも目を向けてみる価値は十分にありそうです。健康診断で血圧を指摘された、というタイミングは、無呼吸についても一緒に相談してみる良い機会かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:AHI区分別 高血圧の発症オッズ比(4年後)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">AHI 0<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:34.6%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">AHI 0.1〜4.9</span>
            <span class="bar-track"><span class="bar-fill" style="width:49.1%"></span></span>
            <span class="bar-value">1.42倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">AHI 5.0〜14.9</span>
            <span class="bar-track"><span class="bar-fill" style="width:70.2%"></span></span>
            <span class="bar-value">2.03倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">AHI 15以上</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">2.89倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Peppard PE, et al. N Engl J Med. 2000;342:1378-1384(4年間の追跡、オッズ比)</p>
      </div>
    `,
    sources: [
      { label: "Peppard PE et al. “Prospective Study of the Association Between Sleep-Disordered Breathing and Hypertension.” N Engl J Med. 2000;342:1378-1384.", url: "https://www.nejm.org/doi/full/10.1056/NEJM200005113421901" },
      { label: "NHLBI「Sleep Apnea - Causes and Risk Factors」", url: "https://www.nhlbi.nih.gov/health/sleep-apnea/causes" }
    ]
  },
  {
    title: "脳卒中や心臓病のリスクにも関わっている",
    date: "2026-09-04",
    conclusion: "重度の睡眠時無呼吸を放置すると心血管イベントのリスクが上がりますが、CPAP治療によってそのリスクは大きく下げられます。",
    body: "少し怖い話に聞こえるかもしれませんが、大切なことなのでお伝えします。米国の追跡研究では、無呼吸のある人はそうでない人に比べて、脳卒中や死亡のリスクが有意に高いことが報告されています。また別の長期観察研究では、重症の無呼吸を治療せずに放置した人は心血管イベント(心筋梗塞などの発作)のリスクが明らかに高く、逆にCPAP治療を受けた人ではそのリスクがぐっと下がることも分かっています。呼吸が止まるたびに血中の酸素が下がり、心臓や血管に負荷がかかることが繰り返されるのが理由の一つと考えられています。つまり無呼吸は「いびきの延長」ではなく、心臓や血管の健康そのものに関わる問題だということ。逆に言えば、治療によってリスクを下げられる可能性があるというのは、とても前向きな事実でもあります。数字だけ見ると不安になるかもしれませんが、それだけ「今から手を打つ意味がある」ということでもあるのです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:心血管イベントの発生率(人年あたり、100人年換算)</p>
        <div class="viz-bars">
          <p class="bar-group-label">致死的イベント</p>
          <div class="bar-row">
            <span class="bar-label">健常者</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:14.1%"></span></span>
            <span class="bar-value">0.30</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">未治療(重度)</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:49.8%"></span></span>
            <span class="bar-value">1.06</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">CPAP治療群</span>
            <span class="bar-track"><span class="bar-fill" style="width:16.4%"></span></span>
            <span class="bar-value">0.35</span>
          </div>
          <p class="bar-group-label">非致死的イベント</p>
          <div class="bar-row">
            <span class="bar-label">健常者</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:21.1%"></span></span>
            <span class="bar-value">0.45</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">未治療(重度)</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.13</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">CPAP治療群</span>
            <span class="bar-track"><span class="bar-fill" style="width:30.0%"></span></span>
            <span class="bar-value">0.64</span>
          </div>
        </div>
        <p class="viz-note">出典:Marin JM, et al. Lancet. 2005;365:1046-1053(男性を対象とした観察研究)</p>
      </div>
    `,
    sources: [
      { label: "Yaggi HK et al. “Obstructive Sleep Apnea as a Risk Factor for Stroke and Death.” N Engl J Med. 2005;353:2034-2041.", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa043104" },
      { label: "Marin JM et al. “Long-term cardiovascular outcomes in men with obstructive sleep apnoea-hypopnoea with or without treatment with CPAP.” Lancet. 2005;365:1046-1053.", url: "https://www.sciencedirect.com/science/article/abs/pii/S0140673605711417" }
    ]
  },
  {
    title: "居眠り運転、その裏に無呼吸が潜んでいるかも",
    date: "2026-09-04",
    conclusion: "未治療の睡眠時無呼吸は日中の強い眠気を招き、居眠り運転による重大事故の一因になり得ます。",
    body: "信号待ちでウトウトしてしまった、高速道路でヒヤッとした経験はありませんか?米国の調査によると、居眠り運転は毎年数千件の死亡事故に関わっているとされ、その背景要因の一つとして未治療の睡眠時無呼吸症候群が挙げられています。夜にしっかり呼吸できていないと、どれだけ長く布団にいても脳は十分に回復できず、日中に強烈な眠気となって表れるのです。特に長距離運転や単調な運転、夜勤明けの運転をする人は要注意です。「ちょっと休憩すれば大丈夫」と自分では思っていても、実際には数秒の意識の途切れが命取りになることもあります。これは自分自身だけでなく、同乗者や周りの人の安全にも関わる話です。「最近、運転中に眠気が強いな」と感じたら、それは体からの重要なサインかもしれません。休憩や仮眠でその場をしのぐだけでなく、根本の原因を確かめておくと、長い目で見た安心につながります。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:居眠り運転にまつわる統計(米国)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">4.2%</span>
            <span class="stat-label">過去30日以内に運転中「眠ってしまった」と回答した成人の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約7,500件</span>
            <span class="stat-label">居眠り運転が関わるとされる年間の死亡事故件数</span>
          </div>
        </div>
        <p class="viz-note">出典:CDCデータ(米国睡眠医学会 sleepeducation.org 掲載、2009〜2010年調査ほか)</p>
      </div>
    `,
    sources: [
      { label: "Sleep Education (AASM)「New data released by CDC on drowsy driving」", url: "https://sleepeducation.org/new-data-released-cdc-drowsy-driving/" },
      { label: "NHLBI「Sleep Apnea - Treatment」", url: "https://www.nhlbi.nih.gov/health/sleep-apnea/treatment" }
    ]
  },
  {
    title: "検査ってどんなことをするの?意外と身近です",
    date: "2026-09-04",
    conclusion: "睡眠時無呼吸の検査は、施設での一泊検査だけでなく自宅でできる簡易検査もあり、以前より気軽に受けられます。",
    body: "「無呼吸かも」と思っても、検査のハードルが高そうで足が向かない…という人は多いと思います。実際には、睡眠中の呼吸や酸素の状態を記録する「ポリソムノグラフィー(睡眠検査)」が標準的な方法で、専門施設に一泊するタイプだけでなく、近年は自宅で行える簡易検査も広く使われています。米国睡眠医学会のガイドラインでも、症状や状況に応じて自宅検査を選べることが明記されており、以前よりずっと気軽に受けられるようになっています。指先や胸にセンサーをつけて眠るだけなので、痛みなどはありません。検査結果は「無呼吸低呼吸指数」という数値で示され、これによって重症度や適切な治療方針がはっきりします。「まず知る」ことがすべての出発点です。数値というかたちで自分の眠りを客観的に見られるのは、実はちょっと安心材料にもなります。「たかが検査」と思わず、体調の見える化だと考えて、気軽な気持ちで一歩踏み出してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:検査方法の比較</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>施設内検査(PSG)</th><th>自宅簡易検査(HSAT)</th></tr>
            </thead>
            <tbody>
              <tr><td>場所</td><td>医療機関に一泊</td><td>自宅の自分のベッド</td></tr>
              <tr><td>測定項目</td><td>脳波・呼吸・酸素など多項目</td><td>呼吸・酸素・心拍などの主要項目</td></tr>
              <tr><td>向いている人</td><td>症状が複雑、他の睡眠障害の疑いがある人</td><td>典型的な症状がある人</td></tr>
              <tr><td>特徴</td><td>詳細に分かるが予約待ちが出ることも</td><td>気軽で結果までが早い傾向</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「AASM publishes new guideline for diagnostic testing for adult sleep apnea」", url: "https://aasm.org/aasm-publishes-new-guideline-for-diagnostic-testing-for-adult-sleep-apnea/" },
      { label: "Mayo Clinic「Obstructive sleep apnea - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/obstructive-sleep-apnea/symptoms-causes/syc-20352090" }
    ]
  },
  {
    title: "CPAPってどんな治療?仕組みを知れば怖くない",
    date: "2026-09-04",
    conclusion: "CPAPは、寝ている間に空気を送り続けて気道を開いた状態に保つことで無呼吸を防ぐ治療法です。",
    body: "CPAP(シーパップ)は、寝ている間にマスクを通して一定の圧力の空気を送り続けることで、気道が塞がるのを物理的に防ぐ治療法です。原理はとてもシンプルで、いわば「空気の力で気道をそっと開いた状態に保つ」イメージ。喉の奥がぺしゃんと潰れなければ、呼吸は止まらず、いびきも自然と減っていきます。薬のように体内に取り込むものではなく、あくまで物理的に空気の通り道を支えるだけなので、仕組みとしても比較的シンプルで分かりやすい治療です。初めて聞くと「マスクをつけて寝るなんて大変そう」と身構えてしまうかもしれませんが、今のCPAP機器はコンパクトで静音性も高く、マスクの種類も豊富になっています。自分に合うタイプを見つけられれば、思っていたよりずっと自然に眠りに入れることに驚く人も多いです。導入時には医療スタッフが圧力設定やマスクのフィッティングを丁寧に調整してくれるので、一人で抱え込む必要はありません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAPの仕組み</p>
        <div class="viz-diagram-wrap">
          <svg viewBox="0 0 560 130" role="img" aria-label="CPAP装置からマスクを通じて空気を送り気道を開いた状態に保つ仕組みの図">
            <g transform="translate(10,35)">
              <rect width="120" height="60" rx="8" class="d-box"/>
              <text x="60" y="34" text-anchor="middle" class="d-label-s">CPAP装置</text>
            </g>
            <path d="M136 65 L 216 65" class="d-airflow" marker-end="url(#arrow2)"/>
            <g transform="translate(222,35)">
              <rect width="110" height="60" rx="8" class="d-box"/>
              <text x="55" y="34" text-anchor="middle" class="d-label-s">マスク</text>
            </g>
            <path d="M338 65 L 418 65" class="d-airflow" marker-end="url(#arrow2)"/>
            <g transform="translate(424,20)">
              <circle cx="55" cy="45" r="45" class="d-wall"/>
              <path d="M 15 70 Q 55 78 95 70 L 95 90 Q 55 96 15 90 Z" class="d-tissue-open"/>
              <path d="M 20 45 L 90 45" class="d-airflow-thin" marker-end="url(#arrow2)"/>
              <text x="55" y="108" text-anchor="middle" class="d-sublabel">開いた気道</text>
            </g>
            <defs>
              <marker id="arrow2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" class="d-arrowhead"/>
              </marker>
            </defs>
          </svg>
        </div>
      </div>
    `,
    sources: [
      { label: "NHLBI「Sleep Apnea - Treatment」", url: "https://www.nhlbi.nih.gov/health/sleep-apnea/treatment" },
      { label: "Sleep Foundation「CPAP Machines: What They Are, How They Work, and Tips for Use」", url: "https://www.sleepfoundation.org/cpap" }
    ]
  },
  {
    title: "CPAPを始めた人が「もっと早くやればよかった」と言う理由",
    date: "2026-09-04",
    conclusion: "CPAPを継続すると日中の眠気や集中力が改善し、心血管イベントのリスクも下がることが研究で示されています。",
    body: "CPAP治療を始めた人からよく聞くのが、「朝の目覚めが全然違う」「日中の眠気がウソみたいに減った」という声です。実際、CPAPを継続して使うことで日中の眠気や集中力、心血管系の健康状態の改善につながることが複数の研究で示されています。先ほど紹介した長期観察研究でも、CPAPで治療を受けた無呼吸の人は、未治療の人に比べて心血管イベントのリスクが明らかに低いという結果が出ています。パートナーからは「いびきがなくなって、こっちもぐっすり眠れるようになった」と喜ばれることも少なくありません。つまりCPAPは「いびきを止めるだけの道具」ではなく、これからの体調や健康寿命を左右しうる治療なのです。今の生活の質を変えたいと思ったとき、CPAPは意外と身近な選択肢になってくれます。「もっと早く始めればよかった」という声の多さこそが、CPAPの実力を物語っているのかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:CPAP開始前後の変化</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>項目</th><th>開始前</th><th>開始後</th></tr>
            </thead>
            <tbody>
              <tr><td>いびき</td><td>大きい</td><td>ほとんどない</td></tr>
              <tr><td>睡眠中の呼吸停止</td><td>繰り返しあり</td><td>ほぼ解消</td></tr>
              <tr><td>日中の眠気</td><td>強い</td><td>軽減</td></tr>
              <tr><td>集中力</td><td>続きにくい</td><td>保ちやすい</td></tr>
              <tr><td>心血管リスク(重度の場合)</td><td>高い</td><td>健常者に近づく</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Sleep Foundation「CPAP Benefits」、Marin JM, et al. Lancet. 2005;365:1046-1053</p>
      </div>
    `,
    sources: [
      { label: "Marin JM et al. “Long-term cardiovascular outcomes in men with obstructive sleep apnoea-hypopnoea with or without treatment with CPAP.” Lancet. 2005;365:1046-1053.", url: "https://www.sciencedirect.com/science/article/abs/pii/S0140673605711417" },
      { label: "Sleep Foundation「CPAP Benefits」", url: "https://www.sleepfoundation.org/cpap/cpap-machine-benefits" }
    ]
  },
  {
    title: "CPAPを無理なく続けるための、ちょっとしたコツ",
    date: "2026-09-04",
    conclusion: "CPAPは「1晩4時間以上・月の7割以上の夜」使い続けることで効果を発揮する治療です。",
    body: "CPAPは「使い続けてこそ」効果を発揮する治療です。目安としてよく言われるのが、一晩4時間以上、月の7割以上の夜に使うこと。とはいえ最初はマスクの違和感や空気の圧力に戸惑う人も少なくありません。コツは焦らないことです。まずは昼間の短時間から装着に慣れる、マスクは自分の顔に合うものを医療スタッフと一緒に探す、加湿機能を使って喉の乾燥を防ぐ、そしてマスクやホースはこまめに洗って清潔に保つ――こうした小さな積み重ねが継続のカギになります。うまくいかない日があっても大丈夫、その都度サイズや設定を見直せば快適さは着実に改善していきます。最初の数週間を乗り越えれば、「これなしでは眠れない」と感じるようになる人も多いです。困ったことがあれば一人で悩まず、担当のクリニックや業者にすぐ相談できる関係を作っておくのもポイントです。自分のペースで、気長に付き合っていきましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:継続の目安ライン</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">1晩あたりの使用時間</span>
            <span class="bar-track"><span class="bar-fill" style="width:66.7%"></span><span class="bar-marker" style="left:66.7%"></span></span>
            <span class="bar-value">4時間以上</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">30日のうち使用した夜の割合</span>
            <span class="bar-track"><span class="bar-fill" style="width:70%"></span><span class="bar-marker" style="left:70%"></span></span>
            <span class="bar-value">70%以上</span>
          </div>
        </div>
        <p class="viz-note">目印(┃)がクリア目安のライン。出典:Sleep Foundation「CPAP Compliance」</p>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「CPAP Compliance: What It Is and Why It's Important」", url: "https://www.sleepfoundation.org/cpap/cpap-compliance" },
      { label: "Sleep Foundation「CPAP Machines: What They Are, How They Work, and Tips for Use」", url: "https://www.sleepfoundation.org/cpap" }
    ]
  },
  {
    title: "肥満治療薬が無呼吸の重症度まで下げるかもしれません",
    date: "2026-09-06",
    conclusion: "肥満を伴う中等度から重度の睡眠時無呼吸の人がチルゼパチドという減量薬を使うと、無呼吸の重症度が大きく下がることが臨床試験で示されました。",
    body: "睡眠時無呼吸と肥満が深く関係していることは、これまでの記事でもお伝えしてきました。では体重そのものを減らす薬を使うと、無呼吸はどうなるのでしょうか。2024年に発表された「SURMOUNT-OSA」という臨床試験では、肥満を伴う中等度〜重度の無呼吸がある人にチルゼパチドという薬を1年間投与したところ、1時間あたりの無呼吸・低呼吸の回数(AHI)がプラセボ群に比べて大幅に減少し、体重も平均で2割近く落ちたという結果が出ました。すでにCPAPを使っている人が併用した場合でも、同じように大きな改善が見られたそうです。もちろんこの薬は万能ではなく、副作用や個人差もあるため自己判断での使用はできません。ただ、体重管理という切り口からも無呼吸にアプローチできる選択肢が増えてきたのは、心強いニュースと言えそうです。気になる人は、CPAPと合わせて肥満治療の専門医にも相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:チルゼパチド1年投与によるAHI改善率(SURMOUNT-OSA試験)</p>
        <div class="viz-bars">
          <p class="bar-group-label">CPAP未使用グループ</p>
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill" style="width:8.0%"></span></span>
            <span class="bar-value">-5.0%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">チルゼパチド群</span>
            <span class="bar-track"><span class="bar-fill" style="width:87.6%"></span></span>
            <span class="bar-value">-55.0%</span>
          </div>
          <p class="bar-group-label">CPAP併用グループ</p>
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill" style="width:10.2%"></span></span>
            <span class="bar-value">-6.4%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">チルゼパチド群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">-62.8%</span>
          </div>
        </div>
        <p class="viz-note">出典:Malhotra A, et al. N Engl J Med. 2024;391:1193-1205(52週投与、AHIのベースラインからの変化率)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:1年後の体重変化(チルゼパチド群平均)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">-18.1%</span>
            <span class="stat-label">CPAP未使用グループでの体重減少率(52週後、チルゼパチド群平均)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">-20.1%</span>
            <span class="stat-label">CPAP併用グループでの体重減少率(52週後、チルゼパチド群平均)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Malhotra A et al. “Tirzepatide for the Treatment of Obstructive Sleep Apnea and Obesity.” N Engl J Med. 2024;391:1193-1205.", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2404881" },
      { label: "American Diabetes Association「Use of Tirzepatide Shown to Improve Sleep Apnea and Cardiovascular Outcomes」", url: "https://diabetes.org/newsroom/press-releases/use-tirzepatide-shown-improve-sleep-apnea-and-cardiovascular-outcomes" }
    ]
  },
  {
    title: "「眠れない」のに「呼吸も止まる」、実はよくある組み合わせなんです",
    date: "2026-09-07",
    conclusion: "不眠症とOSAは併発しやすく、閉塞性睡眠時無呼吸の患者の4〜6割に不眠症状がみられます。",
    body: "「呼吸は止まっているのに、そもそも寝つけない」——そんな厄介な組み合わせがあります。医学的には「COMISA」と呼ばれ、閉塞性睡眠時無呼吸(OSA)の患者さんの実に4〜6割に不眠症状が併存していると報告されています。厄介なのは、この2つがお互いを悪化させやすいことです。呼吸が止まって目が覚めるたびに不安が募って寝つきが悪くなり、逆に眠れないストレスで交感神経が高ぶり、無呼吸がさらに悪化する…という悪循環に陥りやすいのです。さらにCPAPを装着しても、そもそも寝つけなければ十分な使用時間を確保できません。近年の研究では、不眠症の認知行動療法(CBT-I)とCPAPを組み合わせることで、単独の治療より良い結果が得られると分かってきました。「眠れない」と「呼吸が止まる」、両方の症状に心当たりがあるなら、どちらか一方だけでなく両面から相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:不眠症の寛解率(MATRICS試験、CBT-IとPAPの併用効果)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">PAP単独</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:63.5%"></span></span>
            <span class="bar-value">40%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">CBT-I先行→PAP<br><span class="bar-sub">順次併用</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">63%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">CBT-IとPAP<br><span class="bar-sub">同時併用</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:90.5%"></span></span>
            <span class="bar-value">57%</span>
          </div>
        </div>
        <p class="viz-note">出典:Ong JC, et al. Sleep. 2020;43(9):zsaa041(MATRICS試験、治療後の不眠症寛解率)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:OSA患者における不眠症状の併存率</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">4〜6割</span>
            <span class="stat-label">閉塞性睡眠時無呼吸(OSA)の患者のうち、不眠症状も併せ持つとされる割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">121人</span>
            <span class="stat-label">CBT-IとPAPの併用効果を検証したMATRICS試験の参加者数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Sleep Apnea vs. Insomnia」", url: "https://www.sleepfoundation.org/insomnia/sleep-apnea-vs-insomnia" },
      { label: "American Academy of Sleep Medicine「Talking Sleep: Comorbid Insomnia and Sleep Apnea (COMISA)」", url: "https://aasm.org/talking-sleep-comorbid-insomnia-sleep-apnea-comisa/" }
    ]
  },
  {
    title: "CPAPが合わなくても、実はマウスピースという選択肢があるんです",
    date: "2026-09-08",
    conclusion: "CPAPが合わない・続けにくいと感じる軽度〜中等度の無呼吸の人には、口腔内装置(マウスピース型)という治療の選択肢もあります。",
    body: "これまで紹介してきたCPAPは無呼吸治療の代表格ですが、実は他にも「口腔内装置(オーラルアプライアンス)」という選択肢があるんです。見た目はスポーツ用マウスガードのような装置で、下顎をわずかに前方へ固定することで、舌の付け根が喉に落ち込むのを防ぎ、気道を広げる仕組みです。米国睡眠医学会と歯科睡眠医学会の合同ガイドラインでは、軽度〜中等度の無呼吸の人や、CPAPのマスクがどうしても合わない・圧迫感が苦手という人への選択肢として位置づけられています。効果の強さで比べるとCPAPには一歩譲るものの、装着の負担が少ない分続けやすく、結果として得られる改善効果はCPAPと同じくらいになることも珍しくありません。ただし全員に効くわけではなく、思ったほど改善しない人もいるため、歯科医と睡眠専門医の連携した調整が欠かせません。CPAPで挫折した経験がある人ほど、一度相談してみる価値がある治療法かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:CPAPと口腔内装置(マウスピース型)の比較</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>CPAP</th><th>口腔内装置</th></tr>
            </thead>
            <tbody>
              <tr><td>仕組み</td><td>空気の圧力で気道を開く</td><td>下顎を前方に固定し気道を広げる</td></tr>
              <tr><td>主な対象</td><td>軽度〜重度</td><td>軽度〜中等度、CPAP不耐の人</td></tr>
              <tr><td>効果の強さ</td><td>高い</td><td>CPAPよりやや弱め</td></tr>
              <tr><td>装着の負担</td><td>マスク・ホースがある</td><td>マウスガードに近く軽い</td></tr>
              <tr><td>続けやすさ</td><td>慣れが必要な人も</td><td>比較的続けやすい傾向</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Oral Appliance Therapy for Sleep Apnea: An Overview」", url: "https://www.sleepfoundation.org/sleep-apnea/oral-appliance-for-sleep-apnea" },
      { label: "American Academy of Sleep Medicine「AASM and AADSM issue new joint clinical practice guideline for oral appliance therapy」", url: "https://aasm.org/aasm-and-aadsm-issue-new-joint-clinical-practice-guideline-for-oral-appliance-therapy/" }
    ]
  },
  {
    title: "CPAPもマウスピースも合わなかった人に、舌を動かす植込み装置という道もあるんです",
    date: "2026-09-09",
    conclusion: "CPAPやマウスピースが合わない中等度〜重度の無呼吸には、呼吸に合わせて舌の神経を刺激し気道を広げる植込み型装置(舌下神経刺激療法)という治療の選択肢もあります。",
    body: "これまでCPAPとマウスピース型の装置を紹介してきましたが、実はもう一つ「舌下神経刺激療法」という治療法があるんです。胸のあたりに小さな装置を手術で植え込み、呼吸のリズムに合わせて舌を動かす神経に軽い電気刺激を送ることで、舌の付け根が喉の奥へ落ち込むのを防ぎ、気道を確保する仕組みです。米国の大規模臨床試験(STAR試験)では、中等度〜重度の無呼吸がある人にこの装置を12か月使ってもらったところ、1時間あたりの無呼吸・低呼吸の回数が平均29.3回から9.0回へと、およそ7割減少したと報告されています。2014年に米国FDAの承認を受けたこの治療は、マスクの圧迫感でCPAPを続けられなかった人や、口腔内装置でも改善しなかった人への選択肢とされています。ただし手術を伴うため誰にでも向くわけではなく、適応があるかは事前の検査で見極める必要があります。気になる人は、まず睡眠専門医に相談してみるとよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:舌下神経刺激療法によるAHIの変化(STAR試験、12か月後)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">治療前</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">29.3回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">12か月後</span>
            <span class="bar-track"><span class="bar-fill" style="width:30.7%"></span></span>
            <span class="bar-value">9.0回/時</span>
          </div>
        </div>
        <p class="viz-note">出典:Strollo PJ, et al. N Engl J Med. 2014;370:139-149(中央値、STAR試験12か月時点)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:舌下神経刺激療法の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">約7割</span>
            <span class="stat-label">STAR試験12か月時点でのAHI減少率(中央値)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2014年</span>
            <span class="stat-label">米国FDAが装置を承認した年</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Strollo PJ et al. “Upper-Airway Stimulation for Obstructive Sleep Apnea.” N Engl J Med. 2014;370:139-149.", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1308659" },
      { label: "American Academy of Sleep Medicine「Overview of FDA-approved hypoglossal nerve stimulation devices for obstructive sleep apnea」", url: "https://aasm.org/overview-of-fda-approved-hypoglossal-nerve-stimulation-devices-for-obstructive-sleep-apnea/" }
    ]
  },
  {
    title: "むずむず脚症候群の治療薬、実は主役交代していたんです",
    date: "2026-09-10",
    conclusion: "むずむず脚症候群の治療指針は2025年に大きく改定され、長年の定番だったドパミン作動薬に代わり鉄剤とガバペンチン系の薬が新たな第一選択になりました。",
    body: "むずむず脚症候群(RLS)は、夜になると脚に「むずむず」「じっとしていられない」という不快な感覚が出て、動かすと少し楽になる病気です。夕方から夜にかけて症状が強まりやすく、寝つきや眠りの質にも影響しやすいのが厄介なところです。実はこの治療の「定番」が、2025年のAASM(米国睡眠医学会)新ガイドラインで大きく様変わりしました。長年の第一選択薬だったドパミン作動薬は、続けるうちに症状が早い時間帯から出たり範囲が広がったりする「増悪」が起きやすいと分かってきたためです。代わって新たに第一選択に位置づけられたのが、鉄剤による補充治療と、ガバペンチンなどのお薬です。実はRLSの背景には鉄不足が関わっていることが多く、貧血がなくても鉄を補うだけで症状が和らぐ人もいるそうです。もし今ドパミン作動薬を使っていて症状が以前より強くなったと感じるなら、自己判断でやめず、まずは主治医に相談してみるとよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:RLS治療の第一選択(2012年ガイドライン → 2025年AASM新ガイドライン)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>2012年までの位置づけ</th><th>2025年AASM新ガイドライン</th></tr>
            </thead>
            <tbody>
              <tr><td>ドパミン作動薬</td><td>第一選択</td><td>推奨されず(増悪リスクのため)</td></tr>
              <tr><td>鉄剤(経口・静脈)</td><td>補助的な位置づけ</td><td>第一選択</td></tr>
              <tr><td>ガバペンチン系</td><td>選択肢の一つ</td><td>第一選択</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:新ガイドラインが示す鉄の目標値</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">100 ng/mL超</span>
            <span class="stat-label">治療で目指す血清フェリチン値の目安</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">20%超</span>
            <span class="stat-label">治療で目指すトランスフェリン飽和度の目安</span>
          </div>
        </div>
        <p class="viz-note">出典:AASM「Summary of new clinical practice guideline for RLS and PLMD」(2025年)</p>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Summary of new clinical practice guideline for RLS and PLMD」", url: "https://aasm.org/summary-of-new-clinical-practice-guideline-for-rls-and-plmd/" },
      { label: "Mayo Clinic Press「Restless legs syndrome」", url: "https://mcpress.mayoclinic.org/living-well/restless-legs-syndrome/" }
    ]
  },
  {
    title: "ナルコレプシーの薬に、原因そのものに効くタイプが登場したって知っていますか",
    date: "2026-09-11",
    conclusion: "2026年8月、FDAは脳内のオレキシン不足という原因そのものに直接働きかける経口薬「オルゼイフル」を、ナルコレプシー1型の治療薬として初めて承認しました。",
    body: "ナルコレプシーは、脳を覚醒させ続けるのに欠かせない「オレキシン」という物質を作る神経細胞が失われることで起こる病気です。日中に耐えがたい眠気に襲われたり、笑ったり驚いたりした拍子に体の力がふっと抜ける「情動脱力発作(カタプレキシー)」が起きたりします。米国では2000人に1人程度とされ、決して珍しい病気ではありません。これまでの薬は眠気やカタプレキシーをそれぞれ別々に抑える対症療法が中心でしたが、2026年8月にFDAが承認した経口薬「オルゼイフル(一般名オベポレクストン)」は、不足しているオレキシンの働きを直接補うタイプとして初めて認められた薬なんです。臨床試験では、日中に起きていられる時間を測る検査の値が平均で大きく伸び、カタプレキシーの発作回数も中央値で8割以上減ったと報告されています。無呼吸によるいびきや眠気とは別の病気ですが、「原因そのものに効く薬」の登場は睡眠医療全体にとっても心強いニュースです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:MWT(眠気を測る検査)での平均睡眠潜時の変化(FirstLight/RadiantLight試験、高用量群)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">投与前</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:20%"></span></span>
            <span class="bar-value">約4分</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">12週間後</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">約20分</span>
          </div>
        </div>
        <p class="viz-note">出典:FDA・AASM発表(FirstLight/RadiantLight試験、高用量群の平均値)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:承認の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">80%超</span>
            <span class="stat-label">カタプレキシー(情動脱力発作)の週間発作回数の減少率(中央値)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1/2000人</span>
            <span class="stat-label">米国におけるナルコレプシー1型の推定有病率</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "FDA「FDA Approves First Drug to Treat the Full Range of Narcolepsy Type 1 Symptoms」", url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-drug-treat-full-range-narcolepsy-type-1-symptoms" },
      { label: "American Academy of Sleep Medicine「FDA approves Orzeyful for narcolepsy type 1 in adults」", url: "https://aasm.org/fda-approves-orzeyful-for-narcolepsy-type-1-in-adults/" }
    ]
  },
  {
    title: "「錠剤を1錠飲むだけ」で無呼吸を抑える薬が登場するかもしれません",
    date: "2026-09-12",
    conclusion: "体重を減らす薬とは別に、気道の筋肉に直接働きかけて無呼吸を抑える飲み薬が、臨床試験で高い効果を示しました。",
    body: "これまで無呼吸の治療といえばCPAPやマウスピース型の装置、手術に近い植込み型の装置が中心でした。そこに新しく加わろうとしているのが、就寝前に錠剤を1錠飲むだけの治療薬です。「AD109」と呼ばれるこの薬は、2つの成分の組み合わせで、眠っている間も喉まわりの筋肉の緊張を保ち、気道が塞がりにくい状態を作ります。以前紹介した肥満治療薬のように体重を落とすのではなく、筋肉そのものに直接働きかけるのが特徴です。大規模な臨床試験では、この薬を使った人の1時間あたりの無呼吸・低呼吸の回数が、プラセボ群に比べて大きく減少し、きちんと服用できた人では半分以上も減ったと報告されています。副作用として口の渇きや不眠、吐き気が見られたものの、深刻なものはなかったそうです。マスクの圧迫感が苦手だった人にとって、選択肢が増える嬉しいニュースかもしれません。まだ承認前の段階なので、実際に使えるまでは今の治療を続けることが大切です。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:新薬AD109によるAHI(無呼吸・低呼吸指数)の変化(SynAIRgy試験)</p>
        <div class="viz-bars">
          <p class="bar-group-label">ITT解析(全参加者、モデル推定値)</p>
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:31.7%"></span></span>
            <span class="bar-value">-17.6%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">AD109群</span>
            <span class="bar-track"><span class="bar-fill" style="width:79.3%"></span></span>
            <span class="bar-value">-44.1%</span>
          </div>
          <p class="bar-group-label">on-treatment解析(服薬をきちんと継続できた人)</p>
          <div class="bar-row">
            <span class="bar-label">AD109群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">-55.6%</span>
          </div>
        </div>
        <p class="viz-note">出典:Strollo PJ, et al. Am J Respir Crit Care Med. 2026;212(7):1569(SynAIRgy試験、AHIのベースラインからの変化率)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:AD109服用後の改善データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">51.2%</span>
            <span class="stat-label">無呼吸の重症度区分が1段階以上改善した参加者の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">22.3%</span>
            <span class="stat-label">治療後にAHIが5未満まで下がった参加者の割合</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Strollo PJ et al. “Aroxybutynin and Atomoxetine (AD109) for Obstructive Sleep Apnea: A Randomized Phase 3 Trial (SynAIRgy).” Am J Respir Crit Care Med. 2026;212(7):1569.", url: "https://academic.oup.com/ajrccm/article/212/7/1569/8680221" },
      { label: "American Academy of Sleep Medicine「Apnimed announces positive results in clinical trial of sleep apnea medication」", url: "https://aasm.org/apnimed-announces-positive-results-in-clinical-trial-of-sleep-apnea-medication/" }
    ]
  },
  {
    title: "無呼吸を放っておくと、将来の「もの忘れ」にもつながるかもしれません",
    date: "2026-09-13",
    conclusion: "睡眠時無呼吸のある人は、ない人に比べて将来認知症を発症するリスクがおよそ3割高いことが、大規模メタ解析で示されています。",
    body: "「最近ちょっと物忘れが増えたな」と感じたことはありませんか?実はその背景に、睡眠時無呼吸が関わっている可能性があるんです。2025年に発表された大規模メタ解析では、無呼吸のある人はない人に比べて、将来あらゆる種類の認知症を発症するリスクが約3割高く、アルツハイマー病に限るとリスクは約45%も高いという結果が出ました。呼吸が止まるたびに脳への酸素供給が一時的に減り、それが積み重なって脳にダメージが蓄積していくためではないかと考えられています。実際、別の調査でも、無呼吸の疑いがある人はそうでない人より軽度の認知障害や認知症と診断される割合が高いと確認されています。もの忘れは加齢のせいと片付けられがちですが、治療可能な無呼吸が隠れていることもあるんです。CPAP治療で無呼吸を改善することが、将来の脳の健康を守ることにもつながるかもしれません。心当たりのある人は専門医に相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:睡眠時無呼吸と認知症・アルツハイマー病の発症リスク(メタ解析)</p>
        <div class="viz-bars">
          <p class="bar-group-label">全認知症</p>
          <div class="bar-row">
            <span class="bar-label">無呼吸なし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:69.0%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸あり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:91.7%"></span></span>
            <span class="bar-value">1.33倍</span>
          </div>
          <p class="bar-group-label">アルツハイマー病</p>
          <div class="bar-row">
            <span class="bar-label">無呼吸なし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:69.0%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸あり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.45倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Ungvari Z, et al. GeroScience. 2025(メタ解析、ハザード比)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:無呼吸の疑いがある人・ない人での認知機能の状態(米国の集団調査)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">12.7% vs 8.0%</span>
            <span class="stat-label">軽度の認知障害(CIND)がみられた割合(無呼吸疑いあり vs なし)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">3.2% vs 2.0%</span>
            <span class="stat-label">認知症と判定された割合(無呼吸疑いあり vs なし)</span>
          </div>
        </div>
        <p class="viz-note">出典:Shieu MM, et al. J Clin Sleep Med. 2022;18(4):1177-1185(2016年Health and Retirement Study)</p>
      </div>
    `,
    sources: [
      { label: "Ungvari Z et al. “Sleep disorders increase the risk of dementia, Alzheimer's disease, and cognitive decline: a meta-analysis.” GeroScience. 2025.", url: "https://pubmed.ncbi.nlm.nih.gov/40214959/" },
      { label: "Shieu MM et al. “The association between obstructive sleep apnea risk and cognitive disorders: a population-based study.” J Clin Sleep Med. 2022;18(4):1177-1185.", url: "https://pubmed.ncbi.nlm.nih.gov/34913866/" }
    ]
  },
  {
    title: "夜勤明けの「眠れない」、実はちゃんとした治療指針があるんです",
    date: "2026-09-14",
    conclusion: "夜勤や早朝勤務で体内時計と睡眠時間がずれる「交代勤務障害」は交代勤務者の4人に1人以上にみられ、光や薬による対処法が指針として示されています。",
    body: "夜勤や早朝勤務がある人の中には、勤務が終わって疲れているのになぜか眠れない、逆に仕事中に強い眠気に襲われるという人がいます。これは「交代勤務障害」と呼ばれる立派な睡眠障害で、体内時計が示す「眠る時間」と実際に眠らなければならない時間がずれてしまうことで起こるんです。2021年に発表されたメタ解析では、夜勤を含む交代勤務者のおよそ3割がこの障害の基準を満たすと報告されています。厄介なのは、体内時計そのものはなかなかシフトに合わせて調整されにくいこと。そこで2025年にAASMが公表した新しいガイドラインでは、体内時計を無理に合わせようとするよりも、夜勤中の光の浴び方を工夫したり、必要に応じてメラトニン受容体作動薬などの薬を使ったりして、日中の不眠や眠気そのものを和らげることに重点が置かれています。「夜勤だから仕方ない」と諦めず、症状が強いなら睡眠専門医に相談してみるのも一つの手かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:交代勤務障害の有病率(勤務形態別)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">日勤中心の労働者</span>
            <span class="bar-track"><span class="bar-fill" style="width:31.5%"></span></span>
            <span class="bar-value">10.1%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">交代勤務者全体</span>
            <span class="bar-track"><span class="bar-fill" style="width:82.6%"></span></span>
            <span class="bar-value">26.5%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">夜勤を含む労働者</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">32.1%</span>
          </div>
        </div>
        <p class="viz-note">出典:Pallesen S, et al. Sleep Med Rev. 2021;56:101409(29件の研究によるメタ解析)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:交代勤務障害をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2025年</span>
            <span class="stat-label">AASMが交代勤務障害の新しい治療ガイドラインを公表した年</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約3割</span>
            <span class="stat-label">交代勤務者のうち交代勤務障害の基準を満たすとされる割合</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Management of Shift Work Disorder: An AASM Clinical Practice Guideline」", url: "https://aasm.org/wp-content/uploads/2025/08/Extrinsic-CRSWD-CPG_SWD_May2025.pdf" },
      { label: "Sleep Foundation「Shift Work Disorder: Signs, Diagnosis, and How to Manage It」", url: "https://www.sleepfoundation.org/shift-work-disorder" }
    ]
  },
  {
    title: "女性の無呼吸は見えにくい、更年期を境に急上昇するって知っていますか",
    date: "2026-09-15",
    conclusion: "女性の睡眠時無呼吸は男性と異なる症状で見逃されやすく、閉経後はそのリスクが閉経前のおよそ3.5倍に高まります。",
    body: "睡眠時無呼吸というと「大きないびきをかく中年男性」のイメージが強いかもしれませんが、実は女性の無呼吸は驚くほど見逃されやすいんです。というのも、女性に多い症状は男性の典型例とはちょっと違うから。大きないびきや呼吸停止の目撃ではなく、寝つきの悪さ、朝の頭痛、強い疲労感、気分の落ち込みといった、一見「更年期のせい」「ストレスのせい」と思われがちな症状で現れることが多いんです。実は女性ホルモンには気道を守る働きがあると考えられていて、閉経を境にそのバリアが薄れ、無呼吸のリスクは閉経前に比べておよそ3.5倍にも跳ね上がると報告されています。さらにMayo Clinicの研究では、更年期世代の女性の多くが経験するほてりや寝汗も、無呼吸リスクの高さと関係している可能性が示されました。「更年期だから仕方ない」と自己判断せず、気になる症状があれば一度相談してみると、案外あっさり原因が見つかるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:閉経前後での睡眠時無呼吸リスク(相対リスク)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">閉経前<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:28.6%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">閉経後</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">3.5倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Sleep Foundation「Sleep Apnea Symptoms in Women」</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:女性の無呼吸をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">3.5倍</span>
            <span class="stat-label">閉経後に睡眠時無呼吸になりやすくなる、閉経前と比べた倍率</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約8割</span>
            <span class="stat-label">更年期世代の女性がほてりや寝汗を経験する割合(無呼吸リスクとの関連が報告されている)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Sleep Apnea Symptoms in Women」", url: "https://www.sleepfoundation.org/sleep-apnea/sleep-apnea-symptoms-in-women" },
      { label: "Mayo Clinic News Network「Research finds hot flashes, night sweats connected to obstructive sleep apnea risk in middle-aged women」", url: "https://newsnetwork.mayoclinic.org/discussion/research-finds-hot-flashes-night-sweats-connected-to-obstructive-sleep-apnea-risk-in-middle-aged-women/" }
    ]
  },
  {
    title: "動悸を繰り返す不整脈、実は無呼吸が引き金になっているかもしれません",
    date: "2026-09-16",
    conclusion: "心房細動のある人が睡眠時無呼吸を治療せず放置すると不整脈が再発しやすく、CPAPを1年以上続けることで再発リスクを大きく下げられます。",
    body: "動悸がおさまらない、心房細動と診断されカテーテルアブレーションを受けたのに、何年か経ってまた再発してしまった——そんな人の中に、実は睡眠時無呼吸が隠れているケースが少なくないんです。呼吸が止まるたびに心臓まわりの圧力や自律神経のバランスが乱れ、それが心房を刺激して不整脈のスイッチを入れてしまうと考えられています。日本の研究チームがまとめた2025年の追跡調査では、重度の無呼吸がある心房細動患者のうち、アブレーション後にCPAPを1年以上続けられた人は無呼吸の指標(AHI)が平均37.7回から3.9回まで改善し、1年を過ぎてからの再発率も7.6%と、続けられなかった人の21.6%に比べはっきり低く抑えられていました。動悸を繰り返す人ほど、いびきや日中の眠気にも心当たりがないか振り返ると、手がかりが見つかるかもしれません。循環器と睡眠、両方の専門医に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAPを1年以上続けた場合のAHI(無呼吸低呼吸指数)の変化</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">アブレーション前</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">37.7回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">CPAP1年以上継続後</span>
            <span class="bar-track"><span class="bar-fill" style="width:10.3%"></span></span>
            <span class="bar-value">3.9回/時</span>
          </div>
        </div>
        <p class="viz-note">出典:Tanaka N, et al. J Am Heart Assoc. 2025;14:e038742(重度OSAを伴う心房細動患者、平均値)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:アブレーション1年後以降の心房細動再発率</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">CPAP長期継続群<br><span class="bar-sub">1年以上使用</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:35.2%"></span></span>
            <span class="bar-value">7.6%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">非継続群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">21.6%</span>
          </div>
        </div>
        <p class="viz-note">出典:Tanaka N, et al. J Am Heart Assoc. 2025;14:e038742(調整ハザード比0.30、95%信頼区間0.14-0.57)</p>
      </div>
    `,
    sources: [
      { label: "Tanaka N et al. “Impact of Long-Term CPAP Adherence on Recurrence After Atrial Fibrillation Ablation in Patients With Severe Sleep Apnea.” J Am Heart Assoc. 2025;14:e038742.", url: "https://www.ahajournals.org/doi/10.1161/JAHA.124.038742" },
      { label: "American Heart Association「Sleep Disorders and Atrial Fibrillation」", url: "https://www.heart.org/en/health-topics/sleep-disorders/sleep-disorders-and-afib" }
    ]
  },
  {
    title: "妊娠中のいびき、実は妊娠高血圧のサインかもしれません",
    date: "2026-09-17",
    conclusion: "妊娠中に悪化するいびきや無呼吸は妊娠高血圧症候群のリスクを高めますが、CPAP治療でそのリスクを下げられる可能性があります。",
    body: "妊娠中に「いびきがひどくなった」と感じたことはありませんか?実は妊娠中は無呼吸が起こりやすい時期なんです。大きくなったお腹で横隔膜が押し上げられ、女性ホルモンの影響で気道まわりがむくみ、喉の空気の通り道が狭くなりやすいためと考えられています。米国の大規模な追跡調査では、無呼吸のある妊婦さんはそうでない人に比べて、妊娠高血圧症候群のリスクがおよそ2.2倍、妊娠糖尿病のリスクも約1.5倍高いことが分かりました。呼吸が止まるたびに血管が収縮し、血圧が上がりやすくなることが一因とみられています。一見怖い数字ですが、朗報もあります。高リスク妊娠を対象にした臨床試験では、CPAPを使った妊婦さんのグループは、使わなかったグループより妊娠高血圧症候群を発症した割合がはっきり低かったのです。「妊娠中だから」とあきらめず、いびきや息苦しさが気になったら、産婦人科や睡眠外来に相談してみると安心につながるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:妊娠中の無呼吸と妊娠合併症のリスク(補正オッズ比)</p>
        <div class="viz-bars">
          <p class="bar-group-label">妊娠高血圧症候群</p>
          <div class="bar-row">
            <span class="bar-label">無呼吸なし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:45.0%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸あり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.22倍</span>
          </div>
          <p class="bar-group-label">妊娠糖尿病</p>
          <div class="bar-row">
            <span class="bar-label">無呼吸なし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:45.0%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸あり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:68.0%"></span></span>
            <span class="bar-value">1.51倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Louis JM, et al. Sleep Med. 2017;38:50-57(米国の全国規模コホート、補正オッズ比)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:高リスク妊娠におけるCPAP治療と妊娠高血圧症候群の発症率</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">CPAP治療群</span>
            <span class="bar-track"><span class="bar-fill" style="width:58.7%"></span></span>
            <span class="bar-value">13.1%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">通常ケア群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">22.3%</span>
          </div>
        </div>
        <p class="viz-note">出典:Tantrakul V, et al. Respir Res. 2023;24:171(多施設ランダム化比較試験)</p>
      </div>
    `,
    sources: [
      { label: "Louis JM et al. “Obstructive sleep apnea in pregnancy is associated with adverse maternal outcomes: a national cohort.” Sleep Med. 2017;38:50-57.", url: "https://pubmed.ncbi.nlm.nih.gov/29031756/" },
      { label: "Tantrakul V et al. “Treatment of obstructive sleep apnea in high risk pregnancy: a multicenter randomized controlled trial.” Respir Res. 2023;24:171.", url: "https://respiratory-research.biomedcentral.com/articles/10.1186/s12931-023-02445-y" }
    ]
  },
  {
    title: "肥満の手術を受けたら、無呼吸まで治ってしまったという人もいるんです",
    date: "2026-09-18",
    conclusion: "肥満に伴う重度の無呼吸に対して減量・代謝改善手術を行うと、患者の6割程度で無呼吸が寛解することが報告されています。",
    body: "CPAPやマウスピース、飲み薬を紹介してきましたが、実は「体重そのものを外科的に減らす」という道もあるんです。肥満外科手術(バリアトリック手術)は、胃を小さくするなどして大きな減量効果をもたらす治療で、米国睡眠医学会は2021年のガイドラインで、BMI35以上の肥満があり、CPAPを続けられない・受け入れられない無呼吸の人に手術の相談をすすめるよう推奨しています。複数の研究をまとめた解析では、手術後に無呼吸が「寛解」したと判定された人は平均で6割程度にのぼり、1時間あたりの無呼吸・低呼吸の回数もかなり大きく減ったと報告されています。ただし全員が完治するわけではなく、中等度以上の無呼吸が残る人もいるため、手術後もCPAPを併用し続けるケースは珍しくありません。あくまで治療の選択肢の一つとして、CPAPが合わない・体重管理も一緒に見直したいという人は、睡眠専門医や肥満外科の医師に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:肥満外科手術後に無呼吸が「寛解」したとされる割合(メタ解析、定義別)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">厳しい基準<br><span class="bar-sub">AHI 5未満</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:32.4%"></span></span>
            <span class="bar-value">24%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">32件・2,310人<br><span class="bar-sub">統合値</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:87.8%"></span></span>
            <span class="bar-value">65%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">緩やかな基準<br><span class="bar-sub">CPAP不要などを含む</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">74%</span>
          </div>
        </div>
        <p class="viz-note">出典:Al Oweidat K, et al. Sleep Breath. 2023;27(6):2283-2294(寛解の定義により24〜74%まで幅がある)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:手術後のAHI改善幅と手術相談の目安</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">-19.3回/時</span>
            <span class="stat-label">手術後のAHI(無呼吸低呼吸指数)の平均減少幅(32件のメタ解析、統合値)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">BMI 35以上</span>
            <span class="stat-label">AASMが手術の相談を推奨する目安(CPAPを続けられない・受け入れられない場合)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「New guideline provides clinical recommendations for surgical referral of obstructive sleep apnea patients」", url: "https://aasm.org/new-guideline-provides-clinical-recommendations-for-surgical-referral-of-obstructive-sleep-apnea-patients/" },
      { label: "Al Oweidat K et al. “Bariatric surgery and obstructive sleep apnea: a systematic review and meta-analysis.” Sleep Breath. 2023;27(6):2283-2294.", url: "https://pubmed.ncbi.nlm.nih.gov/37145243/" }
    ]
  },
  {
    title: "実は「寝る向き」を変えるだけで無呼吸が和らぐ人もいるって知っていますか",
    date: "2026-09-19",
    conclusion: "睡眠時無呼吸のある人のうち2〜3割は、仰向けをやめて横向きに眠るだけで呼吸の乱れが大きく軽くなる「体位依存性」というタイプです。",
    body: "CPAPやマウスピース、手術に近い装置までいろいろな治療法を紹介してきましたが、実は寝る姿勢を変えるだけで症状が和らぐ人もいるんです。これは「体位依存性無呼吸(POSA)」と呼ばれるタイプで、仰向けで眠るときのAHI(無呼吸低呼吸指数)が、横向きなど他の姿勢のときの少なくとも2倍になっている状態を指します。仰向けだと重力で舌の付け根が喉の奥へ落ち込みやすく、気道が塞がりやすくなるためと考えられています。対策として使われるのが「体位療法」で、腰に着けるベルト型の装置や、仰向けになった瞬間に振動で知らせてくれるデバイスなどがあります。米国睡眠医学会も、軽度の無呼吸に対する効果的で体への負担が少ない治療法として位置づけていて、CPAPと組み合わせて使われることもあります。自分がどのタイプかは検査で分かるので、「仰向けで寝るといびきがひどい」と感じる人は、専門医に相談してみると新しい選択肢が見つかるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:体位依存性無呼吸(POSA)の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">約5割</span>
            <span class="stat-label">横向きや上体を起こす姿勢で無呼吸が改善するとされるOSA患者の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">20〜30%</span>
            <span class="stat-label">仰向けの時だけ症状が出る「体位依存性無呼吸(POSA)」に該当するとされる割合</span>
          </div>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">表:POSAの定義と体位療法の位置づけ</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>項目</th><th>内容</th></tr>
            </thead>
            <tbody>
              <tr><td>POSAの定義</td><td>仰臥位のAHIが非仰臥位の少なくとも2倍</td></tr>
              <tr><td>主な対策</td><td>ベルト型・振動型の体位療法デバイス</td></tr>
              <tr><td>AASMでの位置づけ</td><td>軽度OSAへの効果的で非侵襲的な治療、CPAPとの併用も可</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Does Sleeping Sitting Up Help Sleep Apnea?」", url: "https://www.sleepfoundation.org/sleep-apnea/does-sleeping-sitting-upright-help-sleep-apnea" },
      { label: "Sleep Education (AASM)「Positional Therapy」", url: "https://sleepeducation.org/patients/positional-therapy/" }
    ]
  },
  {
    title: "2型糖尿病の陰に、実は無呼吸が隠れていることが多いって知っていますか",
    date: "2026-09-20",
    conclusion: "2型糖尿病のある人のうち、睡眠検査で確認された無呼吸の割合は平均37%、質問票による「疑いが高い」との判定はさらに多い42%にのぼると報告されています。",
    body: "「血糖コントロールがなかなか安定しない」——そんな2型糖尿病の人の背景に、実は睡眠時無呼吸が隠れていることが少なくないんです。2025年までの23件の研究をまとめた最新のメタ解析では、2型糖尿病がある人のうち、睡眠検査で無呼吸が確認された割合は平均37%、質問票で「疑いが高い」と判定された割合はさらに多い42%にのぼると報告されました。呼吸が止まるたびに交感神経が高ぶり血糖値を上げるホルモンが出やすくなるうえ、浅い眠りが続くとインスリンの効きも悪くなると考えられています。つまり無呼吸と糖尿病は、お互いを悪化させ合う厄介な関係にあるというわけです。血糖値の管理に苦労している人ほど、いびきや日中の強い眠気にも心当たりがないか振り返ってみると、思わぬ手がかりが見つかるかもしれません。CPAP治療で無呼吸を改善すると血糖コントロールが上向く例も報告されているので、気になる人は主治医や睡眠外来に相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:2型糖尿病患者における睡眠時無呼吸の割合(メタ解析)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">37%</span>
            <span class="stat-label">睡眠検査(PSG・簡易検査)で無呼吸が確認された割合(95%信頼区間 27〜49%)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">42%</span>
            <span class="stat-label">質問票で「無呼吸の疑いが高い」と判定された割合(95%信頼区間 31〜53%)</span>
          </div>
        </div>
        <p class="viz-note">出典:Sun P, et al. Can J Diabetes. 2026(23件の研究によるシステマティックレビュー・メタ回帰分析)</p>
      </div>
    `,
    sources: [
      { label: "Sun P et al. “Global prevalence and risk factors of obstructive sleep apnoea in people with diabetes: a systematic review and meta-regression.” Can J Diabetes. 2026.", url: "https://pubmed.ncbi.nlm.nih.gov/42607927/" },
      { label: "Sleep Foundation「Diabetes and Sleep: Sleep Disturbances & Coping」", url: "https://www.sleepfoundation.org/physical-health/lack-of-sleep-and-diabetes" }
    ]
  },
  {
    title: "その腕時計、実は無呼吸まで教えてくれるようになったって知っていますか",
    date: "2026-09-21",
    conclusion: "市販のスマートウォッチが中等度から重度の無呼吸を検知する機能は2024年に米国FDAの認可を受け、専門検査につなげる気づきのきっかけとして使えます。",
    body: "最近人気のスマートウォッチに、実は「無呼吸かもしれません」と教えてくれる機能があるって知っていましたか?2024年、大手メーカーのスマートウォッチに搭載された睡眠時無呼吸検知機能が、米国FDAから正式な認可を受けたんです。腕時計のセンサーで眠っている間の呼吸の乱れを記録し、中等度から重度の無呼吸の可能性を教えてくれる仕組みです。無呼吸のある620人を対象にした臨床試験では、無呼吸がある人を正しく見つけられた割合(感度)が約83%、無呼吸がない人を正しく見分けられた割合(特異度)が約88%だったと報告されています。あくまで「気づきのきっかけ」であって、確定診断ではありません。メーカー自身も、すでに診断された人や、医師の診断・治療の代わりに使うことは想定していないと説明しています。「通知が来て終わり」にせず、専門の睡眠検査につなげることが大切です。気になる通知が来たら、まずは睡眠外来に相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:スマートウォッチの無呼吸検知機能の精度(FDA認可時の臨床試験、620人)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">82.7%</span>
            <span class="stat-label">感度(無呼吸がある人を正しく検知できた割合)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">87.7%</span>
            <span class="stat-label">特異度(無呼吸がない人を正しく除外できた割合)</span>
          </div>
        </div>
        <p class="viz-note">出典:Samsung Health Monitor 睡眠時無呼吸機能の臨床試験(FDA De Novo認可時のデータ、対象は中等度〜重度OSA)</p>
      </div>
      <div class="viz">
        <p class="viz-title">表:スマートウォッチの検知機能と医療機関の検査の違い</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>スマートウォッチ機能</th><th>医療機関の検査(PSG・HSAT)</th></tr>
            </thead>
            <tbody>
              <tr><td>位置づけ</td><td>スクリーニング(気づき)</td><td>確定診断</td></tr>
              <tr><td>対象者</td><td>未診断の22歳以上の成人</td><td>症状が疑われる全年齢</td></tr>
              <tr><td>結果の扱い</td><td>受診を促す通知</td><td>AHI値による重症度判定</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Samsung Galaxy Watch sleep apnea feature receives FDA authorization」", url: "https://aasm.org/samsung-galaxy-watch-sleep-apnea-feature-receives-fda-authorization/" },
      { label: "Sleep Foundation「Samsung Watch Sleep Apnea Feature First Ever Approved by FDA」", url: "https://www.sleepfoundation.org/sleep-news/samsung-watch-sleep-apnea-feature-first-ever-approved-by-fda" }
    ]
  },
  {
    title: "「夜更かし」だと思われがちなその症状、実は体内時計の病気かもしれません",
    date: "2026-09-22",
    conclusion: "夜になっても眠れず朝も起きられない「睡眠相後退障害」は10代の7〜16%にみられ、正しいタイミングでのメラトニン投与によって改善が期待できます。",
    body: "「夜更かしぐせがひどくて」と片付けられがちですが、そこに隠れているのが「睡眠相後退障害(DSWPD)」という、れっきとした睡眠障害です。体内時計そのものが遅れているため、早く布団に入ってもなかなか寝つけず、朝はどうしても起きられません。思春期は体内時計が後ろへずれやすく、10代の7〜16%程度がこの障害にあてはまるとも報告されています。「怠けている」「夜更かしが直らない」と叱られがちですが、本人の意志の問題ではなく、体内時計のズレそのものが原因なんです。米国睡眠医学会のガイドラインでは光の浴び方の工夫に加え、就寝予定時刻の数時間前という決まったタイミングでメラトニンを少量飲むことが効果的な治療とされています。臨床試験でも、この方法を使った人はプラセボに比べて症状の改善を実感した割合がはっきり高いという結果が出ています。「朝起きられないのは自分のせい」と抱え込まず、一度専門医に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:メラトニン+行動療法による臨床的改善(二重盲検ランダム化比較試験)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:45.5%"></span></span>
            <span class="bar-value">24.0%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">メラトニン+行動療法群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">52.8%</span>
          </div>
        </div>
        <p class="viz-note">出典:Sletten TL, et al. PLoS Med. 2018;15(6):e1002587(臨床的に改善ありと判定された割合)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:睡眠相後退障害(DSWPD)の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">7〜16%</span>
            <span class="stat-label">10代のうちDSWPDに該当するとされる割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">0.5mg</span>
            <span class="stat-label">臨床試験で使われたメラトニンの用量(就寝希望時刻の1時間前に投与)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Delayed Sleep Phase Disorder」", url: "https://www.sleepfoundation.org/delayed-sleep-wake-phase-syndrome" },
      { label: "Sletten TL et al. “Efficacy of melatonin with behavioural sleep-wake scheduling for delayed sleep-wake phase disorder: A double-blind, randomised clinical trial.” PLoS Med. 2018;15(6):e1002587.", url: "https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1002587" }
    ]
  },
  {
    title: "子どものいびき、「そのうち治る」と決めつけていませんか",
    date: "2026-09-23",
    conclusion: "子どもの閉塞性睡眠時無呼吸は世界で1〜5%の子どもにみられ、アデノイド・扁桃摘出術によって検査所見や症状の大きな改善が期待できます。",
    body: "「うちの子、よくいびきをかくけど、まだ小さいから仕方ないか」——そう思って様子を見ている親御さんは多いかもしれません。でも実は子どもにも睡眠時無呼吸症候群(OSA)があり、世界の子どもの1〜5%程度にみられると報告されています。多くは扁桃腺やアデノイドが大きいことが原因で、眠っている間に気道が狭くなり呼吸が浅くなったり止まったりするんです。大人だと日中の眠気が目立ちますが、子どもの場合は落ち着きのなさや集中力の低下、成長の遅れといった形で現れやすく、ADHDと見分けがつきにくいこともあるそうです。米国の大規模な臨床試験では、軽度〜中等度のOSAがある子どもにアデノイド・扁桃摘出術を行ったグループは、経過観察のみのグループに比べて検査所見が正常化した割合がはっきり上回り、行動面の改善もみられました。「いびきくらいで」と流さず、気になる様子があれば小児科や耳鼻咽喉科に相談してみるのも一つの手かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:ポリソムノグラフィー所見の正常化率(CHAT試験、7か月後)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">経過観察群<br><span class="bar-sub">手術なし</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:58.2%"></span></span>
            <span class="bar-value">46%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">早期手術群<br><span class="bar-sub">アデノイド・扁桃摘出術</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">79%</span>
          </div>
        </div>
        <p class="viz-note">出典:Marcus CL, et al. N Engl J Med. 2013;368:2366-2376(5〜9.9歳、軽度〜中等度OSAの小児が対象)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:小児の睡眠時無呼吸をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1〜5%</span>
            <span class="stat-label">世界の子どもにおける閉塞性睡眠時無呼吸症候群の推定有病率</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">464人</span>
            <span class="stat-label">CHAT試験に参加した5〜9.9歳の子どもの人数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Pediatrics「Diagnosis and Management of Childhood Obstructive Sleep Apnea Syndrome」", url: "https://publications.aap.org/pediatrics/article/130/3/576/30284/Diagnosis-and-Management-of-Childhood-Obstructive" },
      { label: "Marcus CL et al. “A Randomized Trial of Adenotonsillectomy for Childhood Sleep Apnea.” N Engl J Med. 2013;368:2366-2376.", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1215881" }
    ]
  },
  {
    title: "いびきの治療、実は寝ている間じゃなく「日中」に行うタイプがあるって知っていますか",
    date: "2026-09-24",
    conclusion: "軽度のいびきや睡眠時無呼吸に対して、日中に舌の筋肉を電気刺激で鍛える「eXciteOSA」という治療法が米国で承認されており、臨床試験ではいびき時間が平均41%減少しました。",
    body: "いびきやごく軽い無呼吸にCPAPを使うのは大げさな気がする、という人もいるかもしれません。実は軽症向けに、寝る前ではなく「起きている間」に行う治療もあるんです。「eXciteOSA」という装置は、顎を前に出すマウスピースとは仕組みが違い、口に含んだ電極から弱い電気刺激を舌に流して筋肉を鍛えます。1日20分の装着を6週間続け、その後は週1回のメンテナンスに切り替えるだけ。米国では2021年にFDAが「いびきと軽度の無呼吸(AHI15未満)向けの初の日中治療」として承認しました。125人が参加した試験では115人が完遂し、9割の人で客観的ないびき時間が減少、平均で41%短くなったそうです。同居家族の申告でも39%減ったと報告されており、「毎晩何かを着けて寝るのは苦手」という人には気になる選択肢かもしれません。ただし中等度以上の無呼吸には向かないので、まず検査で重症度を確認し、医師に相談してみるのがよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:eXciteOSA臨床試験の結果(6週間後)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">パートナーの申告<br><span class="bar-sub">同居家族が感じたいびきの減少</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:43.3%"></span></span>
            <span class="bar-value">39%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">客観的ないびき時間<br><span class="bar-sub">測定データ上の平均減少率</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:45.6%"></span></span>
            <span class="bar-value">41%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">改善がみられた人<br><span class="bar-sub">何らかのいびき減少があった割合</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">90%</span>
          </div>
        </div>
        <p class="viz-note">出典:Baptista PM, et al. J Clin Med. 2021;10(9):1883(原発性いびき・軽度OSA患者125人が参加、115人が完遂した多施設共同試験)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:eXciteOSAの治療プロトコル</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1日20分</span>
            <span class="stat-label">起きている状態で装着する時間(導入期6週間、以降は週1回)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">AHI 15未満</span>
            <span class="stat-label">FDAが承認した対象範囲(いびき・軽度の無呼吸)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「FDA authorizes eXciteOSA device for snoring and mild sleep apnea」", url: "https://aasm.org/fda-authorizes-exciteosa-device-snoring-sleep-apnea/" },
      { label: "Baptista PM, et al. “Daytime Neuromuscular Electrical Therapy of Tongue Muscles in Improving Snoring in Individuals with Primary Snoring and Mild Obstructive Sleep Apnea.” J Clin Med. 2021;10(9):1883.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8123870/" }
    ]
  },
  {
    title: "夜中の胸焼け、実は無呼吸のサインかもしれません",
    date: "2026-09-25",
    conclusion: "睡眠時無呼吸のある人はない人に比べてGERD(胃食道逆流症)を合併しやすく、両者は互いを悪化させ合う関係にあることが分かっています。",
    body: "夜中に胸焼けで目が覚める、酸っぱいものが喉に上がってくる感じがする——そんな経験、実は無呼吸が関わっているかもしれません。米国の大規模な入院患者データを使った調査では、GERD(胃食道逆流症)のある人のうち12.21%が無呼吸も併せ持ち、これは一般人口でのOSAの割合のおよそ3倍にあたるそうです。逆に無呼吸のある人では、ない人に比べてGERDがおよそ2倍多く見られたとも報告されています。仕組みとしては、呼吸が止まった拍子に胸の中の圧力が急に下がり、胃の内容物が食道へ引き戻されやすくなると考えられています。さらに逆流による喉の刺激で目が覚めやすくなり、無呼吸もかえって悪化しやすいという悪循環です。実際、CPAP治療を続けると夜間の逆流症状が和らいだという報告もあります。胸焼けと同時にいびきや日中の眠気にも心当たりがあるなら、消化器内科だけでなく睡眠外来にも相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:GERD(胃食道逆流症)患者における睡眠時無呼吸(OSA)の併存傾向</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">一般人口<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:33.3%"></span></span>
            <span class="bar-value">1.0倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">GERD患者</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">約3.0倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Mahfouz R, et al. Cureus. 2022;14(3):e22810(米国全国入院患者データベース、GERD患者におけるOSA併存率と一般人口の比較)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:GERDとOSAをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">12.21%</span>
            <span class="stat-label">GERD患者のうち睡眠時無呼吸(OSA)も併せ持っていた割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約2倍</span>
            <span class="stat-label">OSAのある人で、ない人と比べてGERDがみられた頻度</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Mahfouz R et al. “The Relationship Between Obstructive Sleep Apnea (OSA) and Gastroesophageal Reflux Disease (GERD) in Inpatient Settings: A Nationwide Study.” Cureus. 2022;14(3):e22810.", url: "https://pubmed.ncbi.nlm.nih.gov/35399477/" },
      { label: "Sleep Foundation「How to Sleep Better with Acid Reflux」", url: "https://www.sleepfoundation.org/physical-health/gerd-and-sleep" }
    ]
  },
  {
    title: "無呼吸なのに、いびきをかかない人もいるって知っていますか",
    date: "2026-09-26",
    conclusion: "同じ「無呼吸」でも、脳が呼吸の指令そのものを止めてしまう「中枢性」というタイプがあり、心不全の人では治療法の選び方が生死を分けることもあります。",
    body: "これまで紹介してきた無呼吸は、喉の奥が物理的にふさがる「閉塞性(OSA)」というタイプでした。でも実は、脳が「呼吸をしなさい」という指令そのものを一時的に出し忘れてしまう「中枢性睡眠時無呼吸(CSA)」というタイプもあるんです。気道はふさがっていないので、いびきをあまりかかないまま呼吸が止まることも多く、周りも本人も気づきにくいのが特徴です。CSAは心不全の人に多く、心不全患者のおよそ3〜5割にみられるとも報告されています。厄介なのは、CPAPに似た「ASV」という機器で心臓の働きが弱った心不全患者の呼吸を無理に整えようとした大規模な臨床試験で、むしろ死亡リスクが上がってしまったという意外な結果が出たこと。良かれと思った治療が裏目に出ることもあるという、医療の難しさを教えてくれる話です。だからこそ自己判断で機器を選ばず、専門医の検査を通して自分の無呼吸のタイプを正しく見極めることが何より大切なんです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:主な無呼吸のタイプ比較</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>閉塞性(OSA)</th><th>中枢性(CSA)</th></tr>
            </thead>
            <tbody>
              <tr><td>原因</td><td>喉の奥が物理的に塞がる</td><td>脳からの呼吸の指令が一時的に止まる</td></tr>
              <tr><td>いびき</td><td>大きいことが多い</td><td>目立たないことも多い</td></tr>
              <tr><td>多い背景</td><td>肥満・顎の形など</td><td>心不全・脳卒中など</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:SERVE-HF試験 ASV治療群の死亡リスク(対照群を基準としたハザード比)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">対照群<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:74.6%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">ASV治療群<br><span class="bar-sub">全死亡</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:95.5%"></span></span>
            <span class="bar-value">1.28倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">ASV治療群<br><span class="bar-sub">心血管死亡</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.34倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Cowie MR, et al. N Engl J Med. 2015;373:1095-1105(SERVE-HF試験、心不全患者を対象としたハザード比)</p>
      </div>
    `,
    sources: [
      { label: "Cowie MR et al. “Adaptive Servo-Ventilation for Central Sleep Apnea in Systolic Heart Failure.” N Engl J Med. 2015;373:1095-1105.", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1506459" },
      { label: "Mayo Clinic「Central sleep apnea - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/central-sleep-apnea/symptoms-causes/syc-20352109" }
    ]
  },
  {
    title: "睡眠時無呼吸、実は男性機能にも影響しているって知っていますか",
    date: "2026-09-27",
    conclusion: "睡眠時無呼吸のある男性はED(勃起機能障害)を高い割合で併発しやすく、CPAP治療によって症状が改善することがあります。",
    body: "「なんだか元気が出ない」と感じている男性の中に、実は睡眠時無呼吸が関わっている人がいるかもしれません。2026年に発表されたメタ解析では、無呼吸の重症度を示すAHI(無呼吸低呼吸指数)が高い人ほど勃起機能の質問票の点数が低くなる傾向がはっきり示されました。対象研究では、無呼吸のある人のうちEDを伴う割合は59〜69%にもおよぶそうです。呼吸が止まるたびに血中の酸素が下がり、それが繰り返されることで血管や神経の働きに影響するのが背景と考えられています。ここで朗報なのが、CPAP治療の効果です。米国の軍病院で新たに無呼吸と診断された男性を調べた調査では、治療開始時にEDがあった人のうち、軽度では半数以上、中等度や重度でも約3割の人がCPAP使用後に改善を実感したと報告されています。「歳のせいかな」で片付けず、いびきや眠気にも心当たりがあるなら、一度睡眠外来に相談してみると、思わぬ改善につながるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:OSA患者におけるEDの基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">59〜69%</span>
            <span class="stat-label">無呼吸のある人のうちEDを併発していた割合(メタ解析、研究間の範囲)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">43.5%</span>
            <span class="stat-label">新たに無呼吸と診断されCPAPを開始した男性のうちEDがあった割合</span>
          </div>
        </div>
        <p class="viz-note">出典:Pang KH, et al. Int J Impot Res. 2026(メタ解析、7研究・594人)/ AASM発表(米国の軍病院での調査、92人)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:CPAP使用後にEDの改善を実感した割合(重症度別)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">軽度のED</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">54%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">中等度のED</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:53.7%"></span></span>
            <span class="bar-value">29%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">重度のED</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:50.0%"></span></span>
            <span class="bar-value">27%</span>
          </div>
        </div>
        <p class="viz-note">出典:American Academy of Sleep Medicine「Men using CPAP see improvement in sexual function, satisfaction」</p>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Men using CPAP see improvement in sexual function, satisfaction」", url: "https://aasm.org/men-using-cpap-see-improvement-in-sexual-function-satisfaction/" },
      { label: "Pang KH, Tong KS, Muneer A, et al. “The association between obstructive sleep apnoea and erectile dysfunction: a systematic review and meta-analysis.” Int J Impot Res. 2026.", url: "https://www.nature.com/articles/s41443-026-01315-7" }
    ]
  },
  {
    title: "睡眠時無呼吸、実は「聞こえ」にも影響しているって知っていますか",
    date: "2026-09-29",
    conclusion: "睡眠時無呼吸のある人はない人に比べて難聴になりやすく、8年間の追跡調査では新たに難聴を発症するリスクが約1.3倍高いという結果も出ています。",
    body: "「最近テレビの音量を上げがち」「電話の声が聞き取りにくい」——それ、加齢のせいだけじゃないかもしれません。睡眠時無呼吸のある人はない人に比べて難聴になりやすいことが、20件の研究をまとめたメタ解析で示されており、特に中音域の聞こえにくさが目立つ傾向がありました。さらに米国の高齢者を8年間追跡した調査でも、無呼吸のリスクが高い人はそうでない人に比べ、新たに難聴を発症するリスクが約1.3倍高いという結果が出ています。呼吸が止まるたびに血中の酸素が下がり、それが繰り返されることで内耳の聴覚を支える細胞にダメージが及ぶのではと考えられています。加えて、いびきそのものの大きな音が耳に負担をかけている可能性も指摘されています。「聞こえ」の変化は年のせいと片付けられがちですが、背景にいびきや無呼吸が隠れていることもあるんです。耳鼻科の検査と合わせて、睡眠外来にも相談してみると新しい発見があるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:睡眠時無呼吸(OSA)と難聴の関連(20件のメタ解析、オッズ比)</p>
        <div class="viz-bars">
          <p class="bar-group-label">中音域の聞こえにくさ</p>
          <div class="bar-row">
            <span class="bar-label">無呼吸なし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:65.8%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸あり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.52倍</span>
          </div>
          <p class="bar-group-label">高音域の聞こえにくさ</p>
          <div class="bar-row">
            <span class="bar-label">無呼吸なし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:65.8%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸あり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:78.3%"></span></span>
            <span class="bar-value">1.19倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Kasemsuk N, et al. Otolaryngol Head Neck Surg. 2022(20件・34,442人のメタ解析、オッズ比)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:難聴とOSAをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1.34倍</span>
            <span class="stat-label">無呼吸リスクが高い高齢者が8年間で新たに難聴を発症した調整ハザード比</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">34,442人</span>
            <span class="stat-label">OSAと難聴の関連を調べた20件の研究を統合したメタ解析の対象者数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Jiang K, et al. “Obstructive sleep apnea and functional hearing loss over 8 years: results from the National Health and Aging Trends Study.” Am J Epidemiol. 2026;195(6):1563.", url: "https://pubmed.ncbi.nlm.nih.gov/41526194/" },
      { label: "Sleep Foundation「New Studies Link Sleep Problems and Hearing Loss」", url: "https://www.sleepfoundation.org/sleep-news/new-studies-link-sleep-problems-and-hearing-loss" }
    ]
  },
  {
    title: "自分の無呼吸リスク、実は8つの質問でざっくり分かるんです",
    date: "2026-09-30",
    conclusion: "STOP-Bangという8項目の簡単な質問票を使うと、専門検査を受けなくても自分の無呼吸リスクをある程度見積もることができます。",
    body: "「自分はどれくらい無呼吸のリスクがあるんだろう」そんな疑問に答えてくれるのが、STOP-Bang(ストップ・バン)という問診票です。いびき(S)、日中の疲労感(T)、呼吸停止を指摘された経験(O)、高血圧(P)、体格(B)、年齢(A)、首まわりの太さ(N)、性別(G)の8項目にYes/Noで答えるだけの、シンプルな仕組みなんです。もともと手術前の患者さんのリスクを見積もるために作られたものですが、その後の検証研究で、当てはまる項目が3つ以上だと中等度以上の無呼吸を9割以上の精度で拾い上げられると確認されています。当てはまる項目が多いほど、実際に無呼吸がある確率もじわじわ上がっていくんです。あくまで簡易的な目安で診断そのものではありませんが、「病院に行くべきか迷っている」人には背中を押してくれる材料になるはず。気になる項目が多かった人は、一度睡眠外来やCPAPを扱うクリニックに相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:STOP-Bang問診票の8項目(自己チェック用)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>項目</th><th>チェック内容</th></tr>
            </thead>
            <tbody>
              <tr><td>S(いびき)</td><td>大きないびきをかく</td></tr>
              <tr><td>T(疲労感)</td><td>日中に強い疲れ・眠気がある</td></tr>
              <tr><td>O(無呼吸の目撃)</td><td>睡眠中に呼吸が止まると指摘された</td></tr>
              <tr><td>P(高血圧)</td><td>高血圧の治療を受けている</td></tr>
              <tr><td>B(体格)</td><td>BMIが35を超える</td></tr>
              <tr><td>A(年齢)</td><td>50歳を超える</td></tr>
              <tr><td>N(首まわり)</td><td>首まわりが太い(目安:男性43cm・女性41cm超)</td></tr>
              <tr><td>G(性別)</td><td>男性である</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:スコアが上がるほど無呼吸の確率も上がる</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">18%→60%</span>
            <span class="stat-label">スコアが0〜2から7〜8に上がると、中等度以上の無呼吸がある確率もこれだけ上昇</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">93%</span>
            <span class="stat-label">スコア3以上で中等度以上の無呼吸(AHI 15超)を見つけ出す感度</span>
          </div>
        </div>
        <p class="viz-note">出典:Chung F, et al. Chest. 2016;149(3):631-638</p>
      </div>
    `,
    sources: [
      { label: "Chung F et al. “STOP-Bang Questionnaire: A Practical Approach to Screen for Obstructive Sleep Apnea.” Chest. 2016;149(3):631-638.", url: "https://pubmed.ncbi.nlm.nih.gov/26378880/" },
      { label: "Sleep Foundation「STOP-Bang Score」", url: "https://www.sleepfoundation.org/sleep-apnea/stop-bang-score" }
    ]
  },
  {
    title: "いくら寝ても眠気が取れない、それって「特発性過眠症」という病気かもしれません",
    date: "2026-10-01",
    conclusion: "いくら長く眠っても眠気が取れない「特発性過眠症」という病気があり、2021年に米国で世界初の治療薬が承認されました。",
    body: "いくら長く眠っても、日中の強烈な眠気がどうしても取れない——そんな症状に心当たりはありませんか?これまでの記事で紹介してきた日中の眠気の多くは、無呼吸によって眠りが細切れになることが原因でした。でも実は、呼吸にも睡眠時間にも問題がないのに原因不明の眠気が続く「特発性過眠症」という、全く別の病気もあるんです。1日に11〜14時間も眠ってしまうことがあり、たっぷり昼寝をしても全くスッキリしない、起きた直後にひどくぼーっとして混乱してしまう「睡眠酩酊」が起きることも少なくありません。原因は今のところはっきり分かっておらず、10〜30代の若い世代、特に女性に多いとされています。長年治療薬がない病気でしたが、2021年に米国でこの病気に向けた世界初の飲み薬が承認され、治療の選択肢がようやく広がり始めました。「ただの寝不足」や「怠け」と誤解されやすい病気なので、心当たりがあれば睡眠専門医に相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:無呼吸による眠気と特発性過眠症の違い</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>無呼吸(OSA)による眠気</th><th>特発性過眠症</th></tr>
            </thead>
            <tbody>
              <tr><td>原因</td><td>呼吸停止による眠りの分断</td><td>原因不明</td></tr>
              <tr><td>睡眠時間</td><td>長くても熟睡感がない</td><td>1日11〜14時間と長い</td></tr>
              <tr><td>昼寝の効果</td><td>比較的スッキリすることも</td><td>長時間寝てもスッキリしない</td></tr>
              <tr><td>治療の基本</td><td>CPAPなどで気道を確保</td><td>2021年承認の飲み薬など</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:特発性過眠症をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">11〜14時間</span>
            <span class="stat-label">特発性過眠症の人が1日に眠る時間の目安</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2021年</span>
            <span class="stat-label">米国FDAが特発性過眠症向けの治療薬を世界で初めて承認した年</span>
          </div>
        </div>
        <p class="viz-note">出典:Sleep Foundation「Idiopathic Hypersomnia」、AASM「FDA approves new indication for Xywav for idiopathic hypersomnia」</p>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Idiopathic Hypersomnia」", url: "https://www.sleepfoundation.org/hypersomnia/idiopathic-hypersomnia" },
      { label: "American Academy of Sleep Medicine「FDA approves new indication for Xywav for idiopathic hypersomnia」", url: "https://aasm.org/fda-approves-new-indication-for-xywav-for-idiopathic-hypersomnia/" }
    ]
  },
  {
    title: "全盲の人に多い「非24時間」の体内時計のズレ、実は治療薬があるんです",
    date: "2026-10-02",
    conclusion: "全盲の人の半数以上にみられる「非24時間睡眠覚醒障害」は、タシメルテオンという薬を毎日決まった時刻に飲み続けることで体内時計を24時間周期に同調させられます。",
    body: "私たちの体内時計は、本来24時間よりわずかに長い周期で動いています。毎朝光を浴びることで、このズレが24時間にリセットされているんですが、目から光の刺激が届かない全盲の人ではこのリセットがうまく働きません。その結果、眠くなる時間も起きる時間も毎日少しずつ後ろへずれていってしまうんです。これが「非24時間睡眠覚醒障害」で、全盲の人の半数以上にみられるとされています。体内時計と実際の生活時間がたまたま合う時期は調子よく過ごせても、数週間後にはずれが大きくなり、強い眠気や不眠が周期的に押し寄せ、仕事や学業にも影響しがちです。長らく有効な治療は限られていましたが、2014年に米国でタシメルテオンという薬が承認され、臨床試験でも体内時計が24時間に同調する割合がプラセボよりはっきり高いと確認されています。「夜型だから仕方ない」では片付けられない症状かもしれないので、思い当たる人は睡眠外来に相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:タシメルテオンによる体内時計の同調率(SET試験、投与1か月時点)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:15%"></span></span>
            <span class="bar-value">3%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">タシメルテオン群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">20%</span>
          </div>
        </div>
        <p class="viz-note">出典:Lockley SW, et al. Lancet. 2015;386:1754-1764(SET試験、投与1か月時点での体内時計の同調率)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:非24時間睡眠覚醒障害をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">50%超</span>
            <span class="stat-label">全盲の人のうち非24時間睡眠覚醒障害がみられるとされる割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2014年</span>
            <span class="stat-label">米国FDAがタシメルテオンを本症の治療薬として承認した年</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Education (AASM)「Non-24-Hour Sleep Wake Rhythm」", url: "https://sleepeducation.org/sleep-disorders/non-24-hour-sleep-wake-rhythm/" },
      { label: "Lockley SW et al. “Tasimelteon for non-24-hour sleep-wake disorder in totally blind people (SET and RESET): two multicentre, randomised, double-masked, placebo-controlled phase 3 trials.” Lancet. 2015;386:1754-1764.", url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(15)60031-9/abstract" }
    ]
  },
  {
    title: "心不全に伴う無呼吸を治すはずの機械が、実は逆効果だったことがあるんです",
    date: "2026-10-03",
    conclusion: "心不全に伴う「中枢性」無呼吸にASVという呼吸補助機器を使うと、かえって死亡リスクが上がることが大規模臨床試験で示されました。",
    body: "睡眠中に呼吸が止まる「無呼吸」には、喉が塞がる閉塞性(OSA)のほかに、脳から呼吸筋への指令が途切れる「中枢性睡眠時無呼吸」というタイプもあるんです。心臓のポンプ機能が落ちた心不全の人に多く、呼吸が徐々に強まってまた弱まる「チェーンストークス呼吸」という独特のパターンを示します。CPAPだけでは抑えきれないことがあり、呼吸の強さを機械が自動調整する「ASV(適応補助換気)」という装置が開発されました。ところが2015年の大規模臨床試験で、収縮機能が大きく低下した心不全患者にASVを使ったグループのほうが、使わなかったグループより心血管死や全死亡のリスクが高いという、予想外の結果が出てしまったんです。これを受け、現在は左室駆出率が低い心不全患者への新規のASV使用は控えるよう勧められています。普段のOSAへのCPAP治療とは別の話なので、心当たりがある人は自己判断で機器を選ばず専門医の指示に従いましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:ASV治療群と対照群の死亡リスク(SERVE-HF試験、ハザード比)</p>
        <div class="viz-bars">
          <p class="bar-group-label">全死亡</p>
          <div class="bar-row">
            <span class="bar-label">対照群<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:74.6%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">ASV群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:95.5%"></span></span>
            <span class="bar-value">1.28倍</span>
          </div>
          <p class="bar-group-label">心血管死</p>
          <div class="bar-row">
            <span class="bar-label">対照群<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:74.6%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">ASV群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.34倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Cowie MR, et al. N Engl J Med. 2015;373:1095-1105(ハザード比、中央値31か月の追跡)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:SERVE-HF試験の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1,325人</span>
            <span class="stat-label">試験に参加した慢性心不全患者の人数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">45%以下</span>
            <span class="stat-label">参加条件となった左室駆出率の基準</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Cowie MR et al. “Adaptive Servo-Ventilation for Central Sleep Apnea in Systolic Heart Failure.” N Engl J Med. 2015;373:1095-1105.", url: "https://pubmed.ncbi.nlm.nih.gov/26323938/" },
      { label: "Mayo Clinic「Central sleep apnea - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/central-sleep-apnea/symptoms-causes/syc-20352109" }
    ]
  },
  {
    title: "睡眠時無呼吸、実は緑内障のリスクとも関係しているって知っていますか",
    date: "2026-10-04",
    conclusion: "睡眠時無呼吸のある人はない人より緑内障になりやすく、CPAPを使う重症の人ほどそのリスクは高い傾向がみられます。",
    body: "「CPAPを頑張って続けているのに、緑内障になりやすいなんて」と驚く人もいるかもしれません。2026年に発表された、米国の医療記録1,250万人以上を使った大規模な観察研究で、無呼吸のある人はない人に比べて緑内障になるリスクが明らかに高く、しかもCPAPを使っている人ではそのリスクがさらに高いという結果が出ました。ただし誤解しないでほしいのは、「CPAPのせいで緑内障になる」という話ではない点です。研究チームによれば、CPAPを使う人はもともと無呼吸が重く体への負担も大きかった可能性が高く、それが緑内障リスクを押し上げたと考えられています。実際、絶対的なリスクの差はそこまで大きくなく、10年間の発症率も数パーセントの差に留まっています。無呼吸が視神経への血流に影響することは以前から指摘されてきました。CPAPをやめる理由にはならないので、治療は続けつつ、定期的な眼科検診も忘れずに受けておくと安心です。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:睡眠時無呼吸と緑内障発症リスク(調整ハザード比)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">対照群<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:47.6%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸<br><span class="bar-sub">CPAP未使用</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:60.5%"></span></span>
            <span class="bar-value">1.27倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸<br><span class="bar-sub">CPAP使用</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.10倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Nishida T, et al. Ophthalmology Glaucoma. 2026(電子カルテデータに基づく大規模コホート研究、調整ハザード比)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1,251万人超</span>
            <span class="stat-label">睡眠時無呼吸の評価を受けた成人のうち、解析対象となった人数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">3.86%</span>
            <span class="stat-label">CPAPを使用する無呼吸患者における10年後の緑内障発症率(対照群は1.58%)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Nishida T et al. “Positive Airway Pressure and Long-Term Glaucoma Risk in Obstructive Sleep Apnea: A Cohort Study.” Ophthalmology Glaucoma. 2026.", url: "https://pubmed.ncbi.nlm.nih.gov/42235822/" },
      { label: "Sleep Education (AASM)「Sleep apnea may increase risk of blindness」", url: "https://sleepeducation.org/sleep-apnea-may-increase-risk-blindness/" }
    ]
  },
  {
    title: "そのCPAP洗浄グッズ、オゾンや紫外線を使うタイプには実は注意が必要なんです",
    date: "2026-10-05",
    conclusion: "オゾンガスや紫外線を使ったCPAP洗浄機器は米国FDAの承認を受けておらず、安全性が確認されていないため、石けんと水での基本の洗浄が推奨されています。",
    body: "毎日使うCPAPのマスクやチューブ、できるだけきれいに保ちたいですよね。そこで人気なのが、オゾンガスや紫外線(UV)を使って除菌をうたう据え置き型の洗浄機器です。でも実はこれらの機器、米国FDAの承認を受けたものではないんです。FDAは2020年、安全性や効果が確認されていないとして注意を呼びかけました。2017〜2019年には、オゾンガス式の製品を使った患者から咳や呼吸困難、鼻の刺激、頭痛、喘息発作などの訴えが11件報告されたそうです。オゾンガスは濃度が高いと呼吸器に負担をかけ、UV光も使い方を誤れば火傷や目のダメージにつながりかねません。FDAが勧めているのは拍子抜けするほどシンプルな方法で、CPAPメーカーの説明書どおりマスクやチューブを石けんと水で定期的に洗うことなんです。便利グッズに頼りたくなる気持ちは分かりますが、特別な洗浄機器を買う前に、まず基本のお手入れを見直してみるのがよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:CPAPの洗浄方法比較</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>方法</th><th>FDAの位置づけ</th></tr>
            </thead>
            <tbody>
              <tr><td>石けんと水(メーカー推奨)</td><td>推奨される基本の洗浄方法</td></tr>
              <tr><td>オゾンガス式洗浄機</td><td>未承認、呼吸器症状の報告あり</td></tr>
              <tr><td>紫外線(UV)式洗浄機</td><td>未承認、安全性・効果とも未確認</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:FDAが注意を呼びかけた背景データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">11件</span>
            <span class="stat-label">2017〜2019年にオゾンガス式製品の使用後に報告された呼吸器症状などの件数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2020年</span>
            <span class="stat-label">FDAがオゾン・UV式のCPAP洗浄機器について安全性情報を発表した年</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "FDA「Do You Need a Device That Claims to Clean a CPAP Machine?」", url: "https://www.fda.gov/consumers/consumer-updates/do-you-need-device-claims-clean-cpap-machine" },
      { label: "American Academy of Sleep Medicine「FDA safety: CPAP cleaning devices (ozone, ultraviolet light)」", url: "https://aasm.org/fda-safety-cpap-cleaning-devices-ozone-ultraviolet-light/" }
    ]
  },
  {
    title: "CPAPが合わない人に、実は「鼻に貼るだけ」のシートという選択肢もあるんです",
    date: "2026-10-06",
    conclusion: "鼻に貼るだけの使い捨て弁デバイス「nasal EPAP」は軽度〜中等度の無呼吸に有効で、臨床試験では無呼吸低呼吸指数が平均53%改善したと報告されています。",
    body: "CPAPのマスクがどうしても苦手、という人は意外と多いものです。そんな人向けに「nasal EPAP」という、鼻に貼るだけの使い捨てデバイスがあるって知っていますか。製品名は「Provent」で、米国では2009年にFDAの承認を受けています。仕組みは単純で、小さな一方向弁を鼻の穴に貼りつけ、息を吸うときはほぼ抵抗なく空気を通しますが、吐くときだけ弁が閉じて抵抗が生まれるんです。この吐く息の圧力が気道を内側から支え、塞がるのを防ぐと考えられています。18件の研究を統合した解析では、無呼吸低呼吸指数(AHI)が平均27.3回から12.8回まで、53%ほど改善したそうです。日中の眠気を測る尺度も改善したと報告されています。ただし効果が出るのは半数程度ともされています。マスクなしで試せる手軽さは魅力なので、CPAPがつらいと感じている人は、一度医師に相談してみる価値があるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:nasal EPAP使用によるAHI(無呼吸低呼吸指数)の変化</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">使用前</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">27.3回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">使用後</span>
            <span class="bar-track"><span class="bar-fill" style="width:46.8%"></span></span>
            <span class="bar-value">12.8回/時</span>
          </div>
        </div>
        <p class="viz-note">出典:Riaz M, et al. Sleep Disord. 2015(18件の研究、計920人のデータを統合したメタ解析のうちAHIを報告した345人の平均値)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">53.2%</span>
            <span class="stat-label">メタ解析におけるAHIの平均相対改善率</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2009年</span>
            <span class="stat-label">米国でProvent(nasal EPAP)がFDAの承認を受けた年</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Riaz M, et al. “Nasal Expiratory Positive Airway Pressure Devices (Provent) for OSA: A Systematic Review and Meta-Analysis.” Sleep Disord. 2015.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4699057/" },
      { label: "Berry RB, Kryger MH, Massie CA. “A Novel Nasal Expiratory Positive Airway Pressure (EPAP) Device for the Treatment of Obstructive Sleep Apnea: A Randomized Controlled Trial.” SLEEP. 2011;34(4):479-485.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3065258/" }
    ]
  },
  {
    title: "COPDと無呼吸が重なる『二重苦』、実は治療でちゃんと取り戻せるんです",
    date: "2026-10-07",
    conclusion: "COPDと睡眠時無呼吸を併発する「オーバーラップ症候群」は未治療だと死亡リスクが上がりますが、CPAP治療を受けるとCOPD単独とほぼ同じ水準まで戻ることが分かっています。",
    body: "COPD(慢性閉塞性肺疾患)は、タバコの煙などで肺そのものが傷み、息苦しさや咳が続く病気です。実はCOPDの患者さんの中には、睡眠時無呼吸も併せ持つ人が少なくありません。この組み合わせは「オーバーラップ症候群」と呼ばれています。スペインで651人を9.4年間追跡した研究では、無呼吸を併発しながら未治療だった人は、COPD単独の人に比べて死亡リスクが1.79倍、入院が必要になるほどの急性増悪のリスクも1.70倍高いと報告されました。日中は肺そのものが酸素を取り込みにくく、夜は無呼吸でさらに酸素が下がる「二重の負担」が重なるためと考えられています。ただし朗報もあり、同じ研究でCPAP治療を受けていたオーバーラップ症候群の人は、死亡リスクも増悪リスクもCOPD単独の人とほぼ同じ水準まで下がっていました。COPDの治療中に「いびきがひどい」「日中も眠い」と感じるなら、睡眠外来にも相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:オーバーラップ症候群のリスク(COPD単独を基準とした相対リスク、9.4年追跡)</p>
        <div class="viz-bars">
          <p class="bar-group-label">死亡リスク</p>
          <div class="bar-row">
            <span class="bar-label">COPD単独<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:55.9%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">オーバーラップ<br><span class="bar-sub">CPAP未治療</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.79倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">オーバーラップ<br><span class="bar-sub">CPAP治療群</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:55.9%"></span></span>
            <span class="bar-value">基準と同程度</span>
          </div>
          <p class="bar-group-label">急性増悪による入院リスク</p>
          <div class="bar-row">
            <span class="bar-label">COPD単独<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:58.8%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">オーバーラップ<br><span class="bar-sub">CPAP未治療</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.70倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">オーバーラップ<br><span class="bar-sub">CPAP治療群</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:58.8%"></span></span>
            <span class="bar-value">基準と同程度</span>
          </div>
        </div>
        <p class="viz-note">出典:Marin JM, et al. Am J Respir Crit Care Med. 2010;182(3):325-331(651人、追跡期間中央値9.4年、調整相対リスク)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:オーバーラップ症候群の併発率(系統的レビュー、38研究・約27,064人)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">7.6〜55.7%</span>
            <span class="stat-label">睡眠時無呼吸の患者のうち、COPDも併せ持つ割合(研究間の幅)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2.9〜65.9%</span>
            <span class="stat-label">COPDの患者のうち、睡眠時無呼吸も併せ持つ割合(研究間の幅)</span>
          </div>
        </div>
        <p class="viz-note">出典:Czerwaty K, et al. Biomedicines. 2023;11(1):16</p>
      </div>
    `,
    sources: [
      { label: "Marin JM, Soriano JB, Carrizo SJ, Boldova A, Celli BR. “Outcomes in Patients with Chronic Obstructive Pulmonary Disease and Obstructive Sleep Apnea: The Overlap Syndrome.” Am J Respir Crit Care Med. 2010;182(3):325-331.", url: "https://pubmed.ncbi.nlm.nih.gov/20378728/" },
      { label: "Czerwaty K, Dżaman K, Sobczyk KM, Sikorska KI. “The Overlap Syndrome of Obstructive Sleep Apnea and Chronic Obstructive Pulmonary Disease: A Systematic Review.” Biomedicines. 2023;11(1):16.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9856172/" }
    ]
  },
  {
    title: "重い肥満のある人の息苦しさ、実は『肥満低換気症候群』が隠れているかもしれません",
    date: "2026-10-08",
    conclusion: "肥満低換気症候群は日中も呼吸が浅く二酸化炭素がたまる病気で、治療を始めないと死亡リスクが無治療の肥満の人の4倍にもなります。",
    body: "肥満低換気症候群(OHS)は、高度な肥満のある人の一部にみられる病気で、起きているあいだも呼吸が浅くなり、血液中に二酸化炭素がたまってしまうんです。無呼吸(OSA)と似ていますが、肥満とOSAはお互いにリスクを高め合う関係にあり、日中も二酸化炭素がたまるのがOHSの特徴です。症状は強い眠気やだるさ、頭痛など地味なものが多く、「ただの疲れ」で片付けられやすいのが厄介なところ。米国の調査では、入院患者のうちOHSと分かった人で退院時に治療が始められていたのはわずか13%、18か月後の死亡率はOHSのない肥満の人の9%に対して23%、ハザード比で4倍にものぼっていました。裏を返せば、早く見つけて治療を始めれば予後を大きく変えられるということです。CPAPや、それでも不十分な場合は非侵襲的陽圧換気(NIV)という選択肢もあるので、強い眠気が続く高度肥満の人は、睡眠外来に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:退院後18か月の死亡率(肥満患者の追跡調査)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">肥満のみ<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:39.1%"></span></span>
            <span class="bar-value">9%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">肥満低換気症候群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">23%</span>
          </div>
        </div>
        <p class="viz-note">出典:Nowbar S, et al. Am J Med. 2004;116(1):1-7(退院後18か月の死亡率、ハザード比4.0、95%信頼区間1.5-10.4)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:肥満低換気症候群をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">13%</span>
            <span class="stat-label">入院したOHS患者のうち、退院時に治療(CPAPやNIVなど)が開始されていた割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">4.0倍</span>
            <span class="stat-label">OHSのある人の死亡ハザード比(肥満のみの人を基準とした場合)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Pickwickian Syndrome (Obesity Hypoventilation Syndrome)」", url: "https://www.sleepfoundation.org/sleep-apnea/pickwickian-syndrome" },
      { label: "Nowbar S, Burkart KM, Gonzales R, et al. “Obesity-Associated Hypoventilation in Hospitalized Patients: Prevalence, Effects, and Outcome.” Am J Med. 2004;116(1):1-7.", url: "https://pubmed.ncbi.nlm.nih.gov/14706658/" }
    ]
  },
  {
    title: "痛み止めのオピオイドを長く使っていると、実は呼吸のパターンまで変わってしまうかもしれません",
    date: "2026-10-09",
    conclusion: "医療用オピオイドを長く使うと脳の呼吸指令が乱れやすくなり、高用量では約9割に不規則な呼吸パターンがみられたと報告されています。",
    body: "がんの痛みや慢性的な腰痛などで、オピオイド系の痛み止めを長期間使っている人は少なくありません。実はこのオピオイド、睡眠中の呼吸パターンまで変えてしまうことがあるんです。ふつうのOSA(閉塞性睡眠時無呼吸)は喉の奥が塞がって起こりますが、オピオイドが引き起こすのは脳からの呼吸指令そのものが乱れる「中枢性」のタイプで、呼吸の深さがバラバラになる「運動失調性呼吸」と呼ばれるパターンになりがちです。米国の研究では、長期オピオイド使用者の70%にこの不規則な呼吸がみられた一方、同じ年齢・体格の非使用者では5%にとどまりました。しかもモルヒネ換算で1日200mg以上の高用量になると、その割合は92%まで跳ね上がったそうです。厄介なのは、このタイプにはふつうのCPAPがあまり効かないことがある点です。オピオイドを使っていて日中の眠気やいびきが気になる人は、自己判断で薬をやめず、まず主治医や睡眠専門医に相談してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:NREM睡眠中の不規則な呼吸(運動失調性呼吸)がみられた割合</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">非使用群<br><span class="bar-sub">対照</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:7.1%"></span></span>
            <span class="bar-value">5.0%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">慢性オピオイド<br><span class="bar-sub">使用群</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">70%</span>
          </div>
        </div>
        <p class="viz-note">出典:Walker JM, et al. J Clin Sleep Med. 2007;3(5):455-461(各60人の後ろ向きコホート、年齢・性別・BMIをマッチさせた比較、p<0.001)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:高用量オピオイドと呼吸パターンをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">92%</span>
            <span class="stat-label">モルヒネ換算で1日200mg以上の群で不規則な呼吸がみられた割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">15.4倍</span>
            <span class="stat-label">同じ高用量群でのオッズ比(p=0.017)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Walker JM, Farney RJ, Rhondeau SM, et al. “Chronic Opioid Use Is a Risk Factor for the Development of Central Sleep Apnea and Ataxic Breathing.” J Clin Sleep Med. 2007;3(5):455-461.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1978331/" },
      { label: "Mayo Clinic「Central sleep apnea - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/central-sleep-apnea/symptoms-causes/syc-20352109" }
    ]
  },
  {
    title: "睡眠時無呼吸を放っておくと、実は腎臓の働きまで落としてしまうかもしれません",
    date: "2026-10-10",
    conclusion: "睡眠時無呼吸のある人は腎機能が悪化しやすく、重症なほど慢性腎臓病のリスクが上がることがメタ解析で示されています。",
    body: "腎臓の病気というと、塩分の摂り過ぎや糖尿病、高血圧のイメージが強いかもしれません。でも実は、睡眠時無呼吸(OSA)も腎臓にじわじわ負担をかけている可能性があるんです。18件の研究をまとめたメタ解析では、OSAのある人はない人に比べて、たんぱく尿や腎機能の低下といった「腎アウトカムの悪化」が起こるオッズが1.77倍高く、無呼吸が重いほどそのリスクは上がり、中等度から重度の群では2.39倍にもなっていました。呼吸が止まるたびに血中の酸素が下がり、交感神経が過剰に働いて血管が収縮する状態が毎晩繰り返されることで、腎臓の細い血管にもダメージが及ぶと考えられています。逆に腎機能が落ちている人ほど無呼吸を併発しやすいという、双方向の関係も指摘されているんです。健康診断で「尿たんぱく」や「eGFR」を指摘されたことがある人は、いびきや日中の眠気も一緒に主治医に伝えてみると、思いがけない発見につながるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:OSAの重症度別 腎アウトカム悪化のオッズ比(18件のメタ解析)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">OSAなし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:41.8%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">軽度OSA</span>
            <span class="bar-track"><span class="bar-fill" style="width:60.7%"></span></span>
            <span class="bar-value">1.45倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">中等度〜重度<br><span class="bar-sub">OSA</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.39倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Hwu DW, et al. BMC Nephrol. 2017;18:313(18件・観察研究のメタ解析、オッズ比)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:腎アウトカムの内訳(同メタ解析のサブグループ)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1.84倍</span>
            <span class="stat-label">OSAのある人でたんぱく尿・アルブミン尿がみられるオッズ比</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1.60倍</span>
            <span class="stat-label">OSAのある人でeGFR低下(腎機能の低下)がみられるオッズ比</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Hwu DW, Lin KD, Lin KC, Lee YJ, Chang YH. “The Association of Obstructive Sleep Apnea and Renal Outcomes—A Systematic Review and Meta-Analysis.” BMC Nephrol. 2017;18:313.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5644098/" },
      { label: "Abuyassin B, Sharma K, Ayas NT, Laher I. “Obstructive Sleep Apnea and Kidney Disease: A Potential Bidirectional Relationship?” J Clin Sleep Med. 2015;11(8):915-924.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4513269" }
    ]
  },
  {
    title: "その「時差ボケ」、実はちゃんとした診断基準がある立派な睡眠障害なんです",
    date: "2026-10-11",
    conclusion: "時差ボケは単なる疲れではなく、2つ以上の時間帯をまたぐ移動後に不眠や眠気が続く睡眠障害で、光とメラトニンの使い方次第で軽くできます。",
    body: "飛行機で時間帯をいくつもまたいだあと、現地で眠れない、逆に日中ずっと眠くてだるい…そんな経験はありませんか?実はこれ「時差ボケ」で済ませがちですが、医学的には「時差ボケ障害」という、ちゃんと診断基準のある睡眠障害なんです。米国睡眠医学会の基準では、2つ以上の時間帯をまたぐ移動のあとに不眠や日中の強い眠気が出て、総睡眠時間が減っている状態を指します。体内時計が元の場所の時刻のままなのに、周りの明るさや生活リズムだけが先に変わってしまうことで起こるんです。対策として最も推奨度が高いのが、光を浴びるタイミングを工夫しつつ、適切な時間にメラトニンを使う方法。東向きの旅行なら出発の数日前から就寝を少しずつ前倒しし、朝に明るい光を浴びておくと症状が和らぐとされています。「時差だから仕方ない」と片付けず、頻繁に出張や旅行をする人は、自分に合った対策を知っておくと身体への負担がだいぶ減るはずです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:時差ボケ障害(Jet Lag Disorder)の診断の目安と対策</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>項目</th><th>内容</th></tr>
            </thead>
            <tbody>
              <tr><td>診断の目安</td><td>2つ以上の時間帯をまたぐ移動後の不眠または強い日中の眠気、総睡眠時間の減少</td></tr>
              <tr><td>短距離の移動(3時間帯以内)</td><td>多くは「旅行疲労」で、時差ボケとは別に数日で解消</td></tr>
              <tr><td>最も推奨度が高い対策</td><td>タイミングを合わせた光とメラトニンの利用</td></tr>
              <tr><td>東向きの旅行での工夫</td><td>出発前から就寝時刻を毎日1時間ずつ前倒し、朝に明るい光を浴びる</td></tr>
              <tr><td>短期滞在(2日以内)の工夫</td><td>現地時間に合わせず、普段の睡眠時間を維持する</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:時差ボケ障害をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2つ以上</span>
            <span class="stat-label">時差ボケ障害の診断基準となる、移動でまたぐ時間帯数の目安</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1時間ずつ</span>
            <span class="stat-label">東向きの旅行前に推奨される、毎日前倒しする就寝時刻の目安(AASM)</span>
          </div>
        </div>
        <p class="viz-note">出典:AASM「Extrinsic Circadian Rhythm Sleep-Wake Disorders Practice Parameters」、CDC Yellow Book「Jet Lag Disorder」</p>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Practice parameters for the clinical evaluation and treatment of circadian rhythm sleep disorders(Extrinsic CRSWDs Guideline at a Glance)」", url: "https://aasm.org/wp-content/uploads/2018/01/Extrinsic-CRSWDs-Guideline-at-a-Glance.pdf" },
      { label: "CDC Yellow Book「Jet Lag Disorder」", url: "https://cdc.gov/yellow-book/hcp/travel-air-sea/jet-lag-disorder.html" }
    ]
  },
  {
    title: "その脂肪肝、実は無呼吸が関係しているかもしれません",
    date: "2026-10-12",
    conclusion: "肥満のある人の脂肪肝(NAFLD)は睡眠時無呼吸と関連が深く、無呼吸が重いほど肝臓への負担も大きくなりやすいことが分かっています。",
    body: "健康診断で「脂肪肝」と言われたことはありませんか?実はこの脂肪肝(NAFLD)、肥満のある人では睡眠時無呼吸(OSA)と深い関わりがあることが分かってきています。肥満患者を対象に28件の研究をまとめた系統的レビューでは、OSAの重症度などの指標と脂肪肝との間に、多くの研究で有意な関連がみられました。夜間に血中の酸素が繰り返し下がることが、肝臓にもじわじわ負担をかけていると考えられているんです。ただ面白いのは、CPAP治療で無呼吸そのものを抑えても、肝臓の脂肪や線維化がすぐに改善するとは限らないという点。CPAPのランダム化比較試験5件をまとめたメタ分析では、肝臓の脂肪・線維化・肝酵素に有意な改善は確認されませんでした。とはいえCPAPには血圧や眠気などへの効果もあるので、脂肪肝と無呼吸の両方が気になる人は、一度医療機関に相談してみる価値はありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:睡眠時無呼吸と脂肪肝(NAFLD)をめぐる2つの研究</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>研究</th><th>デザイン</th><th>主な結果</th></tr>
            </thead>
            <tbody>
              <tr><td>Hany M, et al.<br>Int J Obes, 2023</td><td>系統的レビュー<br>(肥満患者対象、28件の研究)</td><td>OSAの重症度などの指標と脂肪肝(NAFLD)との間に、多くの研究で有意な関連</td></tr>
              <tr><td>Labarca G, et al.<br>J Clin Sleep Med, 2018</td><td>メタ分析<br>(CPAPのランダム化比較試験5件)</td><td>CPAP治療後も肝臓の脂肪・線維化・肝酵素に有意な改善はみられず</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Hany M, et al. Int J Obes. 2023. / Labarca G, et al. J Clin Sleep Med. 2018;14(1):133-139.</p>
      </div>
    `,
    sources: [
      { label: "Hany M, et al. “Effects of obstructive sleep apnea on non-alcoholic fatty liver disease in patients with obesity: a systematic review.” International Journal of Obesity. 2023.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10663145/" },
      { label: "Labarca G, Cruz R, Jorquera J. “Continuous Positive Airway Pressure in Patients With Obstructive Sleep Apnea and Non-Alcoholic Steatohepatitis.” J Clin Sleep Med. 2018;14(1):133-139.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5734882" }
    ]
  },
  {
    title: "夜中のトイレ通い、実は無呼吸が関係しているかもしれません",
    date: "2026-10-13",
    conclusion: "夜中に何度もトイレで目が覚める「夜間頻尿」は、睡眠時無呼吸のサインであることがあり、CPAP治療によって改善することがあります。",
    body: "夜中に何度もトイレに起きて、「歳のせいかな」で済ませていませんか?実はその夜間頻尿、睡眠時無呼吸が関わっているケースが少なくないんです。呼吸が止まるたびに体が軽いストレス状態になり、本来なら夜間に抑えられているはずの尿の量が増えてしまうことが背景にあると考えられています。オランダで無呼吸のある人256人を調べた調査では、治療前に69%が夜間頻尿を経験していましたが、CPAPを使い始めた人のうち65%が夜中のトイレの回数が減ったと報告しました。さらに5件の研究・307人分のデータをまとめた解析でも、CPAP治療によって夜間の排尿回数と尿量がはっきり減り、日中の眠気も一緒に改善したと示されています。もちろん夜間頻尿には糖尿病や前立腺の病気など他の原因もあるので、トイレの回数だけでなく、いびきや日中の眠気にも心当たりがないか振り返ってみてください。気になる人は泌尿器科だけでなく睡眠外来にも相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAP治療と夜間頻尿(オランダの無呼吸患者256人の調査)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">69%</span>
            <span class="stat-label">CPAP治療を始める前に夜間頻尿を経験していた無呼吸患者の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">65%</span>
            <span class="stat-label">CPAPを使い始めた後、夜間の排尿回数が減ったと報告した患者の割合</span>
          </div>
        </div>
        <p class="viz-note">出典:欧州泌尿器科学会(EAU)年次学術集会での発表データ(Sleep Foundation記事内で引用)</p>
      </div>
      <div class="viz">
        <p class="viz-title">表:CPAP治療が夜間頻尿に与える効果(系統的レビュー・メタ解析)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>項目</th><th>結果</th></tr>
            </thead>
            <tbody>
              <tr><td>対象</td><td>5件の研究・計307人</td></tr>
              <tr><td>夜間の排尿回数</td><td>CPAP治療後に有意に減少(標準化平均差 -2.28、p&lt;0.00001)</td></tr>
              <tr><td>夜間の尿量</td><td>CPAP治療後に有意に減少(標準化平均差 -183.12、p&lt;0.00001)</td></tr>
              <tr><td>併せて改善した項目</td><td>日中の眠気(エプワース眠気尺度)・AHI(無呼吸低呼吸指数)</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Wang W, et al. Int Neurourol J. 2015;19(3):178-184</p>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Nocturia or Frequent Urination at Night」", url: "https://www.sleepfoundation.org/physical-health/nocturia-or-frequent-unrination-night" },
      { label: "Wang W, Huang XY, Zong HT, Zhang Y. “The Efficacy of Continuous Positive Airway Pressure Therapy on Nocturia in Patients With Obstructive Sleep Apnea: A Systematic Review and Meta-Analysis.” Int Neurourol J. 2015;19(3):178-184.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4582090" }
    ]
  },
  {
    title: "CPAP治療で、気分の落ち込みまで軽くなることがあるって知っていますか",
    date: "2026-10-14",
    conclusion: "睡眠時無呼吸のある人はうつ症状を抱えやすく、CPAP治療によって気分の落ち込みが和らぐことが複数の臨床試験で示されています。",
    body: "「なんだか気分が晴れない」「やる気が出ない」——その裏に、実は睡眠時無呼吸が隠れていることがあります。無呼吸のある人はうつ症状を抱えやすいとされていて、呼吸が止まるたびに脳が覚醒を繰り返し、深い睡眠が奪われることが気分にも影響すると考えられているんです。2020年発表の、CPAPのRCT9件・計1052人分をまとめた解析では、CPAP治療でうつ症状のスコアが有意に改善し、1晩4時間以上使えた人ほど効果が大きい傾向もみられました。さらに2014年にPLOS Medicine誌に載った19件の試験のメタ解析でも、CPAP群はうつ症状がより改善し、もともとうつの診断があった人ではその効果がとくに大きかったと報告されています。CPAPはうつ病そのものの治療薬ではありませんが、「眠りを整えること」が気分の土台を支えているようです。いびきや日中の眠気も気になる人は、一度睡眠外来に相談してみてもいいかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAP治療とうつ症状(RCT9件・計1052人のメタ解析)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">0.31</span>
            <span class="stat-label">CPAP治療によるうつ症状改善の標準化平均差(95%信頼区間 0.18-0.43)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">0.38</span>
            <span class="stat-label">1晩4時間を超えてCPAPを使用した群での標準化平均差</span>
          </div>
        </div>
        <p class="viz-note">出典:Yang Q, et al. J Int Med Res. 2020.(CPAPのランダム化比較試験9件・計1052人のメタ解析)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:うつ診断の有無で変わるCPAPの効果(19件の試験のメタ解析)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">うつ診断なし<br><span class="bar-sub">15試験</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:9.8%"></span></span>
            <span class="bar-value">標準化平均差 0.197</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">うつ診断あり<br><span class="bar-sub">2試験</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">標準化平均差 2.004</span>
          </div>
        </div>
        <p class="viz-note">出典:Povitz M, et al. PLOS Med. 2014;11(11):e1001762</p>
      </div>
    `,
    sources: [
      { label: "Yang Q, Wang Y, Feng J, Peng Z. “Continuous positive airway pressure can improve depression in patients with obstructive sleep apnoea syndrome: a meta-analysis based on randomized controlled trials.” Journal of International Medical Research. 2020;48(3).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7370809" },
      { label: "Povitz M, Bolo CE, Heitman SJ, Tsai WH, Wang J, James MT. “Effect of treatment of obstructive sleep apnea on depressive symptoms: systematic review and meta-analysis.” PLOS Medicine. 2014;11(11):e1001762.", url: "https://www.plosmedicine.org/article/info%3Adoi%2F10.1371%2Fjournal.pmed.1001762" }
    ]
  },
  {
    title: "睡眠時無呼吸が重い人ほど、がんで亡くなるリスクも上がるかもしれません",
    date: "2026-10-15",
    conclusion: "重症の睡眠時無呼吸がある人は、がんで死亡するリスクが無呼吸のない人の4.8倍に達するという報告があります。",
    body: "睡眠時無呼吸が重い人ほど、がんで亡くなるリスクも高いという報告があるんです。米ウィスコンシン大学が住民1522人を22年間追跡した研究では、無呼吸のない人に比べ軽度で1.1倍、中等度で2.0倍、重度では4.8倍もがんによる死亡リスクが高かったとされました。CPAP使用者を除いても同じ傾向でした。スペインの7つの睡眠クリニックで約5000人を調べた別の研究でも、無呼吸が重い人ほどがんになりやすい傾向が確認されています。背景にあるとみられるのが、呼吸が止まるたびに酸素濃度が下がる「間欠的低酸素」。動物実験ではこの状態が腫瘍の増殖を促すことが示されているんです。ただ研究者自身も「がんの原因と証明するにはまだ時間が掛かる」と慎重で、肥満など共通のリスク因子が関係している可能性もあります。がんの原因と決めつけるのは早計ですが、いびきや無呼吸が気になる人は、CPAP治療を考えるきっかけにしてみてもいいかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:無呼吸の重症度別・がん死亡の相対リスク(ウィスコンシン睡眠コホート、22年追跡)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">軽度</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:22.9%"></span></span>
            <span class="bar-value">1.1倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">中等度</span>
            <span class="bar-track"><span class="bar-fill" style="width:41.7%"></span></span>
            <span class="bar-value">2.0倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">重度</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">4.8倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Nieto FJ, et al. Am J Respir Crit Care Med. 2012;186(2):190-194(無呼吸のない人を基準とした、年齢・BMI・性別・喫煙歴調整後のがん死亡の相対リスク)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:2つの研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1,522人</span>
            <span class="stat-label">ウィスコンシン睡眠コホート研究の追跡対象人数(22年間)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約5,000人</span>
            <span class="stat-label">スペイン7施設の睡眠クリニックでの解析対象人数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Nieto FJ, Peppard PE, Young T, Finn L, Hla KM, Farré R. “Sleep-disordered Breathing and Cancer Mortality: Results from the Wisconsin Sleep Cohort Study.” American Journal of Respiratory and Critical Care Medicine. 2012;186(2):190-194.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3406081" },
      { label: "Campos-Rodriguez F, Martinez-Garcia MA, Martinez M, et al. “Association between obstructive sleep apnea and cancer incidence in a large multicenter Spanish cohort.” American Journal of Respiratory and Critical Care Medicine. 2013;187(1):99-105.", url: "https://doi.org/10.1164/rccm.201209-1671OC" }
    ]
  },
  {
    title: "やたらと早起きなその体、実は「睡眠相前進障害」という病気かもしれません",
    date: "2026-10-16",
    conclusion: "夕方早くから眠くなり深夜から早朝に目が覚めてしまう「睡眠相前進障害」は見過ごされがちですが、光の浴び方の工夫で和らげられることがあります。",
    body: "「夜8時にはもう眠くて、朝3時には勝手に目が覚めてしまう」——それ、単なる早起き体質ではなく「睡眠相前進障害(ASPD)」という立派な睡眠障害かもしれません。体内時計そのものが前にずれ、夕方早くから強い眠気が訪れ、深夜から早朝にかけて自然に覚醒してしまうのが特徴です。高齢になるほど前進しやすく、Sleep Foundationによれば家族歴や自閉スペクトラム症、朝の光の浴びすぎも関わるとされています。2019年の米国の睡眠クリニック受診者を調べた研究では、この傾向がある人は300人に1人程度、遺伝性の家族性の型はおよそ475人に1人と報告されました。「早起きが得意なだけ」と思いがちですが、夜の付き合いや仕事に支障が出るなら見過ごさない方がよさそうです。治療には夕方7〜9時ごろの光療法が試みられていますが、効果の確からしさはまだ限られています。気になる人は睡眠専門医に相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:睡眠タイミングのイメージ比較</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>一般的な人</th><th>睡眠相前進障害(ASPD)</th></tr>
            </thead>
            <tbody>
              <tr><td>眠くなる時間</td><td>23時ごろ</td><td>18〜21時ごろ</td></tr>
              <tr><td>目が覚める時間</td><td>7時ごろ</td><td>2〜5時ごろ</td></tr>
              <tr><td>本人の感覚</td><td>とくに問題なし</td><td>「早起きが得意」と誤解しやすい</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:睡眠相前進障害(ASPD)をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">300人に1人</span>
            <span class="stat-label">米国の睡眠クリニック受診者のうち、睡眠相前進(ASP)の傾向がみられた割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">475人に1人</span>
            <span class="stat-label">同調査で遺伝性の家族性の型(FASP)がみられた割合</span>
          </div>
        </div>
        <p class="viz-note">出典:Curtis BJ, et al. Sleep. 2019;42(10):zsz148(米国の睡眠クリニックで9.8年間に新規受診した2,422人の調査)</p>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Advanced Sleep Phase」", url: "https://www.sleepfoundation.org/circadian-rhythm/advanced-sleep-phase" },
      { label: "UCSF「1 in 300 Thrives on Very-Early-to-Bed, Very-Early-to-Rise Routine」", url: "https://www.ucsf.edu/news/2019/08/415091/1-300-thrives-very-early-bed-very-early-rise-routine" }
    ]
  },
  {
    title: "不眠症の薬に頼る前に、実は『CBT-I』という心理療法が第一選択だって知っていますか",
    date: "2026-10-17",
    conclusion: "慢性的な不眠症は睡眠薬より先に、生活習慣と考え方を見直す心理療法『CBT-I』を第一選択とすべきだと専門家の指針で示されています。",
    body: "眠れない夜が続くと、つい睡眠薬に頼りたくなりますよね。でも実は、慢性的な不眠症の治療で最初に試すべきとされているのは薬ではなく、『CBT-I(不眠症に対する認知行動療法)』という心理療法なんです。就寝・起床時間を整える『睡眠制限法』、ベッドを眠る場所だけに結びつける『刺激制御法』、眠れないことへの思い込みを見直す『認知再構成法』などを、6〜8回ほどのセッションで組み合わせます。2015年の分析では、CBT-Iを受けた人は入眠までの時間が平均19分、夜中に目が覚めている時間が平均26分も短くなったと報告されています。2026年に米国睡眠医学会が出した新しい指針でも、薬を併用するよりCBT-I単独を基本とする考え方が示されました。睡眠時無呼吸(OSA)の治療と並行して不眠にも悩んでいる人は、CPAPの相談と合わせて睡眠外来でCBT-Iについても聞いてみると良さそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:不眠症治療の位置づけ(2016年ACP指針 → 2026年AASM新指針)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>これまでの基本的な考え方</th><th>2026年AASM新指針</th></tr>
            </thead>
            <tbody>
              <tr><td>CBT-I単独</td><td>第一選択</td><td>基本として継続(最も効果的な第一選択)</td></tr>
              <tr><td>睡眠薬単独</td><td>CBT-Iが使えない場合の代替</td><td>CBT-Iとの併用が単独使用より推奨</td></tr>
              <tr><td>CBT-I+睡眠薬の併用</td><td>明確な位置づけなし</td><td>総睡眠時間など一部指標で上乗せ効果の可能性</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:CBT-I治療後の睡眠指標の改善(20研究・1,162人の統合解析)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">平均19.0分短縮</span>
            <span class="stat-label">入眠までの時間(睡眠潜時)の改善</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">平均26.0分短縮</span>
            <span class="stat-label">夜中に目が覚めている時間(中途覚醒)の改善</span>
          </div>
        </div>
        <p class="viz-note">出典:Trauer JM, et al. Ann Intern Med. 2015;163(3):191-204(治療前後の変化量)</p>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「AASM guideline on combination treatment for chronic insomnia」", url: "https://aasm.org/combination-treatment-chronic-insomnia-guideline/" },
      { label: "Trauer JM, Qian MY, Doyle JS, Rajaratnam SMW, Cunnington D. “Cognitive Behavioral Therapy for Chronic Insomnia: A Systematic Review and Meta-analysis.” Ann Intern Med. 2015;163(3):191-204.", url: "https://pubmed.ncbi.nlm.nih.gov/26054060/" }
    ]
  },
  {
    title: "無呼吸、実は「レム睡眠」の時間帯に集中して起こる人がいるって知っていますか",
    date: "2026-10-18",
    conclusion: "呼吸停止が眠りの後半に多いレム睡眠中に集中するタイプの無呼吸は、心臓病のある人では心血管イベントのリスクをより高めることが分かっています。",
    body: "無呼吸と聞くと一晩中同じように呼吸が止まると思われがちですが、実は「レム睡眠」という夢を見やすい段階に症状が集中しやすい人がいるんです。レム睡眠中は喉まわりの筋肉の緊張がさらに緩むため、気道がより塞がりやすくなるのだそうです。米国の大規模な追跡調査(Sleep Heart Health Study)では、重症の「レム睡眠関連無呼吸」がある人のうち、もともと心臓病を持っていた人は、持っていない人に比べて心筋梗塞や脳卒中などの心血管イベントのリスクが明らかに高いことが示されました。レム睡眠は眠りの後半、特に明け方近くに多く出てくるため、検査時間が短いタイプの簡易検査では十分に記録されず、見逃されやすいという指摘もあるんです。「検査で軽症だったのに、まだ眠気が続く」という人は、検査時に記録されたレム睡眠の量まで含めて、もう一度専門医やCPAPの相談窓口で確認してみると安心につながるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:重症レム睡眠関連無呼吸と心血管イベントの補正後ハザード比(Sleep Heart Health Study、追跡約9年)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">レムOSAなし<br><span class="bar-sub">基準(非レムAHI5未満)</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:39.1%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">重症レムOSA<br><span class="bar-sub">心疾患の既往なし</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:52.7%"></span></span>
            <span class="bar-value">1.35倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">重症レムOSA<br><span class="bar-sub">心疾患の既往あり</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.56倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Aurora RN, et al. Am J Respir Crit Care Med. 2018;197(5)(非レムAHI5未満を対象とした補正後ハザード比。1.35倍は95%信頼区間が1をわずかに下回り、統計学的に有意ではない)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:レム睡眠関連無呼吸(REM-OSA)の特徴</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">10〜36%</span>
            <span class="stat-label">無呼吸患者のうち、症状がレム睡眠中に集中するタイプとされる割合(報告により差がある)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約2.6倍</span>
            <span class="stat-label">心疾患の既往がある人での、重症レムOSAによる心血管イベントの補正後ハザード比</span>
          </div>
        </div>
        <p class="viz-note">出典:Karuga FF, et al. J Clin Med. 2023;12(18):5907(REM-OSAの頻度に関する文献レビュー)</p>
      </div>
    `,
    sources: [
      { label: "Aurora RN, Crainiceanu C, Gottlieb DJ, Kim JS, Punjabi NM. “Obstructive Sleep Apnea during REM Sleep and Cardiovascular Disease.” Am J Respir Crit Care Med. 2018;197(5).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6005240/" },
      { label: "Karuga FF, et al. “REM-OSA as a Tool to Understand Both the Architecture of Sleep and Pathogenesis of Sleep Apnea—Literature Review.” J Clin Med. 2023;12(18):5907.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10531579/" }
    ]
  },
  {
    title: "不眠症の薬、実は「眠くする」より「起こし続ける力を止める」タイプが主流になってきてるんです",
    date: "2026-10-19",
    conclusion: "不眠症の新しい治療薬は、脳を覚醒させ続ける「オレキシン」という物質の働きをブロックすることで眠りを促す仕組みになっています。",
    body: "不眠症の薬といえば、長年ベンゾジアゼピン系の睡眠薬が中心でしたが、効果が切れた後の眠気やふらつき、依存が心配されることもありました。そこで広がってきたのが「デュアルオレキシン受容体拮抗薬」という新しいタイプの薬です。少し前の記事で紹介したナルコレプシーの新薬は、不足したオレキシンを「補う」仕組みでしたが、こちらは逆に、脳を起こし続けるオレキシンの働きを一時的に「抑える」ことで、自然な眠気を引き出すんです。2022年に承認されたダリドレキサントの臨床試験では、50mg投与群で夜中に目が覚めている時間(中途覚醒時間)が、プラセボ群と比べて1か月後の時点で平均22.8分も短くなったと報告されています。眠りにつくまでの時間も、3か月後には平均11.7分短縮したそうです。副作用として日中の眠気が出ることもあるため、市販薬のように気軽に使うのではなく、睡眠専門医と相談しながら自分に合う薬を見つけていくのが安心です。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:ダリドレキサントによる中途覚醒時間(WASO)の変化(1か月後、プラセボ群との差)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">25mg群</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:53.5%"></span></span>
            <span class="bar-value">-12.2分</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">50mg群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">-22.8分</span>
          </div>
        </div>
        <p class="viz-note">出典:Mignot E, et al. Lancet Neurol. 2022;21(2):125-139(Study 1、プラセボ群との差、1か月時点)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:デュアルオレキシン受容体拮抗薬の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2022年</span>
            <span class="stat-label">ダリドレキサントが米国FDAで不眠症治療薬として承認された年</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">-11.7分</span>
            <span class="stat-label">50mg群での眠りにつくまでの時間(LPS)短縮(3か月後、プラセボ群との差)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Mignot E, Mayleben D, Fietze I, et al. “Safety and efficacy of daridorexant in patients with insomnia disorder.” Lancet Neurol. 2022;21(2):125-139.", url: "https://doi.org/10.1016/S1474-4422(21)00436-1" },
      { label: "American Academy of Sleep Medicine「FDA approves Dayvigo (lemborexant) drug/medication for insomnia」", url: "https://aasm.org/fda-approves-dayvigo-lemborexant-drug-medication-insomnia/" }
    ]
  },
  {
    title: "無呼吸の重症度を測るとき、実は「回数」より「酸素の下がり方」を見る新しい指標があるって知っていますか",
    date: "2026-10-20",
    conclusion: "無呼吸の重症度を測る新しい指標「低酸素バーデン」は、従来のAHI(回数)よりも手術後の心血管リスクを正確に予測できることがわかってきました。",
    body: "これまで無呼吸の重症度は、主に「1時間あたり何回呼吸が止まったか」を示すAHI(無呼吸低呼吸指数)で判断されてきました。ただ、回数が同じでも、酸素がどこまで深く、どれくらい長く下がっているかは人によって全然違うんです。そこで注目されているのが「低酸素バーデン」という指標で、呼吸イベントごとの酸素低下の深さと時間をまとめて数値化します。2026年に発表された研究では、無呼吸のある人がその後に大きな手術を受けた場合、低酸素バーデンが低いグループでは手術後30日以内に脳卒中や心筋梗塞などが起きた割合が1.6%だったのに対し、高いグループでは5.8%まで上がったと報告されています。回数だけでは見えてこなかったリスクが、酸素の下がり方を見ることで浮き上がってきたわけです。もし大きな手術を控えているなら、CPAPなどでできる対策を続けておくと、ちょっと安心かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:低酸素バーデンの高さと手術後30日以内の心血管イベント発生率</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">低酸素バーデン<br><span class="bar-sub">低いグループ</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:27.6%"></span></span>
            <span class="bar-value">1.6%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">低酸素バーデン<br><span class="bar-sub">高いグループ</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">5.8%</span>
          </div>
        </div>
        <p class="viz-note">出典:Bailly S, et al. JAMA Netw Open. 2026;9(2):e260006(30日複合アウトカム:脳卒中・心房細動・心不全・心筋梗塞・静脈血栓塞栓症・全死亡)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2,286人</span>
            <span class="stat-label">解析対象となった無呼吸のある患者数(大きな手術を受けた人)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">3.5%</span>
            <span class="stat-label">全体で手術後30日以内に心血管イベント等が起きた患者の割合</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Bailly S, Sabil A, Blanchard M, et al. “Sleep Apnea-Specific Hypoxic Burden and Postoperative Outcomes of Major Noncardiothoracic Surgery.” JAMA Netw Open. 2026;9(2):e260006.", url: "https://doi.org/10.1001/jamanetworkopen.2026.0006" },
      { label: "Azarbarzin A, Sands SA, Stone KL, et al. “The hypoxic burden of sleep apnoea predicts cardiovascular disease-related mortality.” Eur Heart J. 2019;40(14):1149-1157.", url: "https://doi.org/10.1093/eurheartj/ehy624" }
    ]
  },
  {
    title: "昼も夜もおかまいなしの眠気、実は「不規則睡眠覚醒リズム障害」という病気かもしれません",
    date: "2026-10-21",
    conclusion: "不規則睡眠覚醒リズム障害は夜中に何度も目が覚め日中も細切れの居眠りを繰り返す病気で、高齢の認知症の人に多くみられます。",
    body: "ふつうの体内時計は、夜にまとまってぐっすり眠り、日中は目が覚めているというメインの波が1つあります。ところが「不規則睡眠覚醒リズム障害」では、このまとまりがバラバラになり、1〜4時間ほどの短い睡眠が24時間のうちに3回以上、順番も時間帯も不規則に現れてしまうんです。夜はこま切れにしか眠れず、日中はあちこちで居眠りしてしまう、という状態が3か月以上続くと、この病気が疑われます。特に高齢者、なかでも認知症のある人に多く、いわゆる「昼夜逆転」として現れることがあるほか、脳の損傷や子どもの発達障害でもみられるそうです。治療としては、朝にしっかり明るい光を浴びる、日中の活動や食事の時間を規則的にする、といった生活リズムの立て直しが基本になり、補助的にメラトニンが使われることもあります。ご家族の生活リズムが乱れてきたと感じたら、年齢のせいと決めつけず、睡眠外来に相談してみるのも一つの手かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:不規則睡眠覚醒リズム障害の診断の目安(ICSD-3)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>項目</th><th>目安</th></tr>
            </thead>
            <tbody>
              <tr><td>24時間あたりの睡眠回数</td><td class="num">3回以上</td></tr>
              <tr><td>1回あたりの睡眠の長さ</td><td class="num">1〜4時間程度</td></tr>
              <tr><td>症状が続く期間</td><td class="num">3か月以上</td></tr>
              <tr><td>特に多くみられる人</td><td class="num">高齢の認知症患者など</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Education (AASM)「Irregular Sleep-Wake Rhythm」", url: "https://sleepeducation.org/sleep-disorders/irregular-sleep-wake-rhythm/" },
      { label: "Sleep Foundation「Irregular Sleep-Wake Rhythm Disorder」", url: "https://www.sleepfoundation.org/sleep-disorders/irregular-sleep-wake-rhythm-disorder" }
    ]
  },
  {
    title: "寝る前の一杯、実はいびきや無呼吸を悪化させているかもしれません",
    date: "2026-10-22",
    conclusion: "就寝前のお酒は喉の筋肉を緩めて気道を塞ぎやすくし、無呼吸の回数を増やして血中の酸素濃度まで下げることが複数の研究で示されています。",
    body: "「飲んだらよく眠れる」と思いがちですが、実はお酒は眠りの質や気道にとってあまり優しくないかもしれません。アルコールには喉まわりの筋肉を緩めるリラックス作用があり、気道が塞がりやすくなることで、いびきや無呼吸が悪化しやすくなるんです。14件の臨床試験をまとめた2018年の解析では、お酒を飲んだ後は1時間あたりの無呼吸・低呼吸の回数が平均で2.33回増え、すでに無呼吸と診断されている人ではその増加幅が7.10回とさらに大きくなっていました。血中の酸素飽和度も有意に下がっていたそうです。「寝酒」で寝つきを良くしているつもりが、実は眠りの深いところで呼吸を乱しているとしたら、ちょっと怖い話ですよね。CPAPを使っている人も、飲酒した夜ほど油断せずマスクを着け続けることが勧められています。心当たりのある人は、就寝前の数時間はお酒を控えてみるだけでも、違いを感じられるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:飲酒後に無呼吸・低呼吸(AHI)が何回増えるか</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">全体<br><span class="bar-sub">14試験・422人</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:32.8%"></span></span>
            <span class="bar-value">+2.33回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">いびきのある人</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:59.2%"></span></span>
            <span class="bar-value">+4.20回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">すでに無呼吸と<br>診断された人</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">+7.10回/時</span>
          </div>
        </div>
        <p class="viz-note">出典:Kolla BP, et al. Sleep Med Rev. 2018;42:59-67(ランダム化比較試験14件のメタ解析、飲酒前後のAHI変化量)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:飲酒後の血中酸素飽和度の変化</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">-0.60%</span>
            <span class="stat-label">飲酒後の平均SpO2(血中酸素飽和度)の変化(95%信頼区間 -0.72〜-0.49)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">422人</span>
            <span class="stat-label">解析対象となったランダム化比較試験14件の参加者数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Kolla BP, Foroughi M, Saeidifard F, Chakravorty S, Wang Z, Mansukhani MP. “The Impact of Alcohol on Breathing Parameters During Sleep: A Systematic Review and Meta-analysis.” Sleep Medicine Reviews. 2018;42:59-67.", url: "https://pubmed.ncbi.nlm.nih.gov/30017492/" },
      { label: "Sleep Foundation「Alcohol and Sleep Apnea」", url: "https://www.sleepfoundation.org/sleep-apnea/alcohol-and-sleep-apnea" }
    ]
  },
  {
    title: "歯ぎしりがひどい人、実は無呼吸も隠れているかもしれません",
    date: "2026-10-23",
    conclusion: "睡眠時無呼吸の患者の約半数に歯ぎしり(睡眠時ブラキシズム)がみられ、軽度〜中等度の無呼吸でとくに多い傾向があることが分かっています。",
    body: "「朝起きたら顎が痛い」「奥歯が削れてきた気がする」、そんな経験はありませんか。実は歯ぎしり(睡眠時ブラキシズム)と睡眠時無呼吸(OSA)は、同じ人に同時に現れやすいことが分かっています。ポリソムノグラフィー(睡眠検査)を使って110人の成人を調べた研究では、OSAがある人の割合は約86%、歯ぎしりがある人の割合は約50%にものぼりました。興味深いのは、歯ぎしりの頻度が重度のOSAよりも、軽度〜中等度のOSAで多く見られたという点です。研究者たちは、呼吸が浅くなった際の「ちょっとした目覚め(微小覚醒)」が、顎の筋肉を動かすきっかけになっているのではないかと考えています。まだ因果関係がはっきり解明されたわけではありませんが、歯ぎしりに悩んでいる人は、顎だけでなく喉の状態もチェックしてもらう価値がありそうです。CPAPやマウスピース型の治療で無呼吸を改善すると、歯ぎしりも和らぐケースがあると言われています。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:OSA患者110人を調べた研究の結果(ポリソムノグラフィー)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">86.4%</span>
            <span class="stat-label">睡眠時無呼吸(OSA)が確認された人の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">50%</span>
            <span class="stat-label">睡眠時ブラキシズム(歯ぎしり)が確認された人の割合</span>
          </div>
        </div>
        <p class="viz-note">出典:Martynowicz H, et al. J Clin Med. 2019;8(10):1653(ポリソムノグラフィーによる110人の成人の検査結果)</p>
      </div>
    `,
    sources: [
      { label: "Martynowicz H et al. “The Relationship between Sleep Bruxism and Obstructive Sleep Apnea Based on Polysomnographic Findings.” J Clin Med. 2019;8(10):1653.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6832407/" },
      { label: "Sleep Foundation「The Link Between Sleep Apnea and Teeth Grinding」", url: "https://www.sleepfoundation.org/sleep-apnea/link-between-sleep-apnea-and-teeth-grinding" }
    ]
  },
  {
    title: "顎の骨を数ミリ前に動かすだけで、無呼吸が治ることもあるって知っていますか",
    date: "2026-10-24",
    conclusion: "CPAPがどうしても使えない重度の無呼吸に対し、顎の骨を手術で前方に動かす治療では約86%で症状が改善し、4割近くが治癒に近い状態まで改善することが報告されています。",
    body: "これまでCPAPやマウスピース、植込み装置、肥満の手術などいろいろな治療法を紹介してきましたが、実はもう一つ「顎(あご)そのものを手術で動かす」という方法があるんです。「上下顎前方移動術」と呼ばれるこの手術は、上あごと下あごの骨を数ミリ〜1センチほど前方に移動させて固定し、気道を物理的に広げてしまうという大がかりなアプローチです。Sleep Foundationがまとめた45件の研究のレビューでは、この手術を受けた人の約86%で症状の改善がみられ、4割近くは無呼吸の数値が正常に近い水準まで下がる「治癒」とされる結果だったと報告されています。マスクがどうしても合わない、他の治療を試しても十分な効果が出ない、といった重度の無呼吸の人への選択肢とされていますが、見た目の変化を伴う骨の手術なので誰にでも向くわけではありません。気になる人は、まず睡眠専門医とあごの外科医、両方に相談してみるのがよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:顎矯正手術(上下顎前方移動術)の治療成果</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">86%</span>
            <span class="stat-label">手術後に治療「成功」と判定された人の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">39%</span>
            <span class="stat-label">手術後に無呼吸の数値が正常域近くまで下がり「治癒」とされた人の割合</span>
          </div>
        </div>
        <p class="viz-note">出典:Sleep Foundation「Surgery for Sleep Apnea」(45件の研究のレビューに基づく集計)</p>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Surgery for Sleep Apnea」", url: "https://www.sleepfoundation.org/sleep-apnea/surgery-for-sleep-apnea" },
      { label: "Mayo Clinic「Sleep Surgery Clinic」", url: "https://www.mayoclinic.org/departments-centers/sleep-surgery-clinic/overview/ovc-20469499" }
    ]
  },
  {
    title: "ドライアイがなかなか治らない人、実は無呼吸が隠れているかもしれません",
    date: "2026-10-25",
    conclusion: "睡眠時無呼吸のある人はドライアイになりやすく、米国の大規模調査ではそのリスクがおよそ1.8倍高いことが分かっています。",
    body: "朝起きると目がゴロゴロする、人工涙液が手放せない——そんなドライアイ、実は睡眠時無呼吸(OSA)と関係しているかもしれません。米国の医療研究プログラム「All of Us」の60万人規模のデータを使った2025年の研究では、OSAのある人でドライアイがみられた割合は19.4%で、ない人の5.8%よりはっきり高く、リスクはおよそ1.8倍でした。呼吸停止のたびに酸素が下がり炎症が起きることが、まぶたや涙の質に影響している可能性があるようです。話はこれで終わりません。別のメタ分析では、CPAPを使い始めて半年未満だとドライアイが改善しにくく、1年以上続けてようやく良くなる傾向がみられたんです。マスクからのわずかな空気の漏れが目に当たることも一因と考えられています。CPAPをやめる理由にはなりませんが、目の乾きが気になるなら、マスクの調整や人工涙液の活用を、担当医に相談してみるとよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:「All of Us」プログラムのデータ(60万人超)にみるOSAとドライアイの関係</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">19.4%</span>
            <span class="stat-label">OSAのある人でドライアイがみられた割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">5.8%</span>
            <span class="stat-label">OSAのない対照群でドライアイがみられた割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1.76倍</span>
            <span class="stat-label">OSAがある場合のドライアイの調整オッズ比</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1.43倍</span>
            <span class="stat-label">OSAがある場合のマイボーム腺機能不全の調整オッズ比</span>
          </div>
        </div>
        <p class="viz-note">出典:Zhang Y, et al. Biomedicines. 2025;14(1):24(全米研究プログラム「All of Us」、OSA患者59,804人と対照群179,412人の比較)</p>
      </div>
    `,
    sources: [
      { label: "Zhang Y et al. “Association Between Sleep Apnea and Dry Eye Disease in the All-of-Us Program.” Biomedicines. 2025;14(1):24.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12837679/" },
      { label: "Lin CW et al. “Impact of Obstructive Sleep Apnea and Continuous Positive Airway Pressure Treatment on Dry Eye Disease.” Nat Sci Sleep. 2024;16:1921-1935.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11629664/" }
    ]
  },
  {
    title: "夢の通りに体が動いてしまうその症状、実は将来の病気のサインかもしれません",
    date: "2026-10-26",
    conclusion: "レム睡眠行動障害のある人は、追跡10年ほどで半数近くがパーキンソン病やレビー小体型認知症を発症することが分かっています。",
    body: "眠っている間に大声で叫んだり、ベッドから飛び出すほど手足を激しく動かしたりする——これは「レム睡眠行動障害(RBD)」という病気のサインかもしれません。通常、夢を見るレム睡眠中は体がほとんど動かないように脳がブレーキをかけているのですが、RBDではこのブレーキが外れてしまい、夢の内容そのままに本当に体を動かしてしまうんです。パートナーを叩いてしまったり、ベッドから落ちてケガをしたりすることもあります。実はこの病気、単なる「困った寝相」では済まない側面があります。国際研究グループが約1,300人を平均4.6年追跡した調査では、年間およそ6.3%の人がパーキンソン病やレビー小体型認知症などの神経の病気を発症し、12年後には7割以上が発症していたと報告されているんです。無呼吸によるいびきとは違い、大声や激しい動きが特徴なので、家族に指摘されたら「歳のせい」で済ませず、一度睡眠専門医に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:国際RBD研究グループによる追跡調査</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1,280人</span>
            <span class="stat-label">調査に参加した特発性RBD患者の数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">4.6年</span>
            <span class="stat-label">平均の追跡期間</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">6.3%</span>
            <span class="stat-label">年間あたりの神経疾患発症率</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">73.5%</span>
            <span class="stat-label">12年の追跡後に発症していた人の割合</span>
          </div>
        </div>
        <p class="viz-note">出典:Postuma RB, et al. Brain. 2019;142(3):744-759(国際RBD研究グループによる24施設の多施設共同研究)</p>
      </div>
    `,
    sources: [
      { label: "Mayo Clinic「REM sleep behavior disorder - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/rem-sleep-behavior-disorder/symptoms-causes/syc-20352920" },
      { label: "Postuma RB, Iranzo A, Hu M, et al. “Risk and predictors of dementia and parkinsonism in idiopathic REM sleep behaviour disorder: a multicentre study.” Brain. 2019;142(3):744-759.", url: "https://doi.org/10.1093/brain/awz030" }
    ]
  },
  {
    title: "手術を控えているなら、実は無呼吸が見逃されているかもしれません",
    date: "2026-10-27",
    conclusion: "手術前に中等度〜重度の無呼吸があった患者のうち、外科医は92%、麻酔科医は60%がそれを診断できていなかったことが分かっています。",
    body: "手術の予約をすると、問診票でいびきや日中の眠気について聞かれることがありますよね。実はこれ、ちゃんと意味のある質問なんです。カナダの研究チームが手術予定の患者1,085人を調べたところ、睡眠検査で中等度〜重度の無呼吸と判明した267人のうち、外科医は92%、麻酔科医でさえ60%が手術前にそれを把握できていませんでした。さらに別の大規模な追跡研究では、無呼吸が診断されていなかった患者は、術後に心停止やショックなどの心血管系の合併症を起こすリスクがはっきり高く、逆にすでに診断されCPAPなどの治療を受けていた患者ではそのリスクが上がっていなかったことも分かっています。全身麻酔や鎮静は気道をゆるませ、無呼吸の影響を強めてしまうためと考えられています。いびきが大きい、日中にひどく眠いという自覚があるなら、手術前の問診で遠慮せず伝え、必要なら睡眠検査やCPAPの相談をしておくと安心かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:手術前に中等度〜重度の無呼吸が見逃されていた割合(267人中)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">外科医による診断</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">92%が未診断</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">麻酔科医による診断</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:65.2%"></span></span>
            <span class="bar-value">60%が未診断</span>
          </div>
        </div>
        <p class="viz-note">出典:Singh M, et al. Br J Anaesth. 2013;110(4):629-636(手術予定患者1,085人への睡眠ポリグラフ検査)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:術後の心血管系合併症リスク(オッズ比、低リスク対照群との比較)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2.20倍</span>
            <span class="stat-label">未診断のOSA患者における術後心血管系合併症のオッズ比</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">0.75倍</span>
            <span class="stat-label">すでに診断されCPAPなどの治療を受けていたOSA患者のオッズ比</span>
          </div>
        </div>
        <p class="viz-note">出典:Mutter TC, et al. Anesthesiology. 2014;121(4):707-718(カナダ・マニトバ州の医療記録を用いた対照群付きコホート研究)</p>
      </div>
    `,
    sources: [
      { label: "Singh M, Liao P, Kobah S, et al. “Proportion of surgical patients with undiagnosed obstructive sleep apnoea.” Br J Anaesth. 2013;110(4):629-636.", url: "https://pubmed.ncbi.nlm.nih.gov/23257990/" },
      { label: "Mutter TC, Chateau D, Moffatt M, et al. “A matched cohort study of postoperative outcomes in obstructive sleep apnea: could preoperative diagnosis and treatment prevent complications?” Anesthesiology. 2014;121(4):707-718.", url: "https://pubmed.ncbi.nlm.nih.gov/25247853/" }
    ]
  },
  {
    title: "朝起きたときの頭痛、実は無呼吸が関係しているかもしれません",
    date: "2026-10-28",
    conclusion: "睡眠時無呼吸のある人では朝の頭痛が53.4%にみられ、CPAP治療を3か月続けると16.4%まで減ることが分かっています。",
    body: "朝起きた瞬間から頭がズキズキする、そんな経験はありませんか?実はこれ、睡眠時無呼吸症候群(OSA)の患者さんによく見られる症状なんです。韓国の研究チームが116人のOSA患者を調べたところ、治療前は53.4%が朝の頭痛を訴えていましたが、CPAPを3か月以上きちんと続けた後には16.4%まで減っていました。頭痛がある人ほど日中の眠気を示すスコアも高く、眠気そのものが改善するほど頭痛も軽くなっていく傾向まで見えてきたそうです。片頭痛とは違って吐き気や光・音への過敏さを伴わず、頭の両側がじんわりと重く痛むタイプが多いとも言われています。「歳のせいか、肩こりか、寝不足だろう」と自己判断で片付けてしまいがちな朝の頭痛ですが、いびきや日中の強い眠気も一緒に心当たりがあるなら、無呼吸の可能性も視野に入れて、一度専門医にCPAPのことも含めて相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:OSA患者116人における朝の頭痛の割合(CPAP治療前後)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">治療前</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">53.4%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">CPAP治療3か月後</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:30.7%"></span></span>
            <span class="bar-value">16.4%</span>
          </div>
        </div>
        <p class="viz-note">出典:Seo HG, et al. Sci Rep. 2023;13:14188(OSA患者116人、PAP療法3か月以上継続後の比較)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:朝の頭痛の有無による日中の眠気スコア(エプワース眠気尺度)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">10.90</span>
            <span class="stat-label">朝の頭痛がある患者群のエプワース眠気尺度(平均)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">8.13</span>
            <span class="stat-label">朝の頭痛がない患者群のエプワース眠気尺度(平均)</span>
          </div>
        </div>
        <p class="viz-note">出典:Seo HG, et al. Sci Rep. 2023;13:14188(眠気の改善度と頭痛の改善度には相関関係ありr=0.503)</p>
      </div>
    `,
    sources: [
      { label: "Seo HG, Yun CH, et al. “Improvement of morning headache in adults with obstructive sleep apnea after positive airway pressure therapy.” Sci Rep. 2023;13:14188.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10480153/" },
      { label: "Sleep Foundation「Sleep Apnea Headaches」", url: "https://www.sleepfoundation.org/sleep-apnea/sleep-apnea-headaches" }
    ]
  },
  {
    title: "階段ですぐ息切れするその症状、実は無呼吸が肺の血管にまで負担をかけているのかもしれません",
    date: "2026-10-29",
    conclusion: "睡眠時無呼吸の患者には肺高血圧を合併する人が1〜2割ほどいるとされ、重症の無呼吸ほどそのリスクが高まる傾向があります。",
    body: "階段を上ると息が切れる、ちょっと動くだけで疲れる…そんな症状、実は肺の血管の血圧が上がる「肺高血圧」が隠れていることがあります。この肺高血圧、睡眠時無呼吸(OSA)の患者さんに意外と多く合併することが分かっているんです。心臓カテーテル検査を使った複数の研究の統合では約10%、別の文献レビューでは約20%のOSA患者に合併がみられたとされ、幅はあるものの無視できない割合です。仕組みとしては、眠っている間に何十回も血中の酸素が下がることで肺の血管が収縮し、それが毎晩繰り返されることで血管そのものが硬くなっていくと考えられています。ただ、無呼吸だけが原因で重症の肺高血圧まで進むことは稀ともされていて、過度な心配は不要そうです。息切れや疲れやすさは心臓や肺の病気とも似ていて気づかれにくいので、いびきや日中の眠気も併せてあるなら、CPAP治療も視野に入れて専門医に相談してみる価値はありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:睡眠時無呼吸(OSA)患者における肺高血圧の合併率(研究による推定の違い)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>研究・評価方法</th><th>合併率</th></tr>
            </thead>
            <tbody>
              <tr><td>心臓カテーテル検査を用いた複数研究の統合(Javaheri, et al. 2013)</td><td class="num">約10%</td></tr>
              <tr><td>文献レビューによる推定(Shah, et al. 2021)</td><td class="num">約20%</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:無呼吸と肺高血圧の関係に関する補足データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">約10〜20%</span>
            <span class="stat-label">OSA患者のうち肺高血圧の合併がみられるとされる割合(研究により異なる)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">稀</span>
            <span class="stat-label">無呼吸だけが原因で重症の肺高血圧まで進行する例の頻度</span>
          </div>
        </div>
        <p class="viz-note">出典:Javaheri S, Javaheri A. Curr Heart Fail Rep. 2013;10(4):315-320 / Shah FA, et al. Cureus. 2021;13(4):e14575</p>
      </div>
    `,
    sources: [
      { label: "Javaheri S, Javaheri A. “Sleep apnea, heart failure, and pulmonary hypertension.” Curr Heart Fail Rep. 2013;10(4):315-320.", url: "https://pubmed.ncbi.nlm.nih.gov/24097114/" },
      { label: "Shah FA, Moronta S, Braford M, Greene N. “Obstructive Sleep Apnea and Pulmonary Hypertension: A Review of Literature.” Cureus. 2021;13(4):e14575.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8135661/" }
    ]
  },
  {
    title: "無呼吸の重さは同じでも、実は女性の方がつらい症状を抱えやすいって知っていますか",
    date: "2026-10-30",
    conclusion: "無呼吸の重症度(AHI)が男女でほぼ同じでも、女性の方が頭痛や夜間頻尿、悪夢、不安などの症状を強く感じやすいことが新しい研究で示されました。",
    body: "睡眠時無呼吸は「太った中高年男性の病気」というイメージが強いかもしれませんが、そのイメージのせいで女性の診断が遅れがちだという研究が出ています。2026年のSLEEP学術集会で報告された研究では、CPAP治療を始める中等度〜重度の無呼吸患者502人を調べたところ、無呼吸の重さを示すAHI(1時間あたりの無呼吸・低呼吸回数)は男性40回、女性36回とほぼ同じでした。それなのに女性の方が夜間頻尿、頭痛、悪夢、不安、怒り、だるさ、気分の落ち込み、物忘れといった症状を強く訴えていたんです。一方でいびきや喉のつかえ感、日中の眠気の強さには男女差が見られませんでした。研究者は、いびきや強い眠気といった「典型的な症状」だけで判断していると、女性のつらさを見落としかねないと指摘しています。頭痛や夜間のトイレ通い、悪夢が続いている女性は、一度無呼吸の検査を受けてみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:無呼吸の重症度(AHI)は男女でほぼ同じ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">502人</span>
            <span class="stat-label">調査対象(男性287人・女性202人、中等度〜重度の無呼吸でCPAP治療開始時)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">40 vs 36回/時</span>
            <span class="stat-label">AHI(無呼吸・低呼吸指数)の平均値(男性 vs 女性)</span>
          </div>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">表:症状の訴えやすさ、男女でどう違った?</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>症状の種類</th><th>男女差</th></tr>
            </thead>
            <tbody>
              <tr><td>夜間頻尿・頭痛・悪夢</td><td>女性が有意に強く訴えた</td></tr>
              <tr><td>不安・怒り・だるさ・気分の落ち込み・物忘れ</td><td>女性が有意に強く訴えた</td></tr>
              <tr><td>いびき・夜間の息苦しさ(むせる感じ)</td><td>男女差なし</td></tr>
              <tr><td>鼻づまり・胸焼け</td><td>男女差なし</td></tr>
              <tr><td>日中の眠気(エプワース眠気尺度)</td><td>男女差なし</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:SLEEP 2026(米国睡眠医学会・睡眠研究学会 年次学術集会)発表、Vaidya S, et al.(学会抄録、査読前のデータ)</p>
      </div>
    `,
    sources: [
      { label: "SLEEP 2026 公式サイト「Women With Sleep Apnea Report Greater Symptom Burden Than Men」", url: "https://www.sleepmeeting.org/women-with-sleep-apnea-report-greater-symptom-burden-than-men/" },
      { label: "Newswise「Women With Sleep Apnea Report Greater Symptom Burden Than Men」(AASM Foundation支援研究の発表資料)", url: "https://www.newswise.com/articles/women-with-sleep-apnea-report-greater-symptom-burden-than-men" }
    ]
  },
  {
    title: "CPAPがどうしても合わない人に、実は喉の手術という選択肢もあるんです",
    date: "2026-10-31",
    conclusion: "CPAPが合わない軽度〜中等度の無呼吸には、のどの組織を切除・形成するUPPPという手術の選択肢もありますが、効果には個人差が大きいとされています。",
    body: "CPAPがどうしても苦手…という人、実は「のど」そのものを手術で広げる治療法があるんです。これは「UPPP(口蓋垂軟口蓋咽頭形成術)」と呼ばれる手術で、のどの奥にある口蓋垂(いわゆるのどちんこ)や軟口蓋、場合によっては扁桃まで切除・形成し、空気の通り道が塞がりにくくするものです。CPAPや減量でうまくいかなかった人が検討する「次の一手」という位置づけで、全身麻酔が必要で入院も伴う、体への負担が小さくない治療です。効果は人によってかなり差があり、軽度〜中等度では改善する人もいますが、重度の場合は手術だけでは不十分なことも報告されています。術後は喉の痛みや声の変化が出ることもあり、仕事復帰まで1〜2週間、本格的な回復には3〜6週間ほどかかるそうです。「CPAPが絶対」というわけではなく、以前紹介した顎の手術や植込み装置と並ぶ選択肢の一つとして、専門医とじっくり相談してみる価値はありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:UPPP(口蓋垂軟口蓋咽頭形成術)とは</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>項目</th><th>内容</th></tr>
            </thead>
            <tbody>
              <tr><td>対象となる組織</td><td>口蓋垂・軟口蓋(必要に応じて扁桃も)</td></tr>
              <tr><td>検討されるタイミング</td><td>CPAPや生活習慣の改善で効果が不十分なとき</td></tr>
              <tr><td>麻酔・入院</td><td>全身麻酔・入院を伴う</td></tr>
              <tr><td>効果</td><td>個人差が大きく、時間とともに弱まることもある</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:手術後の回復までの目安</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">仕事・通常の生活に戻る</span>
            <span class="bar-track"><span class="bar-fill" style="width:25%"></span></span>
            <span class="bar-value">1〜2週間</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">本格的な回復</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">3〜6週間</span>
          </div>
        </div>
        <p class="viz-note">出典:The Sleep Foundation「Uvulopalatopharyngoplasty (UPPP)」</p>
      </div>
    `,
    sources: [
      { label: "The Sleep Foundation「Uvulopalatopharyngoplasty (UPPP)」", url: "https://www.sleepfoundation.org/sleep-apnea/treatment/uvulopalatopharyngoplasty-uppp" },
      { label: "Mayo Clinic「Sleep Surgery Clinic」", url: "https://www.mayoclinic.org/departments-centers/sleep-surgery-clinic/overview/ovc-20469499" }
    ]
  },
  {
    title: "朝起きると目がゴロゴロして充血する、それって「まぶたのたるみ」と無呼吸が関係しているかもしれません",
    date: "2026-11-01",
    conclusion: "睡眠時無呼吸の人はまぶたが異常に伸びて寝ている間にめくれ上がる「眼瞼弛緩症」を合併しやすく、無呼吸が重いほどその頻度も高まるとされています。",
    body: "朝起きると目がゴロゴロして充血している、それが毎日続く…という人、実は「眼瞼弛緩症」というまぶたの病気が隠れているかもしれません。上まぶたの組織がゴムのように伸びてしまい、寝ている間に自然とめくれ上がって枕やシーツでこすれてしまう状態です。2023年のメタ分析では、無呼吸(OSA)患者の約22%にこの眼瞼弛緩症が、約40%にその手前の「まぶたのたるみ」がみられ、健康な人より3倍前後なりやすいと報告されています。無呼吸が重いほど合併しやすい傾向もあるようです。仕組みははっきりしていませんが、呼吸が止まるたびに酸素が下がり組織がもろくなることや、いびきで同じ向きで寝続けることが関係しているのではと考えられています。目の症状だけで眼科を受診すると、背景に無呼吸があることまでは気づかれにくいので、朝の目の不快感が続くなら、CPAP治療も含めて睡眠外来に相談してみるのも一つの手かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:OSA患者における「まぶたのたるみ」「眼瞼弛緩症」の合併率(メタ分析による推定)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">約40%</span>
            <span class="stat-label">OSA患者のうち「まぶたのたるみ(LEC)」がみられる割合の推定値</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約22%</span>
            <span class="stat-label">OSA患者のうち「眼瞼弛緩症(FES)」がみられる割合の推定値</span>
          </div>
        </div>
        <p class="viz-note">出典:Aiello F, et al. Graefes Arch Clin Exp Ophthalmol. 2023;261(7):1869-1878(11研究・OSA患者1225人のメタ分析)</p>
      </div>
      <div class="viz">
        <p class="viz-title">表:無呼吸の重症度と眼瞼弛緩症の起こりやすさ(オッズ比)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>無呼吸の重症度</th><th>眼瞼弛緩症のオッズ比</th></tr>
            </thead>
            <tbody>
              <tr><td>軽度</td><td class="num">2.56倍</td></tr>
              <tr><td>中等度</td><td class="num">4.62倍</td></tr>
              <tr><td>重度</td><td class="num">7.64倍</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Wang MY, et al.(2016年メタ分析、6研究・767人を統合、健康な人と比較したオッズ比)</p>
      </div>
    `,
    sources: [
      { label: "Aiello F, Gallo Afflitto G, et al. “Lax eyelid condition (LEC) and floppy eyelid syndrome (FES) prevalence in obstructive sleep apnea syndrome (OSA) patients: a systematic review and meta-analysis.” Graefes Arch Clin Exp Ophthalmol. 2023;261(7):1869-1878.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10198907/" },
      { label: "American Academy of Ophthalmology EyeWiki「Floppy Eyelid Syndrome」", url: "https://eyewiki.aao.org/Floppy_Eyelid_Syndrome" }
    ]
  },
  {
    title: "妊娠後期に突然始まる脚のむずむず、実は多くの人が経験しているって知っていますか",
    date: "2026-11-02",
    conclusion: "妊娠後期になって初めて脚がむずむずする人は多く、妊娠に伴う一時的なむずむず脚症候群である可能性が高く、出産後は自然に軽くなることがほとんどです。",
    body: "お腹が大きくなる妊娠後期に、急に脚の奥がむずむずして寝つけなくなった…という経験はありませんか。これは「妊娠関連むずむず脚症候群」と呼ばれる、妊娠中だけに起こりやすい一時的な症状です。米国睡眠医学会が紹介した研究では、妊娠後期の女性1,563人のうち36%にむずむず脚症候群の症状が見られ、そのうち半数は中等度から重度だったと報告されています。症状のある人はない人に比べ、眠りの質や日中の調子が悪いと答える割合が2倍だったそうです。別の研究でも、症状は妊娠7〜8か月ごろに最も強くなり、出産後は数か月で自然と軽くなっていく人が多いと分かっています。鉄不足やホルモン変化が関係していると考えられていますが、まだはっきりとは分かっていないんです。妊娠中は使える薬も限られるため、脚のストレッチや温める工夫から試す人が多いようです。心当たりがある人は市販薬に頼らず、妊婦健診の際に遠慮なく相談してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:妊娠後期の女性1,563人を対象にした調査結果</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">36%</span>
            <span class="stat-label">妊娠後期にむずむず脚症候群の症状があった女性の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2倍</span>
            <span class="stat-label">症状がある人が「眠りの質が悪い」「日中の調子が悪い」と答えた割合(症状がない人との比較)</span>
          </div>
        </div>
        <p class="viz-note">出典:Dunietz GL, et al.(University of Michigan、妊娠後期の女性1,563人を対象とした調査、AASM紹介)</p>
      </div>
      <div class="viz">
        <p class="viz-title">表:むずむず脚症候群の症状の経過(目安)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>時期</th><th>症状の目安</th></tr>
            </thead>
            <tbody>
              <tr><td>妊娠初期</td><td>目立たないことが多い</td></tr>
              <tr><td>妊娠中期</td><td>徐々に出始める人も</td></tr>
              <tr><td>妊娠7〜8か月頃</td><td>症状が最も強くなりやすい</td></tr>
              <tr><td>出産後数か月</td><td>多くは自然に軽くなる</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Manconi M, et al. Neurology. 2004;63(6):1065-1069(642人を対象とした前向き研究)</p>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Study links restless legs syndrome to poor sleep quality, impaired daytime function in pregnant women」", url: "https://aasm.org/study-links-restless-legs-syndrome-to-poor-sleep-quality-impaired-daytime-function-in-pregnant-women/" },
      { label: "Manconi M et al. “Restless legs syndrome and pregnancy.” Neurology. 2004;63(6):1065-1069.", url: "https://pubmed.ncbi.nlm.nih.gov/15452299/" }
    ]
  },
  {
    title: "心臓の突然死、実は無呼吸の人だけ「真夜中」に集中して起きているって知っていますか",
    date: "2026-11-03",
    conclusion: "心臓が原因の突然死は通常午前6時〜正午に多いのに、睡眠時無呼吸のある人では深夜0時〜午前6時に46%が集中し、その時間帯のリスクは2.57倍に跳ね上がります。",
    body: "心臓が原因で突然死する人は、普通は「起きて活動を始める午前6時〜正午」に最も多いと言われています。ところが睡眠時無呼吸症候群(OSA)がある人では、このパターンがまるごと逆転するそうなんです。メイヨークリニックが、睡眠検査済みで心臓突然死で亡くなった112人を調べたところ、OSAのある人の突然死は46%が「深夜0時〜午前6時」に起きていました。OSAのない人では21%、一般的な人口では16%です。深夜帯だけで比べると、OSAのある人の突然死リスクは他の時間帯の2.57倍にもなり、無呼吸が重いほどリスクも上がっていました。別の1万人超を追跡した研究でも、OSAのある人は突然死自体が起こりやすく、睡眠中の血中酸素濃度が78%未満まで下がる人で特にリスクが高いそうです。寝ている間にリスクが跳ね上がるのは怖い話ですが、CPAP治療で呼吸と酸素濃度を安定させれば抑えられる可能性があります。心当たりがあるなら専門医に相談してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:心臓突然死が「深夜0時〜午前6時」に起きた割合</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">一般的な人口</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:34.8%"></span></span>
            <span class="bar-value">16%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">OSAのない人<br><span class="bar-sub">睡眠検査済み</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:45.7%"></span></span>
            <span class="bar-value">21%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">OSAのある人</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">46%</span>
          </div>
        </div>
        <p class="viz-note">出典:Gami AS, et al. N Engl J Med. 2005;352:1206-1214(睡眠検査を受け、心臓突然死で亡くなった112人の後ろ向き解析)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:OSAをめぐる心臓突然死リスクの基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2.57倍</span>
            <span class="stat-label">OSAのある人の深夜0〜6時における心臓突然死の相対リスク(他の時間帯との比較)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">10,701人</span>
            <span class="stat-label">別の長期追跡研究の対象者数(平均5.3年追跡、142人が突然死)</span>
          </div>
        </div>
        <p class="viz-note">出典:Gami AS, et al. J Am Coll Cardiol. 2013;62(7):610-616(睡眠中の最低酸素飽和度78%未満が強い予測因子)</p>
      </div>
    `,
    sources: [
      { label: "Gami AS, Howard DE, Olson EJ, Somers VK. “Day-Night Pattern of Sudden Death in Obstructive Sleep Apnea.” N Engl J Med. 2005;352:1206-1214.", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa041832" },
      { label: "Gami AS, Olson EJ, Shen WK, et al. “Obstructive Sleep Apnea and the Risk of Sudden Cardiac Death: A Longitudinal Study of 10,701 Adults.” J Am Coll Cardiol. 2013;62(7):610-616.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3851022/" }
    ]
  },
  {
    title: "むずむず脚症候群、実は『貧血じゃないから鉄は足りてる』は思い込みかもしれません",
    date: "2026-11-04",
    conclusion: "むずむず脚症候群では、一般的な貧血の基準より高いフェリチン75ng/mL以下でも、鉄分の補充を検討すべきだと新しいガイドラインが示しています。",
    body: "脚がむずむずして眠れない、むずむず脚症候群(RLS)の人の中には、血液検査で「貧血ではない」と言われて安心した人もいるかもしれません。でも実はそれ、早合点かもしれないんです。米国睡眠医学会(AASM)が2024年に出した新しい診療ガイドラインでは、症状のある人に定期的にフェリチンとトランスフェリン飽和度を測るよう勧めていて、フェリチンが75ng/mL以下、または飽和度が20%未満なら鉄補充を検討すべきだとしています。一般的な貧血の基準はフェリチン15ng/mL前後なので、その5倍近く高い数値でも治療対象になるわけです。フェリチンが75〜100ng/mLの範囲では、飲み薬ではなく点滴での補充が勧められている点もポイントです。脚の違和感を「歳のせい」で片付けず、数字まで気にしてみると、新しい治療の手がかりが見つかるかもしれません。心当たりがあるなら、睡眠外来や神経内科で相談してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:フェリチン値と鉄補充の考え方</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>フェリチン値</th><th>位置づけ</th></tr>
            </thead>
            <tbody>
              <tr><td class="num">15ng/mL前後</td><td>一般的な貧血の診断基準</td></tr>
              <tr><td class="num">75ng/mL以下</td><td>RLSの治療として鉄補充を検討</td></tr>
              <tr><td class="num">75〜100ng/mL</td><td>点滴(IV)のみで鉄補充を検討</td></tr>
              <tr><td class="num">100ng/mL超</td><td>鉄補充は推奨されない</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Winkelman JW, et al. J Clin Sleep Med. 2025(AASM診療ガイドラインの鉄関連グッドプラクティス声明)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:鉄補充の検討基準となる数値</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">75ng/mL以下</span>
            <span class="stat-label">AASMの新ガイドラインが鉄補充の検討を勧めるフェリチンの基準値</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">20%未満</span>
            <span class="stat-label">同じく鉄補充の検討基準となるトランスフェリン飽和度</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「New guideline provides treatment recommendations for restless legs syndrome」", url: "https://aasm.org/new-guideline-provides-treatment-recommendations-for-restless-legs-syndrome/" },
      { label: "Winkelman JW, et al. “Treatment of restless legs syndrome and periodic limb movement disorder: an American Academy of Sleep Medicine clinical practice guideline.” J Clin Sleep Med. 2025;21(1):137-152.", url: "https://jcsm.aasm.org/doi/10.5664/jcsm.11390" }
    ]
  },
  {
    title: "睡眠時無呼吸、実は「肥満の人の病気」とは言えないかもしれません",
    date: "2026-11-05",
    conclusion: "睡眠時無呼吸のある人のうち肥満に当たるのは31.5%にとどまり、残りの68.5%は過体重か普通体重で、体型だけでは判断できない病気だと分かってきました。",
    body: "睡眠時無呼吸というと、お腹が出た体型の人の病気というイメージがあるかもしれません。でも最近の研究では、その思い込みがちょっと違うことが分かってきました。アメリカとスイスの地域住民コホート4つ、合計12,860人分のデータをまとめた2025年の研究では、睡眠時無呼吸のある人のうち肥満(BMI30以上)に当たったのは31.5%だけで、44.4%は過体重、23.5%は普通体重か低体重だったんです。確かに肥満があると無呼吸になりやすさは4.84倍に跳ね上がりますが、それでも大多数は肥満とは言えない体型でした。顎や喉の形、鼻づまり、年齢や性別なども関係しているため、やせ型の人や閉経後の女性ほど見逃されやすいとも言われています。「自分はやせているから大丈夫」と決めつけず、いびきや日中の眠気に心当たりがあれば検査を受けてみる価値がありそうです。CPAP治療は体型を問わず効果が期待できます。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:睡眠時無呼吸のある人における体型の内訳</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">肥満<br><span class="bar-sub">BMI30以上</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:46.0%"></span></span>
            <span class="bar-value">31.5%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">肥満ではない<br><span class="bar-sub">過体重44.4%+普通・低体重23.5%</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">68.5%</span>
          </div>
        </div>
        <p class="viz-note">出典:Esmaeili N, et al. eClinicalMedicine. 2025;83:103221(米国・スイスの地域住民コホート4件、12,860人の統合解析)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:今回の研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">12,860人</span>
            <span class="stat-label">4つの地域住民コホートを統合した解析対象者数(平均年齢66.6歳)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">4.84倍</span>
            <span class="stat-label">肥満のある人が無呼吸になりやすいオッズ比(肥満のない人との比較)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Esmaeili N, et al. “The relationship between obesity and obstructive sleep apnea in four community-based cohorts: an individual participant data meta-analysis of 12,860 adults.” eClinicalMedicine. 2025;83:103221.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12051718/" },
      { label: "Mayo Clinic「Obstructive sleep apnea - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/obstructive-sleep-apnea/symptoms-causes/syc-20352090" }
    ]
  },
  {
    title: "CPAP、最初の90日でうまくいかなくても、まだあきらめなくていいかもしれません",
    date: "2026-11-06",
    conclusion: "CPAPの使用基準を満たせなかった人でも、1年後には36%が使用を続けており、初期の苦戦は必ずしも治療失敗を意味しないことが分かってきました。",
    body: "CPAP治療には、一晩4時間以上・90日のうち7割の夜使うという基準があり、アメリカの医療保険では、この基準を満たせないと治療費の給付が止まってしまうこともあります。でも、カイザーパーマネンテの13万人以上を対象にした2026年の研究では、開始から90日でこの基準を満たせなかった患者さんのうち、1年後も使用を続けていた人が36%もいたことが分かったんです。中には4時間に届かなくても、症状の改善につながる2時間以上は使えていた人も多かったそうです。研究者は、90日間だけの成績で「この人はもう無理」と判断してしまうと、本当は続けられたはずの人の治療機会を奪ってしまうかもしれないと指摘しています。最初の数週間でうまくいかなくても、それだけであきらめるのは早いかもしれません。マスクの調整や使い方の工夫で、後からしっくりくることも十分あるので、担当のクリニックに相談しながら気長に続けてみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAP開始から90日時点での基準達成状況</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">基準を満たした人<br><span class="bar-sub">4時間以上・7割の夜</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:49%"></span></span>
            <span class="bar-value">49%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">基準を満たせなかった人</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:51%"></span></span>
            <span class="bar-value">51%</span>
          </div>
        </div>
        <p class="viz-note">出典:Hwang D, et al. ATS 2026(カイザーパーマネンテ・サザンカリフォルニアの13万人超のデータ)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:基準を満たせなかった人たちの、その後</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">36%</span>
            <span class="stat-label">90日の基準を満たせなかった人のうち、1年後も使用を続けていた割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2時間以上</span>
            <span class="stat-label">4時間の基準に届かなくても、症状の改善が期待できるとされる使用時間の目安</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Hwang D, et al. “Reevaluating the Centers for Medicare and Medicaid Services 90-Day CPAP Adherence Requirement: Persistent Use Among Early Nonadherent Patients.” Am J Respir Crit Care Med. 2026;212(Supplement_1):A6465(ATS 2026 国際会議 抄録 D97-06)", url: "https://academic.oup.com/ajrccm/article/212/Supplement_1/aamag162.6465/8686721" },
      { label: "American Thoracic Society「Early CPAP struggles don't predict treatment failure, study finds」", url: "https://site.thoracic.org/press-releases/early-cpap-struggles-dont-predict-treatment-failure-study-finds" }
    ]
  },
  {
    title: "ASVが合わない心不全の無呼吸に、横隔神経を刺激する新しい治療が登場したって知っていますか",
    date: "2026-11-07",
    conclusion: "心不全に伴う中枢性睡眠無呼吸に対し、2025年のAASM新ガイドラインは横隔神経を刺激する植込み装置を新たな治療選択肢として位置づけました。",
    body: "以前の記事で、無呼吸には喉が塞がる「閉塞性」と、脳の指令が止まる「中枢性(CSA)」があるとお伝えしました。心不全に伴うCSAの治療では「ASV」という機器が使われてきましたが、心臓の働きが弱った人では死亡リスクが上がる試験結果もあり、扱いが難しい治療でした。そこで2025年のAASM新ガイドラインでは、胸に植え込んで横隔神経を刺激する装置が、原発性CSAと心不全に伴うCSAへの新しい選択肢として条件付きで推奨されています。装置が呼吸のリズムを検知し、タイミングを合わせて横隔膜の神経を刺激することで、脳が出し忘れた呼吸の指令を代わりに送るイメージです。臨床試験では、6か月後にAHIが半分以下まで減った人の割合が、刺激群で51%、対照群で11%だったと報告されています。ASVが向かなかった人にも道が開けてきたのは、心強いニュースと言えそうです。気になる人はまず専門医に相談してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:横隔神経刺激によるAHI改善(6か月後に半分以下まで減った人の割合)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">対照群<br><span class="bar-sub">刺激なし</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:21.6%"></span></span>
            <span class="bar-value">11%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">横隔神経刺激群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">51%</span>
          </div>
        </div>
        <p class="viz-note">出典:Costanzo MR, et al. Lancet. 2016;388:974-982(ピボタル試験、6か月時点のAHI改善)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:新ガイドラインの基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">151人</span>
            <span class="stat-label">横隔神経刺激の有効性を検証したピボタル試験の参加者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2025年</span>
            <span class="stat-label">AASMが中枢性無呼吸の新しい治療ガイドラインを公表した年</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Treatment of Central Sleep Apnea in Adults: An AASM Clinical Practice Guideline」(2025年)", url: "https://aasm.org/wp-content/uploads/2026/02/central-sleep-apnea-guideline-AASM-2025.pdf" },
      { label: "Costanzo MR et al. “Transvenous neurostimulation for central sleep apnoea: a randomised controlled trial.” Lancet. 2016;388:974-982.", url: "https://pubmed.ncbi.nlm.nih.gov/27598679/" }
    ]
  },
  {
    title: "生理不順や多毛のPCOS、実は体型に関係なく無呼吸のリスクも上げているかもしれません",
    date: "2026-11-08",
    conclusion: "多嚢胞性卵巣症候群(PCOS)のある女性は、体型にかかわらず睡眠時無呼吸になるリスクが2倍以上高いことが大規模追跡調査で示されています。",
    body: "生理不順や多毛、ニキビなどで知られる「多嚢胞性卵巣症候群(PCOS)」。実はこの病気、睡眠時無呼吸(OSA)とも深い関わりがあるんです。イギリスの一般診療データを使った調査で、PCOSのある女性約7.7万人と、体型をそろえた女性約14.3万人を比較したところ、PCOSのある女性が新たにOSAと診断されるリスクは、体型などを調整した後でも2.26倍高いという結果が出ました。驚きなのは、この差が標準体重の人でもほぼ同じように見られたこと。「痩せているから無呼吸とは無縁」とは言えないんです。ホルモンバランスの乱れが、気道の筋肉や呼吸の調節にも影響しているのではと考えられています。生理不順に加え、いびきや日中の強い眠気が気になる人は、婦人科だけでなく睡眠外来にも相談してみると、思わぬ発見があるかもしれません。治療の基本はCPAPで、睡眠の質が整うとPCOSの症状自体が楽になる人もいるそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:OSA(睡眠時無呼吸)の新規発症率(人口1万人年あたり)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">対照群<br><span class="bar-sub">PCOSなし、体型を一致させた女性</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:40.7%"></span></span>
            <span class="bar-value">3.3人</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">PCOSのある女性</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">8.1人</span>
          </div>
        </div>
        <p class="viz-note">出典:Kumarendran B, et al. Eur J Endocrinol. 2019;180(4):265-272(イギリスの一般診療データベース、追跡期間中の粗発症率)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:PCOSと無呼吸リスクをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2.26倍</span>
            <span class="stat-label">年齢・体型などを調整した後の、PCOSがある女性のOSA発症の調整ハザード比</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">76,978人</span>
            <span class="stat-label">この追跡調査の対象となったPCOSのある女性の人数(対照群は143,077人)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Kumarendran B et al. “Increased risk of obstructive sleep apnoea in women with polycystic ovary syndrome: a population-based cohort study.” Eur J Endocrinol. 2019;180(4):265-272.", url: "https://pubmed.ncbi.nlm.nih.gov/30763274/" },
      { label: "American Academy of Sleep Medicine (Sleep Education)「Women with PCOS May Have Higher Risk of Sleep Apnea」", url: "https://sleepeducation.org/women-pcos-higher-risk-sleep-apnea/" }
    ]
  },
  {
    title: "いびきや無呼吸、実は「舌や喉の筋トレ」で軽くなることがあるって知っていますか",
    date: "2026-11-09",
    conclusion: "舌や喉の筋肉を鍛える「口腔筋機能療法」を続けると、無呼吸の重症度を示すAHIが平均で半分近くまで下がることがメタ分析で示されています。",
    body: "「無呼吸の治療って、機械や手術しかないの?」と思われがちですが、実は舌や喉の筋肉を鍛える「口腔筋機能療法」というアプローチもあるんです。舌を上あごに押し付けたり、喉の奥を意識して動かしたりする体操を日々続けることで、気道を支える筋力を高め、眠っている間に気道がつぶれにくくなると考えられています。2015年に発表されたメタ分析では、この療法を続けた成人の無呼吸低呼吸指数(AHI)が平均24.5回から12.3回まで、およそ半分に下がったという結果が出ました。子どもを対象にした研究ではさらに6割程度の改善が見られ、いびきや日中の眠気、血液中の酸素の下がり方まで良くなる傾向もあったそうです。ただし効果が出るまで数か月はかかり、重症の人では単独での根治は難しいとされています。CPAPやマウスピースと並行して、歯科や耳鼻咽喉科で相談しながら取り入れてみるのが現実的かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:成人における口腔筋機能療法前後のAHI(無呼吸低呼吸指数)の変化</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">療法開始前</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">24.5回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">口腔筋機能療法後</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:50.2%"></span></span>
            <span class="bar-value">12.3回/時</span>
          </div>
        </div>
        <p class="viz-note">出典:Camacho M, et al. Sleep. 2015;38(5):669-675(成人9件の研究・計120人を統合した結果の平均値)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:口腔筋機能療法をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">約50%</span>
            <span class="stat-label">成人におけるAHIの改善率(メタ分析による推定値)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約62%</span>
            <span class="stat-label">子ども(2件の研究・計25人)におけるAHIの改善率</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Camacho M et al. “Myofunctional Therapy to Treat Obstructive Sleep Apnea: A Systematic Review and Meta-analysis.” Sleep. 2015;38(5):669-675.", url: "https://pubmed.ncbi.nlm.nih.gov/25348130/" },
      { label: "Sleep Foundation「Mouth Exercises to Stop Snoring」", url: "https://www.sleepfoundation.org/snoring/mouth-exercises-to-stop-snoring" }
    ]
  },
  {
    title: "日中の眠気だけじゃない、ナルコレプシーは心臓や血管のリスクも高めているかもしれません",
    date: "2026-11-10",
    conclusion: "ナルコレプシーのある人は、高血圧や脂質異常症、主要な心血管イベントのリスクが、同年代の人より明らかに高いことが大規模データ解析で示されています。",
    body: "日中に強い眠気が繰り返し起こる「ナルコレプシー」。笑ったときなどに体の力がふっと抜ける「情動脱力発作」を伴うこともある、脳内のオレキシンという物質が足りなくなって起こる病気です。実はこの病気、心臓や血管のリスクとも関わりがあるんです。アメリカの保険請求データ約2.2万人を分析した2025年の研究では、ナルコレプシーのある人は高血圧のリスクが1.4倍、脂質異常症が1.41倍、糖尿病が1.5倍、主要な心血管イベントは1.69倍高いという結果が出ました。驚くのは、25歳未満の若い世代でもリスクの上昇がはっきり見られたこと。これを受けて2024年には、米国心臓協会の専門誌で血圧や体重、腹囲を年1回チェックするよう勧める専門家パネルの提言も出されています。日中の眠気だけでなく、血圧や体重の変化にも気を配り、睡眠専門医や循環器内科と連携しながら経過を見ていくのが大切かもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:ナルコレプシーと心血管リスク(保険請求データ約2.2万人、ハザード比)</p>
        <div class="viz-bars">
          <p class="bar-group-label">高血圧</p>
          <div class="bar-row">
            <span class="bar-label">ナルコレプシーなし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:71.4%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">ナルコレプシーあり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.40倍</span>
          </div>
          <p class="bar-group-label">主要心血管イベント(MACE)</p>
          <div class="bar-row">
            <span class="bar-label">ナルコレプシーなし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:59.2%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">ナルコレプシーあり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.69倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Kaufmann CN, et al. J Am Heart Assoc. 2025;14:e039899(MarketScan保険請求データ、propensity score適合後の調整ハザード比)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:ナルコレプシーと心血管リスクをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">22,293人</span>
            <span class="stat-label">この解析の対象となったナルコレプシー患者数(対照群は63,709人)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">14項目</span>
            <span class="stat-label">2024年に米国心臓協会の専門誌で公表された、ナルコレプシー患者への心血管リスク管理に関する専門家パネルの提言数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Kaufmann CN et al. “Narcolepsy Is Associated With Subclinical Cardiovascular Disease as Early as Childhood: A Big Data Analysis.” J Am Heart Assoc. 2025;14:e039899.", url: "https://www.ahajournals.org/doi/10.1161/JAHA.124.039899" },
      { label: "Kwon Y et al. “Cardiovascular Risks in People With Narcolepsy: Expert Panel Consensus Recommendations.” J Am Heart Assoc. 2024;13:e035168.", url: "https://www.ahajournals.org/doi/10.1161/JAHA.124.035168" }
    ]
  },
  {
    title: "睡眠時無呼吸、実は骨をもろくしているかもしれません",
    date: "2026-11-11",
    conclusion: "閉塞性睡眠時無呼吸のある人は骨密度が低く、骨粗しょう症のリスクが健康な人の2倍前後に上がることがメタ分析で示されています。",
    body: "睡眠時無呼吸と聞くと、血圧や心臓への影響を思い浮かべる人が多いかもしれませんが、実は骨の健康にも関わっているらしいんです。呼吸が止まるたびに血液中の酸素が下がったり眠りが浅くなったりすることが、骨をつくる細胞の働きを妨げている可能性があると考えられています。2022年に発表されたメタ分析では、15件の研究・計11万人以上のデータを統合した結果、無呼吸のある人は腰椎の骨密度が有意に低く、骨粗しょう症と診断されるリスクも約2倍高いことが分かりました。2024年に発表された別のメタ分析でも、骨密度の低下と骨粗しょう症リスクの上昇が同様に報告されています。特に閉経後の女性や高齢の人は、骨が弱くなりやすい時期と無呼吸が重なりやすいため注意が必要かもしれません。CPAP治療で骨への影響まで改善するかはまだ分かっていませんが、無呼吸が重い人は、骨密度の検査についても医療機関に相談してみると安心につながるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:閉塞性睡眠時無呼吸(OSA)の有無別、骨粗しょう症のオッズ比(2件のメタ分析)</p>
        <div class="viz-bars">
          <p class="bar-group-label">2022年メタ分析(15件の研究・計113,082人)</p>
          <div class="bar-row">
            <span class="bar-label">OSAなし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:49.3%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">OSAあり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.03倍</span>
          </div>
          <p class="bar-group-label">2024年メタ分析(4件の研究)</p>
          <div class="bar-row">
            <span class="bar-label">OSAなし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:45.9%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">OSAあり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.18倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Wang C, et al. Front Endocrinol. 2022;13:1013771(腰椎骨密度の平均差-0.05、T-scoreの平均差-0.47も報告)/ Chan YH, et al. Sleep Med Rev. 2024;78:102006(調整オッズ比、95%信頼区間1.14-4.16)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:睡眠時無呼吸と骨粗しょう症をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">113,082人</span>
            <span class="stat-label">2022年のメタ分析(15件の研究)が対象としたOSA患者・健常者の合計人数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2.18倍</span>
            <span class="stat-label">2024年のメタ分析(4件の研究)で示された骨粗しょう症の調整オッズ比</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Chan YH et al. “The Association Between Obstructive Sleep Apnea and Osteoporosis: A Systematic Review and Meta-Analysis.” Sleep Med Rev. 2024;78:102006.", url: "https://doi.org/10.1016/j.smrv.2024.102006" },
      { label: "Wang C et al. “Relationship Between Obstructive Sleep Apnea-Hypopnea Syndrome and Osteoporosis in Adults: A Systematic Review and Meta-Analysis.” Front Endocrinol. 2022;13:1013771.", url: "https://www.frontiersin.org/journals/endocrinology/articles/10.3389/fendo.2022.1013771/full" }
    ]
  },
  {
    title: "ナルコレプシーの診断、実は男性と女性でこんなに差があるって知っていますか",
    date: "2026-11-12",
    conclusion: "ナルコレプシーの診断までの遅れは平均8年にも及び、特に女性は男性より診断が遅れやすいことが分かっています。",
    body: "日中に強い眠気やカタプレキシーが起きる「ナルコレプシー」、実は診断までにかなりの時間がかかることが多いんです。2014年に米国で発表された、新たに診断された109人の調査では、症状が出てから正しく診断されるまでの遅れが中央値で8年にも及んでいました。さらに驚くのは、この遅れに男女差があったこと。同じような症状を訴えていたにもかかわらず、男性の85%は症状発症から16年以内に診断がついていたのに対し、女性は28年もかかっていたと報告されています。眠気の強さを調べる客観的な検査では女性の方がむしろ重かったというのに、です。日中の眠気が「怠けている」「うつっぽい」と誤解されやすいことが、背景の一つと考えられているんです。どうしても眠気を抑えられない、突然体の力が抜けるといった症状が続くなら、「そのうち治る」と流さず、早めに睡眠専門医に相談してみることが、長い診断の遅れを防ぐ第一歩になるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:症状発症から診断までの期間(男女別、109人を対象とした調査)</p>
        <div class="viz-bars">
          <p class="bar-group-label">対象者の85%が診断を受けるまでの年数</p>
          <div class="bar-row">
            <span class="bar-label">男性</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:57.1%"></span></span>
            <span class="bar-value">16年</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">女性</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">28年</span>
          </div>
        </div>
        <p class="viz-note">出典:Journal of Clinical Sleep Medicine 2014;10(1):89-95(新規診断患者109人を対象とした調査、AASM紹介記事より)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:ナルコレプシー診断の遅れをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">8年</span>
            <span class="stat-label">症状発症から正しい診断までの遅れ(中央値、109人の新規診断患者を対象とした調査)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1.53倍</span>
            <span class="stat-label">同じ時点で未診断のままである確率(女性 vs 男性のハザード比、p=0.04)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Women experience longer delay in narcolepsy diagnosis」", url: "https://aasm.org/women-experience-longer-delay-in-narcolepsy-diagnosis/" },
      { label: "Sleep Foundation「Diagnosing Narcolepsy」", url: "https://www.sleepfoundation.org/narcolepsy/diagnosis" }
    ]
  },
  {
    title: "無呼吸検査で「軽め」と言われても、実は心臓の危険信号を見逃しているかもしれません",
    date: "2026-11-13",
    conclusion: "無呼吸の重さが一晩ごとに大きく変動する人は、平均的な重症度が同じでも、心筋梗塞や脳卒中などのリスクが約3割高いことが新しい研究でわかりました。",
    body: "「無呼吸の検査は一晩受ければ十分」と思っていませんか?オーストラリアのフリンダース大学の研究チームが、在宅用のセンサーで数か月にわたって呼吸を記録した3000人以上のデータを調べたところ、無呼吸の重さが一晩ごとに大きく変動する人は、平均的な重症度がほぼ同じ人と比べて、心筋梗塞や脳卒中、心不全といった深刻な出来事が起こる可能性が約3割高いことがわかったんです。一泊だけの検査では、たまたま軽めの夜に当たると本当のリスクを見落としてしまう危険があるというわけです。特に「検査では軽めだったから大丈夫」と思っていた人ほど、見直すきっかけになるかもしれません。研究チームはまだ「変動そのものが心臓に悪い」と確定したわけではないと慎重な姿勢ですが、毎晩の眠りの波を知ることの大切さを示す結果と言えそうです。症状が続くようなら、一度の検査結果だけで安心せず、再検査やCPAPを含めた治療を医師に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:無呼吸の夜ごとの変動と主要な心血管イベントのオッズ比</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">夜ごとの変動<br><span class="bar-sub">小さいグループ</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:76.9%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">夜ごとの変動<br><span class="bar-sub">大きいグループ</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.30倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Lechat B, et al. SLEEP. 2026(在宅センサーによる長期モニタリング、非致死的な主要心血管・脳血管イベントのオッズ比、平均重症度とは独立)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">3,000人以上</span>
            <span class="stat-label">在宅センサーで数か月にわたり毎晩の呼吸を記録した解析対象者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約30%</span>
            <span class="stat-label">夜ごとの変動が大きい人の心血管イベントリスク上昇(変動が小さい人との比較)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Flinders University「Sleep patterns may reveal hidden heart risks」", url: "https://news.flinders.edu.au/blog/2026/04/08/sleep-patterns-may-reveal-hidden-heart-risks/" },
      { label: "Lechat B, et al. “High night-to-night variability in OSA severity is associated with prevalent cardiovascular disease.” SLEEP. 2026;zsag084.", url: "https://academic.oup.com/sleep/advance-article/doi/10.1093/sleep/zsag084/8541706" }
    ]
  },
  {
    title: "むずむず脚症候群の「増悪」、実はオピオイドなら5年たっても効果が安定するかもしれません",
    date: "2026-11-14",
    conclusion: "ドパミン作動薬で症状が悪化する「増悪」を起こしたむずむず脚症候群でも、少量のオピオイド治療なら5年間、効果も用量もほぼ変わらず安定することが米国の追跡調査でわかりました。",
    body: "むずむず脚症候群(RLS)の治療では、長年の定番だったドパミン作動薬を使い続けると、症状が早い時間から出たり範囲が広がったりする「増悪」が起きやすいことが知られています。では増悪が起きた人には何が残されているのか。実はその答えの一つが、少量のオピオイドなんです。米国の「全米RLSオピオイドレジストリ」に登録された患者さんたちを5年間追跡した最新の研究によると、症状の重さを示すIRLSスコアは登録時13.3点から5年後も13.1点とほぼ変わらず、睡眠への影響を示すISIスコアも10.6点から9.6点にゆるやかに改善していました。用量を少しずつ増やしていく必要がある人もいますが、全体としては「効果も用量も驚くほど安定していた」というのが研究チームの結論です。もちろんオピオイドには依存などのリスクもあるため自己判断での使用は禁物ですが、増悪に悩んでいるなら選択肢の一つとして主治医に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:登録時と5年後のスコア比較(全米RLSオピオイドレジストリ)</p>
        <div class="viz-bars">
          <p class="bar-group-label">症状の重さ(IRLSスコア)</p>
          <div class="bar-row">
            <span class="bar-label">登録時</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">13.3点</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">5年後</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:98.5%"></span></span>
            <span class="bar-value">13.1点</span>
          </div>
          <p class="bar-group-label">睡眠への影響(ISIスコア)</p>
          <div class="bar-row">
            <span class="bar-label">登録時</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">10.6点</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">5年後</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:90.6%"></span></span>
            <span class="bar-value">9.6点</span>
          </div>
        </div>
        <p class="viz-note">出典:Winkelman JW, et al. SLEEP. 2026;49(5):zsag008(全米RLSオピオイドレジストリ、オピオイドによる治療を受けた増悪RLS患者を対象とした5年間の追跡調査)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:全米RLSオピオイドレジストリの基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">500人</span>
            <span class="stat-label">オピオイドによる治療を受けていた登録時のRLS患者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">5年間</span>
            <span class="stat-label">用量と症状の安定性を追跡した期間</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Winkelman JW, et al. “Effectiveness and dose stability of opioids in patients with restless leg syndrome: 5-year findings from the National Restless Legs Syndrome Opioid Registry.” SLEEP. 2026;49(5):zsag008.", url: "https://academic.oup.com/sleep/advance-article-abstract/doi/10.1093/sleep/zsag008/8427231" },
      { label: "PubMed「Effectiveness and dose stability of opioids in patients with restless leg syndrome: 5-year findings from the National Restless Legs Syndrome Opioid Registry」", url: "https://pubmed.ncbi.nlm.nih.gov/41543123/" }
    ]
  },
  {
    title: "子どもの「成長痛」、実はむずむず脚症候群が隠れているかもしれません",
    date: "2026-11-15",
    conclusion: "子どもの「成長痛」の中には、実はむずむず脚症候群(RLS)が隠れていることがあり、米国の子どもの2〜4%にみられると報告されています。",
    body: "「足が痛い、足が痛い」と訴える子どもに、「成長痛だから大丈夫」と伝えてきた方は多いかもしれません。でも実はその症状、むずむず脚症候群(RLS)というれっきとした睡眠関連の病気である可能性があるんです。米国の調査では子どもの2〜4%がRLSにあてはまるとされ、なかには「ADHDかと思われていたら実はRLSだった」というケースも報告されています。手足を動かさずにはいられない感覚が夜になると強まり、眠りの質を落としてしまうのが特徴です。米国メイヨークリニックが538人の子どもを調べた研究では、RLSと診断された子どもの83%に鉄不足がみられ、72%には家族にも同じ症状を持つ人がいたそうです。「毎晩のように脚が痛い」と訴えるなら、単なる成長の一時的な現象と決めつけず、小児科や睡眠専門医に相談してみる価値がありそうです。血液検査で鉄の状態を調べるだけで分かることもあるので、思ったよりハードルは低いかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:RLSと診断された子どもにみられた特徴(メイヨークリニック、538人の調査)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">鉄不足がみられた割合</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">83%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">家族にRLSがいた割合</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:86.7%"></span></span>
            <span class="bar-value">72%</span>
          </div>
        </div>
        <p class="viz-note">出典:Mayo Clinic News Network「Mayo Clinic Minute: Restless legs syndrome in kids」(小児睡眠外来を受診した538人の記録を調査)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:子どものむずむず脚症候群(RLS)の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2〜4%</span>
            <span class="stat-label">米国の子どものうちRLSにあてはまるとされる割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">538人</span>
            <span class="stat-label">メイヨークリニックの小児睡眠外来調査の対象数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Mayo Clinic News Network「Mayo Clinic Minute: Restless legs syndrome in kids」", url: "https://newsnetwork.mayoclinic.org/discussion/mayo-clinic-minute-restless-legs-syndrome-in-kids/" },
      { label: "Sleep Foundation「Sleep Disorders in Children」", url: "https://www.sleepfoundation.org/children-and-sleep/sleep-disorders-in-children" }
    ]
  },
  {
    title: "体重が思うように減らなくても、実は運動そのものが無呼吸を軽くしてくれるかもしれません",
    date: "2026-11-16",
    conclusion: "有酸素運動や筋力トレーニングは、体重がほとんど減らなくても無呼吸の重症度(AHI)を下げることが複数のメタ解析で示されています。",
    body: "睡眠時無呼吸症候群(OSA)の治療といえば、まず体重を減らすことが勧められがちです。でも実は、体重があまり落ちなくても、運動そのものに無呼吸を軽くする効果があるかもしれないんです。2014年発表のメタ解析では、ウォーキングなどの運動療法を行った129人を調べたところ、体重はほとんど変わらなかったのに、1時間あたりの無呼吸・低呼吸の回数(AHI)が平均6.27回も減っていました。2024年の睡眠医学誌のメタ解析でも、有酸素運動と筋力トレーニングを組み合わせた群でAHIが約7回減った一方、BMIの変化はわずか0.72だったと報告されています。筋肉のつき方や呼吸の使い方が変わることが関係しているのかもしれません。もちろん運動だけでCPAPの代わりになるわけではないので、すでに治療中の方も主治医に相談しながら、無理のない範囲で体を動かす習慣を取り入れてみると、治療の効果をさらに後押しできるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:運動療法によるAHIの減少幅(2つのメタ解析)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">2014年のメタ解析<br><span class="bar-sub">運動療法群129人</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:88.6%"></span></span>
            <span class="bar-value">-6.27回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">2024年のメタ解析<br><span class="bar-sub">有酸素運動+筋力トレ</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">-7.08回/時</span>
          </div>
        </div>
        <p class="viz-note">出典:Iftikhar IH, et al. Lung. 2014;192(1):175-184 / Lin CF, et al. J Clin Sleep Med. 2024;20(11):1839-1849</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:AHIの改善幅とBMIの変化の比較(2024年メタ解析)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">-7.08回/時</span>
            <span class="stat-label">運動療法によるAHIの減少幅</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">-0.72</span>
            <span class="stat-label">同じ研究でのBMIの変化(ほぼ変化なし)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Iftikhar IH, et al. “Effects of exercise training on sleep apnea: a meta-analysis.” Lung. 2014;192(1):175-184.", url: "https://pubmed.ncbi.nlm.nih.gov/24077936/" },
      { label: "Lin CF, et al. “Effects of aerobic exercise and resistance training on obstructive sleep apnea: a systematic review and meta-analysis.” J Clin Sleep Med. 2024;20(11):1839-1849.", url: "https://pubmed.ncbi.nlm.nih.gov/39150699" }
    ]
  },
  {
    title: "心房細動の手術を受けた人、実はCPAPを長く続けるほど『その後』の再発が減るかもしれません",
    date: "2026-11-17",
    conclusion: "重度の無呼吸がある心房細動の患者では、カテーテル手術後1年を過ぎてからの再発率が、CPAPを長期間続けた人で7.6%、続けなかった人で21.6%だったと報告されています。",
    body: "心房細動の治療で「カテーテルアブレーション」という手術を受ける人は増えていますが、実はこの手術の後、無呼吸の治療を続けているかどうかで「その後」の運命が変わるかもしれないんです。日本の研究チームが、重度の無呼吸(AHI30以上)がある心房細動の患者さんを、アブレーション後の再発率で比較しました。手術後1年以内はCPAPの有無で差がなかったものの、1年を過ぎてからの再発率は、長期間CPAPを続けた人で7.6%、続けなかった人で21.6%と、3倍近い差があったんです。年齢や心臓の状態を揃えて比べても、続けた人は再発リスクが約3割程度まで下がっていました。手術直後は違いが見えにくくても、何年も続けることで効果が積み重なっていくのかもしれません。アブレーションを受けた方も、これから受ける方も、CPAPを根気よく続けることが、長期的には心臓を守ることにつながるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:アブレーション手術後、1年を過ぎてからの心房細動再発率(VLR)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">長期CPAP群<br><span class="bar-sub">157人(33.7%)</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:35.2%"></span></span>
            <span class="bar-value">7.6%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">CPAP非継続群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">21.6%</span>
          </div>
        </div>
        <p class="viz-note">出典:Tanaka N, et al. J Am Heart Assoc. 2025;14(10):e038742(重度OSAのある心房細動患者466人、アブレーション後1年を過ぎてからの再発率)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:長期CPAP使用と再発リスクをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">0.30倍</span>
            <span class="stat-label">年齢や心機能などを調整した後の、長期CPAP群における1年超再発の調整ハザード比(95%信頼区間0.14-0.57)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">466人</span>
            <span class="stat-label">この研究の対象となった重度OSAのある心房細動患者の人数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Tanaka N, et al. “Impact of Long-Term CPAP Adherence on Recurrence After Atrial Fibrillation Ablation in Patients With Severe Sleep Apnea.” J Am Heart Assoc. 2025;14(10):e038742.", url: "https://www.ahajournals.org/doi/10.1161/JAHA.124.038742" },
      { label: "Yeghiazarians Y, et al. “Obstructive Sleep Apnea and Cardiovascular Disease: A Scientific Statement From the American Heart Association.” Circulation. 2021;144(3):e56-e67.", url: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000000988" }
    ]
  },
  {
    title: "舌下神経刺激療法、実は効果が本当に見えてくるのは2年後からかもしれません",
    date: "2026-11-18",
    conclusion: "舌下神経刺激療法は、使い始めの2年間は糖尿病や高血圧のリスクがむしろ上がるものの、2年を超えると前者は約8割、後者は約5割下がると報告されています。",
    body: "以前紹介した舌下神経刺激療法、実はCPAPを続けられない人の体に長期的にどんな変化をもたらすのか調べた研究があるんです。アメリカの保険請求データを使い、この装置を入れた患者さん約3400人と、入れる資格はあったけれど実際には入れなかった患者さんを比べたところ、治療開始から2年未満では糖尿病や高血圧と新たに診断されるリスクがむしろやや高まっていました。でも2年を超えてから見ると様子が一変し、糖尿病の新規診断リスクは約8割、高血圧は約5割も下がっていたんです。短期間だけ見ると逆効果に思える治療も、長い目で見ると違う顔を見せるようです。ただしもともと糖尿病や高血圧があった人では、治療後早期にほかの心血管イベントのリスクがやや高まったとの報告もあり、今後の研究で詳しく確認される必要があります。CPAPがどうしても合わない人は、こうした長期的な視点も含め、主治医や睡眠専門医に一度相談してみるとよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:舌下神経刺激療法後の糖尿病・高血圧の新規診断ハザード比(基礎心疾患なしの患者)</p>
        <div class="viz-bars">
          <p class="bar-group-label">糖尿病の新規診断</p>
          <div class="bar-row">
            <span class="bar-label">治療開始から<br><span class="bar-sub">2年未満</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.06倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">治療開始から<br><span class="bar-sub">2年以降</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:17.9%"></span></span>
            <span class="bar-value">0.19倍</span>
          </div>
          <p class="bar-group-label">高血圧の新規診断</p>
          <div class="bar-row">
            <span class="bar-label">治療開始から<br><span class="bar-sub">2年未満</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.70倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">治療開始から<br><span class="bar-sub">2年以降</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:28.8%"></span></span>
            <span class="bar-value">0.49倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Kondamuri N, et al. JAMA Otolaryngol Head Neck Surg. 2026;152:858-867(保険請求データ、未治療の同等候補患者と比較した調整ハザード比)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:この研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">3,395組</span>
            <span class="stat-label">舌下神経刺激療法を受けた患者と、受けなかった候補患者のマッチングペア数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約12万人</span>
            <span class="stat-label">比較対象を選ぶ元になった、CPAPをうまく使えなかった無呼吸患者の母集団規模</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Kondamuri N, et al. “Hypoglossal Nerve Stimulation and the Incidence of Cardiovascular Disease.” JAMA Otolaryngol Head Neck Surg. 2026;152:858-867.", url: "https://jamanetwork.com/journals/jamaotolaryngology/fullarticle/2851684" },
      { label: "UChicago Medicine「Hypoglossal nerve stimulation for obstructive sleep apnea shows downstream health benefits」", url: "https://www.uchicagomedicine.org/forefront/research-and-discoveries-articles/hypoglossal-nerve-stimulation-for-obstructive-sleep-apnea" }
    ]
  },
  {
    title: "自分では気づかないうちに脚がピクピク動く、それって「周期性四肢運動障害」かもしれません",
    date: "2026-11-19",
    conclusion: "周期性四肢運動障害は本人の自覚がないまま脚などが動き睡眠を妨げる病気で、成人の4〜11%にみられ、2025年にAASMが新しい治療指針を公表しました。",
    body: "夜中に脚や腕がピクッピクッと一定のリズムで動いてしまう「周期性四肢運動障害(PLMD)」、実はむずむず脚症候群とはまた別の病気だって知っていますか。動きは20〜40秒おきに繰り返されることが多く、本人は眠っているつもりでも脳はそのたびに浅く覚醒し、翌日の眠気や集中力の低下につながることがあるんです。しかも自分では気づかず、同じベッドで眠る家族に指摘されて初めて気づく人も少なくありません。成人の4〜11%、子どもでも5〜8%にみられるとされ、確定診断には終夜睡眠ポリグラフ検査が必要です。2025年には米国睡眠医学会(AASM)がこの病気とむずむず脚症候群の治療指針を13年ぶりに更新し、鉄の状態を確認したうえでの補充や、治療していない睡眠時無呼吸のような悪化要因への対処を重視する内容が盛り込まれました。心当たりがある人は、睡眠専門医に相談してみるとよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:周期性四肢運動障害(PLMD)とむずむず脚症候群(RLS)の違い</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>比較項目</th><th>PLMD</th><th>RLS</th></tr>
            </thead>
            <tbody>
              <tr><td>自覚症状</td><td>本人が気づかないことが多い</td><td>むずむず・不快感を自覚する</td></tr>
              <tr><td>動きが起こる場面</td><td>睡眠中に周期的に反復</td><td>主に安静時・入眠前</td></tr>
              <tr><td>確定診断</td><td>終夜睡眠ポリグラフ検査が必須</td><td>問診が中心</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:PLMDに関する主な数値</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">4〜11%</span>
            <span class="stat-label">成人でPLMDがみられる頻度</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">5〜8%</span>
            <span class="stat-label">子どもでPLMDがみられる頻度</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">20〜40秒</span>
            <span class="stat-label">四肢の動きが繰り返される典型的な間隔</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">13年ぶり</span>
            <span class="stat-label">AASMがRLS・PLMDの治療指針を改訂した周期(2012年→2025年)</span>
          </div>
        </div>
        <p class="viz-note">出典:Sleep Foundation「Periodic Limb Movement Disorder」、Winkelman JW, et al. J Clin Sleep Med. 2025;21(1):137-152.</p>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Periodic Limb Movement Disorder」", url: "https://www.sleepfoundation.org/periodic-limb-movement-disorder" },
      { label: "Winkelman JW, et al. “Treatment of Restless Legs Syndrome and Periodic Limb Movement Disorder: An American Academy of Sleep Medicine Clinical Practice Guideline.” J Clin Sleep Med. 2025;21(1):137-152.", url: "https://doi.org/10.5664/jcsm.11390" }
    ]
  },
  {
    title: "注射じゃなく「飲むタイプ」のやせ薬が、無呼吸の重さまで改善するかもしれません",
    date: "2026-11-20",
    conclusion: "経口のGLP-1薬オルフォルグリプロンが、肥満を伴う無呼吸の重症度を、CPAPを使っていない人で平均4割以上改善させたと臨床試験で報告されました。",
    body: "以前、注射タイプの減量薬チルゼパチドが無呼吸の重さを大きく減らすという話をしましたが、今回はさらに身近な「飲み薬」の話です。2026年11月発表の「ATTAIN-OSA」という臨床試験では、経口のGLP-1薬オルフォルグリプロンを52週間使ったところ、CPAPを使っていない肥満を伴う中等度〜重度の無呼吸の人で、1時間あたりの無呼吸・低呼吸の回数(AHI)がベースラインから平均4割以上減りました。すでにCPAPを使っている人が併用した場合でも、約3割弱の改善が見られたそうです。体重や血圧、炎症の値まで一緒に下がったのも興味深い点です。注射が苦手で治療をためらっていた人には、飲み薬という選択肢が増えるのは心強いニュースかもしれません。ただしまだ承認前の段階で、吐き気などの副作用も報告されています。今CPAPを使っている人は自己判断でやめず、主治医に相談しながら今後の情報を待つのがよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:オルフォルグリプロン52週投与によるAHI変化率(ATTAIN-OSA試験)</p>
        <div class="viz-bars">
          <p class="bar-group-label">CPAP未使用グループ(ベースラインAHI 50.7回/時)</p>
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill" style="width:14.4%"></span></span>
            <span class="bar-value">-6.3%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">オルフォルグリプロン群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">-43.8%</span>
          </div>
          <p class="bar-group-label">CPAP併用グループ(ベースラインAHI 57.6回/時)</p>
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill" style="width:6.8%"></span></span>
            <span class="bar-value">-3.0%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">オルフォルグリプロン群</span>
            <span class="bar-track"><span class="bar-fill" style="width:62.8%"></span></span>
            <span class="bar-value">-27.5%</span>
          </div>
        </div>
        <p class="viz-note">出典:Malhotra A, et al. JAMA. 2026(ATTAIN-OSA試験、52週時点のAHI変化率)</p>
      </div>
    `,
    sources: [
      { label: "Malhotra A, et al. “Orforglipron for Obstructive Sleep Apnea: Results From 2 Randomized Clinical Trials (ATTAIN-OSA).” JAMA. 2026.", url: "https://jamanetwork.com/journals/jama/fullarticle/2856406" },
      { label: "JAMA「Orforglipron for Obstructive Sleep Apnea: Research Summary」", url: "https://jamanetwork.com/journals/jama/fullarticle/2856405" }
    ]
  },
  {
    title: "もともと小児てんかんの薬だったその錠剤、無呼吸にも効くかもしれないって知っていますか",
    date: "2026-11-21",
    conclusion: "もともと小児てんかんの治療薬だったスルチアムが、臨床試験で無呼吸・低呼吸の回数を用量に応じて最大34.6%減らしたと報告されました。",
    body: "これまでの無呼吸の薬は、気道の筋肉や脳の呼吸中枢に働きかけるタイプが中心でしたが、今回話題なのは、実はもともと小児てんかんの治療薬だった「スルチアム」という薬です。炭酸脱水酵素という酵素を抑えることで血液中の二酸化炭素のバランスを変化させ、眠っている間も呼吸をしようとする力を保ちやすくする仕組みだと考えられています。ヨーロッパの「FLOW試験」では、中等度から重度の無呼吸がある298人に、就寝前にこの薬を3段階の用量で15週間飲んでもらったところ、プラセボ群に比べて無呼吸・低呼吸の回数が、用量が多いほど大きく減ったと報告されました。血液中の酸素の下がり方も改善したそうです。ただまだ第2相試験の段階で、無呼吸の薬としては承認されていません。てんかんの薬だからと自己判断で試すのは禁物ですが、CPAPがどうしても合わない人にとって、薬で無呼吸を抑える未来が近づいているのは心強いニュースかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:スルチアムの用量別AHI変化(FLOW試験、15週時点)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">100mg群</span>
            <span class="bar-track"><span class="bar-fill" style="width:47.4%"></span></span>
            <span class="bar-value">-16.4%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">200mg群</span>
            <span class="bar-track"><span class="bar-fill" style="width:87.3%"></span></span>
            <span class="bar-value">-30.2%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">300mg群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">-34.6%</span>
          </div>
        </div>
        <p class="viz-note">出典:Randerath W, et al. Lancet. 2025(FLOW試験、プラセボ群に対する相対的なAHI3a減少率、15週時点)</p>
      </div>
    `,
    sources: [
      { label: "Randerath W, et al. “Sultiame once per day in obstructive sleep apnoea (FLOW): a multicentre, randomised, double-blind, placebo-controlled, dose-finding, phase 2 trial.” Lancet. 2025;406(10514):1983-1992.", url: "https://pubmed.ncbi.nlm.nih.gov/41077049/" },
      { label: "ClinicalTrials.gov「Efficacy, Safety and Tolerability of Sulthiame in Patients With Obstructive Sleep Apnea (OSA)」(NCT05236842)", url: "https://clinicaltrials.gov/study/NCT05236842" }
    ]
  },
  {
    title: "眠れない夜が何年も続くと、実は脳の老化が3.5歳分早まるかもしれません",
    date: "2026-11-22",
    conclusion: "3年以上続く慢性的な不眠症のある高齢者は、軽度認知障害や認知症を新たに発症するリスクが、不眠症のない人より約4割高いと報告されました。",
    body: "「ただの寝不足」と片付けてしまいがちな不眠症、実は脳の老化と関係しているかもしれないという研究結果が出ました。アメリカのメイヨークリニックの研究チームが、認知機能に問題のない65歳以上の高齢者2750人を平均5.6年追跡したところ、週3日以上かつ3か月以上続く「慢性不眠症」のある人は、軽度認知障害や認知症を新たに発症するリスクが、不眠症のない人に比べて約4割高いという結果になったんです。発症率で見ると、不眠症がある人は14%、ない人は10%でした。さらに調査開始時に「いつもより眠れていない」と答えた人ほど脳画像検査で加齢に伴う変化が目立ち、その認知機能の低下は脳が3.5歳分余分に老け込んだのに近いとも説明されています。もちろんこれは関連を示したにすぎず、不眠症が直接の原因だと確定したわけではありません。ただ「眠れないのはいつものこと」と片付けず、長く続く不眠は一度睡眠専門医に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:慢性不眠症の有無による軽度認知障害・認知症の発症率(メイヨークリニック高齢化研究)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">慢性不眠症なし</span>
            <span class="bar-track"><span class="bar-fill" style="width:71.4%"></span></span>
            <span class="bar-value">10%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">慢性不眠症あり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">14%</span>
          </div>
        </div>
        <p class="viz-note">出典:Carvalho DZ, et al. Neurology. 2025;105(7):e214155(平均5.6年の追跡、年齢・高血圧・睡眠薬使用・無呼吸などで調整後のハザード比1.4)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:この研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2,750人</span>
            <span class="stat-label">追跡対象となった、認知機能に問題のなかった高齢者の数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">5.6年</span>
            <span class="stat-label">追跡調査の期間(中央値)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1.4倍</span>
            <span class="stat-label">慢性不眠症がある人の、軽度認知障害・認知症の発症ハザード比</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">3.5歳分</span>
            <span class="stat-label">不眠症による認知機能低下が、脳の老化に換算すると相当するとされた年数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Carvalho DZ, et al. “Associations of Chronic Insomnia, Longitudinal Cognitive Outcomes, Amyloid-PET, and White Matter Changes in Cognitively Normal Older Adults.” Neurology. 2025;105(7):e214155.", url: "https://pubmed.ncbi.nlm.nih.gov/40929630/" },
      { label: "American Academy of Neurology「Can't Sleep? Insomnia Associated With Accelerated Brain Aging」", url: "https://www.aan.com/PressRoom/Home/PressRelease/5282" }
    ]
  },
  {
    title: "舌下神経刺激、実は『電池も体に埋め込まない』新タイプが承認されたって知っていますか",
    date: "2026-11-23",
    conclusion: "体内に電池を埋め込まない新しいタイプの舌下神経刺激装置が2025年8月に米国で承認され、1年後にはAHIが平均70%近くも下がったと報告されています。",
    body: "舌下神経刺激療法といえば、胸に電池(充電器)を埋め込むInspireというタイプが有名ですが、2025年8月、ベルギーのNyxoah社が開発した「Genio(ジーニオ)」という新しいタイプの装置が米国FDAに承認されました。このGenioは本体に電池を内蔵せず、専用のパッチを肌に貼って体の外から電力を送る「リードレス」方式で、左右両側の舌の筋肉を同時に刺激してくれるのが特徴なんです。CPAPを試したけれどどうしても合わなかった、あるいは続けられなかったという115人を対象にした米国の臨床試験では、1年後に無呼吸低呼吸指数(AHI)が平均で70.8%も下がり、約9割の人が治療に満足したと報告されています。もちろん手術が必要な治療なので誰にでも向くわけではありませんが、CPAPが合わなかった人の選択肢がまた一つ増えたと言えそうです。気になる人は、まず睡眠専門医に相談してみるのがいいかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:DREAM試験(米国)、1年後の治療反応率</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">AHI改善<br><span class="bar-sub">Sher基準の反応率</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:63.5%"></span></span>
            <span class="bar-value">63.5%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">酸素飽和度低下指数(ODI)改善<br><span class="bar-sub">反応率</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:71.3%"></span></span>
            <span class="bar-value">71.3%</span>
          </div>
        </div>
        <p class="viz-note">出典:Woodson BT, et al. J Clin Sleep Med. 2025;21(11):1883-1891(米国DREAM試験、115人、12か月後)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:この治験の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">115人</span>
            <span class="stat-label">米国の治験に参加した、CPAPが合わなかった患者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">70.8%</span>
            <span class="stat-label">1年後のAHI低下率(中央値、全体位)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">90%</span>
            <span class="stat-label">治療に満足したと答えた患者の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2025年8月</span>
            <span class="stat-label">米国FDAがこの装置を承認した時期</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「Nyxoah receives FDA approval for Genio system」", url: "https://aasm.org/nyxoah-receives-fda-approval-for-genio-system/" },
      { label: "Woodson BT, et al. “Bilateral hypoglossal nerve stimulation for obstructive sleep apnea: a nonrandomized clinical trial.” J Clin Sleep Med. 2025;21(11):1883-1891.", url: "https://pubmed.ncbi.nlm.nih.gov/40702817/" }
    ]
  },
  {
    title: "薬が効かないむずむず脚症候群、実は『脚に貼るだけ』の治療器があるって知っていますか",
    date: "2026-11-24",
    conclusion: "薬で十分に効果が出ないむずむず脚症候群に対して、脚に装着する電気刺激デバイスでも実際の診療で症状スコアが大きく下がることが分かってきました。",
    body: "むずむず脚症候群(RLS)は、夜になると脚の奥にモヤモヤ・ピリピリした不快感が現れて、動かさずにはいられなくなる病気です。治療の主役はこれまで薬でしたが、プラミペキソールなどのドパミン作動薬は長く使うと逆に症状が悪化する「増悪」が起こりやすいことも知られています。そんな中、2023年に米国FDAがマーケティング認可を出したのが、両脚のひざ下に装着し、腓骨神経という神経に電気刺激を送る「TOMAC」というウェアラブル機器です。薬だけでは十分に抑えられなかった患者232人を対象にした2026年の実診療データでは、90日後に症状の重さを示すスコアが平均で25.7点から17.3点まで下がり、約8割の人に臨床的に意味のある改善がみられました。米国睡眠医学会のガイドラインでも条件付きで推奨されており、薬に抵抗がある人にとっては試してみる価値のある選択肢かもしれません。気になる人は睡眠専門医に相談してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:TOMAC療法 90日後のIRLS重症度スコアの変化(THRIVE試験)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">治療開始前<br><span class="bar-sub">ベースライン</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">25.7点</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">90日後</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:67.3%"></span></span>
            <span class="bar-value">17.3点</span>
          </div>
        </div>
        <p class="viz-note">出典:Singh H, et al. SLEEP. 2026;49(9):zsag140(IRLS重症度スコア、0〜40点、解析対象232人の平均値)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:THRIVE試験の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">232人</span>
            <span class="stat-label">薬だけでは効果不十分だった患者のうち、90日解析の対象になった人数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約8割</span>
            <span class="stat-label">臨床的に意味のある改善(3点以上のスコア低下)が見られた人の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約4割</span>
            <span class="stat-label">90日後に「中等度〜重度」から「軽度」まで下がった人の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2023年</span>
            <span class="stat-label">米国FDAがこの装置にマーケティング認可を出した年</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「FDA Grants De Novo Request for Restless Legs Syndrome Therapy」", url: "https://aasm.org/fda-grants-de-novo-request-for-restless-legs-syndrome-therapy/" },
      { label: "Singh H, et al. “Real-world effectiveness and safety of tonic motor activation therapy for refractory restless legs syndrome: 90-day outcomes from the THRIVE prospective observational study.” SLEEP. 2026;49(9):zsag140.", url: "https://academic.oup.com/sleep/article/49/9/zsag140/8700358" }
    ]
  },
  {
    title: "無呼吸の「重さ」、実は毎晩違っていて、そのブレ自体が心臓のリスクかもしれません",
    date: "2026-11-25",
    conclusion: "無呼吸の重症度は毎晩変動し、そのブレが大きい人ほど心臓や脳の病気のリスクが平均の重さとは別に高まることがわかってきました。",
    body: "睡眠時無呼吸の検査は、ふつう1泊だけ病院や自宅で行い、その夜のデータから「軽症・中等症・重症」が決まります。でも実は、無呼吸の重さって毎晩同じじゃないんです。寝る姿勢やお酒、鼻づまりなどで、同じ人でも夜によってかなりブレることがわかっています。2026年に発表された約3,100人規模の研究では、このブレが大きい人ほど、平均的な重症度とは関係なく、心臓発作や脳卒中、心不全などを経験している割合が約1.3倍高かったと報告されました。別の研究でも、ブレが大きい人は血圧がコントロールしにくい傾向が示されています。つまり「検査した日がたまたま軽かった」だけで安心してしまうと、本当はリスクの高い人を見逃してしまうかもしれないんです。症状が強いのに検査結果と実感が合わない気がする場合は、複数夜にわたる検査やCPAPなどの治療について、一度医師に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:夜ごとの無呼吸重症度のブレと心血管イベント経験の関係</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">夜ごとのブレ<br><span class="bar-sub">小さいグループ</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:74.6%"></span></span>
            <span class="bar-value">1.00倍(基準)</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">夜ごとのブレ<br><span class="bar-sub">大きいグループ</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.34倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Lechat B, et al. SLEEP. 2026(2026年3月26日オンライン先行公開)(非致死性の主要心血管・脳血管イベントの発生オッズ比、平均的なOSA重症度などで調整後、95%信頼区間1.04〜1.72)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">3,159人</span>
            <span class="stat-label">在宅での複数夜モニタリングを受けた解析対象者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">8.0回 vs 2.8回</span>
            <span class="stat-label">ブレが大きいグループと小さいグループの、1時間あたりの無呼吸・低呼吸の変動幅の目安</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約1.3倍</span>
            <span class="stat-label">ブレが大きいグループで心血管・脳血管イベントを経験していた人の割合(平均重症度で調整後)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約1.5倍</span>
            <span class="stat-label">別の研究で見られた、ブレが最も大きいグループの血圧コントロール不良のリスク</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "EurekAlert!(Flinders University press release)「Sleep patterns may reveal hidden heart risks」", url: "https://www.eurekalert.org/news-releases/1123076" },
      { label: "Lechat B, et al. “High night-to-night variability in sleep apnea severity is associated with uncontrolled hypertension.” npj Digit Med. 2023;6:65.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10060245/" }
    ]
  },
  {
    title: "透析を受けている人の「むずむず脚」、実は4人に1人が経験しているって知っていますか",
    date: "2026-11-26",
    conclusion: "血液透析を受けている人はむずむず脚症候群になりやすく、世界的な研究では4人に1人以上が経験していると報告されています。",
    body: "むずむず脚症候群(RLS)は、脚の奥に虫が這うような不快感があって、じっとしていられなくなる病気です。実はこの症状、血液透析を受けている人にとても多いことが分かっています。世界中の研究をまとめた報告では、血液透析患者さんのおよそ27%、つまり4人に1人以上がRLSを経験しているとされ、一般の人の5〜10%と比べてかなり高い数字なんです。米国の医学誌に載った別の報告でも、末期腎不全の患者さんの約24%にRLSが見られるとされ、腎臓との結びつきの強さがうかがえます。背景には、腎臓の働きが落ちることで鉄の使われ方がうまくいかなくなり、脳の中で鉄が不足しがちになることが関係していると考えられています。夜になると症状が強まりやすく、眠りが浅くなって日中のだるさにつながることも少なくありません。脚のむずむず感が気になる場合は、鉄の状態を調べてもらったり、薬の調整について主治医に相談してみるのがおすすめです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:むずむず脚症候群(RLS)の有病率の違い</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">一般人口</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:29.4%"></span></span>
            <span class="bar-value">5〜10%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">末期腎不全の患者</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:88.2%"></span></span>
            <span class="bar-value">約24%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">血液透析患者</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">27.2%</span>
          </div>
        </div>
        <p class="viz-note">出典:Zhou Y, et al. Brain Behav. 2024(血液透析患者のメタ分析);Winkelman JW, Wipper B. JAMA. 2026(総説)</p>
      </div>
    `,
    sources: [
      { label: "Zhou Y, et al. “Global prevalence of restless legs syndrome among hemodialysis patients: A systematic review and meta-analysis.” Brain Behav. 2024;14(2):e3378.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10784193/" },
      { label: "Winkelman JW, Wipper B. “Restless Legs Syndrome: A Review.” JAMA. 2026;335(8):703-714.", url: "https://pubmed.ncbi.nlm.nih.gov/41563785/" }
    ]
  },
  {
    title: "体位療法、実は装置をやめた後も「寝る向き」のクセが1年続くって知っていますか",
    date: "2026-11-27",
    conclusion: "体位療法を半年間続けた人は、装置をやめた後も3人中2人以上が側臥位で眠る習慣を保ち、無呼吸の改善が1年後も続いたと報告されました。",
    body: "以前、仰向けで眠ると無呼吸が悪化する「体位依存性無呼吸(POSA)」というタイプを紹介しましたが、今回はその治療法である体位療法の新しい研究です。2026年5月、米国胸部学会(ATS)の学術集会で発表された「PAVLOV試験」では、CPAPと体位療法を比較したところ、体位療法を使った人のうち3人中2人以上が、半年間の装置使用を終えたあとも横向きで眠る習慣を保ち続け、装置なしでも無呼吸が抑えられた状態が1年後まで続いていたそうです。一方CPAP群では、治療をやめて3ヵ月後に良好な状態を保てた人がいなかったとも報告されています。研究者は、効果はCPAPと同等で、体への負担が少なく続けやすい点を強調しています。体位依存性無呼吸はOSA患者の最大75%にみられるとされ、CPAPが合わない人には、体が「横向きで眠るクセ」を覚えてくれるという発想自体、心強いニュースかもしれません。気になる人は専門医に相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:治療をやめた後も「良好な状態」を保てた人の割合(PAVLOV試験)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">CPAP群<br><span class="bar-sub">中止3ヵ月後</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:2%"></span></span>
            <span class="bar-value">該当者なし</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">体位療法群<br><span class="bar-sub">装置使用終了1年後</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:67%"></span></span>
            <span class="bar-value">3人中2人超</span>
          </div>
        </div>
        <p class="viz-note">出典:米国胸部学会(ATS)プレスリリース「PAVLOV試験」(2026年5月発表)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:体位依存性無呼吸(POSA)をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">最大75%</span>
            <span class="stat-label">睡眠時無呼吸(OSA)患者のうち、体位依存性(POSA)とされる割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">最大40%</span>
            <span class="stat-label">CPAPを十分に使いこなせていないとされる患者の割合</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Thoracic Society「Positional Therapy Offers Lasting Benefits for Most Positional OSA Patients」", url: "https://site.thoracic.org/press-releases/positional-therapy-offers-lasting-benefits-for-most-positional-osa-patients" },
      { label: "EurekAlert!(American Thoracic Society press release)「Positional therapy offers lasting benefits for most positional OSA patients」", url: "https://www.eurekalert.org/news-releases/1127702" }
    ]
  },
  {
    title: "夜中の変な「うめき声」、実はいびきとは別のちゃんとした病気かもしれません",
    date: "2026-11-28",
    conclusion: "睡眠中に低いうめき声を長く出し続ける「カタスレニア」という珍しい病気があり、CPAP治療で改善することが報告されています。",
    body: "「隣で寝ている人が、低い声でうんうん唸っている」——それ、いびきとは別の「カタスレニア」という珍しい睡眠の病気かもしれません。カタスレニアは、眠っている間に大きく息を吸ったあと、ゆっくり息を吐きながら低いうめき声を長く出し続ける症状で、レム睡眠の時間帯に起こりやすいとされています。本人は気づかないことが多く、一緒に寝る家族やパートナーが「うるさくて眠れない」と困って気づくケースが目立つそうです。睡眠の問題で検査を受けた人のうち、カタスレニアがみられる人は0.17〜0.4%程度と報告されており、珍しい部類ですが、呼吸に関わる睡眠の病気の一つとされています。米スタンフォード大の研究チームが女性患者7人を調べたところ、CPAP使用中はうめき声がおさまったそうです。マウスピースや扁桃摘出術で改善した例もあります。いびきと違う「うめき声」を指摘されたら、睡眠外来への相談も考えてみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:カタスレニア(睡眠時のうめき声)をめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">0.17〜0.4%</span>
            <span class="stat-label">睡眠の問題で検査を受けた人のうち、カタスレニアがみられた割合(報告された範囲)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">7人</span>
            <span class="stat-label">CPAP使用中にうめき声がおさまったと報告された研究の対象患者数(米スタンフォード大)</span>
          </div>
        </div>
        <p class="viz-note">出典:Sleep Foundation「Catathrenia」;AASM「Catathrenia can be successfully treated with CPAP, reports new study」</p>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Catathrenia」", url: "https://www.sleepfoundation.org/sleep-disorders/catathrenia" },
      { label: "AASM「Catathrenia can be successfully treated with CPAP, reports new study」", url: "https://aasm.org/new-study-in-the-journal-sleep-finds-that-catathrenia-can-be-successfully-treated-with-cpap/" }
    ]
  },
  {
    title: "子どもの居眠りや「集中できない」、実はADHDではなくナルコレプシーかもしれません",
    date: "2026-11-29",
    conclusion: "子どものナルコレプシーは強い眠気が落ち着きのなさや注意力散漫として出やすく、ADHDと誤診されたり、カタプレキシーが顔のチックと見逃されたりすることがあります。",
    body: "子どもがやたらと眠そうにしていたり、ぼーっとして集中できなかったりすると、「ADHDかも」と思われがちです。でも実はその正体、ナルコレプシーという睡眠の病気かもしれません。ナルコレプシーは本来、強い眠気と「カタプレキシー」という急に力が抜ける発作が特徴ですが、子どもの場合は眠気が落ち着きのなさやイライラとして出やすく、行動の問題と誤解されやすいんです。さらにカタプレキシーも、体全体ではなく顔だけに出ることが多く、最大80%の子どもで「ただのチック」のように見えてしまうとされています。発症は10〜30歳ごろに多いとされ、ちょうど学校生活が忙しくなる思春期前後と重なるため、「寝不足のせい」「やる気がないだけ」で済まされてしまうことも少なくありません。お子さんの眠気や表情の変化が気になるときは、一度小児の睡眠を診ている専門医に相談してみるのも良いかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:子どものナルコレプシーをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">最大80%</span>
            <span class="stat-label">小児のカタプレキシーが体ではなく顔だけに現れ、「チック」のように見える割合(報告された範囲)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">10〜30歳</span>
            <span class="stat-label">ナルコレプシーの発症が多いとされる年齢の目安</span>
          </div>
        </div>
        <p class="viz-note">出典:Sleep Foundation「Narcolepsy Symptoms」;Mayo Clinic「Narcolepsy - Symptoms and causes」</p>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Narcolepsy Symptoms」", url: "https://www.sleepfoundation.org/narcolepsy/symptoms" },
      { label: "Mayo Clinic「Narcolepsy - Symptoms and causes」", url: "https://www.mayoclinic.org/diseases-conditions/narcolepsy/symptoms-causes/syc-20375497" }
    ]
  },
  {
    title: "朝起きたら片目がぼやける、それって無呼吸が関係する視神経の病気かもしれません",
    date: "2026-11-30",
    conclusion: "虚血性視神経症(NAION)という朝起きて片目が見えにくくなる病気は、睡眠時無呼吸がある人ほど発症リスクが高いと報告されています。",
    body: "朝起きたら片方の目だけぼやけて見えにくい、そんな経験はありませんか。それ、「虚血性視神経症(NAION)」という、視神経の血の巡りが滞って起こる病気かもしれません。50代以降に多く、痛みはないのに視野の一部が欠けたり視力が落ちたりし、片目だけに起こることがほとんどです。実はこのNAION、睡眠時無呼吸との関連が繰り返し報告されているんです。米国睡眠医学会の専門誌に載ったレビューでは、NAIONを発症した人のうち無呼吸を抱えていた割合は一般よりかなり高いとされ、2019年の台湾の大規模追跡調査でも、無呼吸がある人はNAIONの発症リスクが約1.7倍高いという結果が出ています。背景には、無呼吸による夜間の酸素不足や血圧の急な変動が視神経の血流を不安定にすることが関係しているとみられています。朝、片目の見え方に違和感を覚えたら、眼科の受診と合わせて無呼吸の検査も考えてみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:NAION(虚血性視神経症)と睡眠時無呼吸の関連</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">4.9倍</span>
            <span class="stat-label">NAION患者が無呼吸を合併しているリスク(一般集団との比較、ある前向き研究より)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1.66倍</span>
            <span class="stat-label">無呼吸がある人がNAIONを発症するリスク(台湾の大規模追跡調査、2019年、95%信頼区間1.08〜2.55)</span>
          </div>
        </div>
        <p class="viz-note">出典:Journal of Clinical Sleep Medicine「Obstructive Sleep Apnea and Nonarteritic Anterior Ischemic Optic Neuropathy」;Acta Ophthalmologica「Nonarteritic anterior ischaemic optic neuropathy and its association with obstructive sleep apnoea」(2019年)</p>
      </div>
    `,
    sources: [
      { label: "Journal of Clinical Sleep Medicine「Obstructive Sleep Apnea and Nonarteritic Anterior Ischemic Optic Neuropathy: Evidence for an Association」", url: "https://pubmed.ncbi.nlm.nih.gov/23772197/" },
      { label: "Acta Ophthalmologica「Nonarteritic anterior ischaemic optic neuropathy and its association with obstructive sleep apnoea: a health insurance database study」", url: "https://pubmed.ncbi.nlm.nih.gov/30171667/" }
    ]
  },
  {
    title: "眠れない夜が続くのは「結果」じゃなく「原因」、不眠症が心臓病を引き起こすかもしれません",
    date: "2026-12-01",
    conclusion: "不眠症は心臓病の単なる結果ではなく原因である可能性が高いと2026年のレビューで指摘され、不眠の症状が増えるほど心血管リスクも段階的に上がるとされています。",
    body: "「眠れないのはストレスのせい」と思われがちですが、実は順番が逆で、不眠症そのものが心臓病を引き起こしている可能性があるんです。2026年に学術誌Journal of Sleep Researchに載ったレビューでは、遺伝情報を使った解析も含めて検証し、不眠は高血圧や心筋梗塞、脳卒中のリスクを一貫して高める「原因」らしいと結論づけました。ある大規模な追跡調査では、不眠の症状が1つだけの人で心血管病を発症した割合が約7%だったのに対し、症状が3つ重なる人では約18%まで上がっていたそうです。別の2023年のメタ解析でも、不眠症のある人は心筋梗塞になるリスクがない人の約1.7倍という結果が出ています。ただしこのレビュー、治療すれば本当にリスクが下がるのかはまだはっきり証明されていないとも指摘しているんです。「眠れないだけ」と軽く見ず、長引く不眠は専門医に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:不眠の症状の数と心血管病を発症した人の割合(大規模追跡調査)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">不眠症状<br><span class="bar-sub">1つ</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:39%"></span></span>
            <span class="bar-value">約7%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">不眠症状<br><span class="bar-sub">3つ</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">約18%</span>
          </div>
        </div>
        <p class="viz-note">出典:Pengo MF, et al. J Sleep Res. 2026;35(4):e70299(レビュー内で紹介された追跡調査、調整ハザード比1.07〜1.18)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:不眠症と心筋梗塞の発症リスク(2023年メタ解析)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1.69倍</span>
            <span class="stat-label">不眠症のある人が心筋梗塞を発症するリスク(不眠症のない人との比較、95%信頼区間1.41〜2.02)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1.56倍</span>
            <span class="stat-label">睡眠時間が5時間以下の人が心筋梗塞を発症するリスク(7〜8時間睡眠の人との比較)</span>
          </div>
        </div>
        <p class="viz-note">出典:Dean YE, et al. Clin Cardiol. 2023;46(4):376-385</p>
      </div>
    `,
    sources: [
      { label: "Pengo MF, et al. 「Insomnia and Cardiovascular Disease: Untangling a Complex Relationship」 Journal of Sleep Research. 2026;35(4):e70299.", url: "https://pubmed.ncbi.nlm.nih.gov/41656501/" },
      { label: "Dean YE, et al. 「Association between insomnia and the incidence of myocardial infarction: A systematic review and meta-analysis」 Clinical Cardiology. 2023;46(4):376-385.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10106668/" }
    ]
  },
  {
    title: "更年期の「眠れない」と「ほてり」、実は一緒に治すプログラムがあるって知っていますか",
    date: "2026-12-02",
    conclusion: "更年期特有の不眠とホットフラッシュは、更年期向けに調整した認知行動療法(CBT-MI)で同時に軽くできる可能性が、2026年の無作為化パイロット試験で示されました。",
    body: "更年期になると、夜中に何度も「ほてり(ホットフラッシュ)」で目が覚めて、そのまま眠れなくなってしまう人が少なくありません。実はこの「ほてりのせいで眠れない」というパターンに合わせて、不眠症の認知行動療法(CBT-I)を更年期向けにアレンジしたプログラムがあるんです。米国テキサス大学医学部などのチームが、不眠とほてりを抱える更年期の女性43人を対象に行った無作為化試験では、8週間で4回、専門家と面談するこのプログラムを受けたグループのほうが、不眠の重症度スコアが平均10.2点下がり、対照群の6.2点より大きく改善したそうです。ほてりが生活に与える影響や、眠りへの自信を示すスコアも同様に改善していました。ただ効果は3か月ほどで弱まる傾向もみられ、研究チームもまだ小規模な試験段階だと述べています。「年だから仕方ない」と諦めず、婦人科や睡眠外来に相談してみる価値はありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:更年期向け不眠プログラム(CBT-MI)と更年期教育のみ(対照群)の比較(治療直後)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">CBT-MI<br><span class="bar-sub">更年期向け不眠プログラム</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">10.2点改善</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">対照群<br><span class="bar-sub">更年期教育のみ</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:61%"></span></span>
            <span class="bar-value">6.2点改善</span>
          </div>
        </div>
        <p class="viz-note">出典:不眠重症度指数(ISI)の治療前後の変化量(点数が大きいほど改善)。Arentson-Lantz EJ, et al. Menopause. 2026(オンライン先行公開)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:この試験の概要</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">43人</span>
            <span class="stat-label">試験に参加した、不眠とほてりを抱える更年期の女性の人数(平均53.6歳)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">8週・4回</span>
            <span class="stat-label">CBT-MIプログラムの面談回数と期間(1回50分)</span>
          </div>
        </div>
        <p class="viz-note">出典:The Menopause Society「Cognitive-Behavioral Therapy Shows Promise Managing Menopausal Insomnia and Hot Flashes」(2026年5月)</p>
      </div>
    `,
    sources: [
      { label: "The Menopause Society「Cognitive-Behavioral Therapy Shows Promise Managing Menopausal Insomnia and Hot Flashes」", url: "https://menopause.org/?p=5912" },
      { label: "Arentson-Lantz EJ, et al. 「Cognitive Behavioral Therapy for Menopausal Insomnia in Perimenopausal and Postmenopausal Women: A Pilot Randomized Controlled Trial」 Menopause. 2026", url: "https://menopause.org/wp-content/uploads/press-release/MENO-D-25-00387.pdf" }
    ]
  },
  {
    title: "脱力発作のないナルコレプシー2型、実は新しいオレキシンの薬が効くかもしれません",
    date: "2026-12-03",
    conclusion: "カタプレキシー(脱力発作)を伴わない「ナルコレプシー2型」にも、新しいオレキシン受容体作動薬アリキサオレクストンが効果を示したと、第2相試験の結果が報告されました。",
    body: "ナルコレプシーには、脱力発作(カタプレキシー)を伴う1型と、伴わない2型があります。1型は脳内でオレキシンをつくる神経がほぼ失われていますが、2型はオレキシン量が正常に近いことも多く、なぜ強い眠気が出るのか実はよくわかっていません。オレキシンを補う新薬「オレキシン受容体作動薬」は、てっきり1型向きだと思われていました。ところが米アルカーミズ社の第2相試験「Vibrance-2」で、2型の患者93人に新薬アリキサオレクストンを8週間投与したところ、14mgと18mgの群で、覚醒を保てる時間を測る検査(MWT)と日中の眠気の強さ(ESS)が、プラセボ群より統計的に意味のある差で改善したそうです。重い副作用も目立ちませんでした。まだ予備的な第2相の結果ですが、「脱力発作がないから大したことない」と思われがちな2型にも、効く薬が育ってきているのは心強いニュースかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:ナルコレプシー1型と2型の違い</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>1型(カタプレキシーあり)</th><th>2型(カタプレキシーなし)</th></tr>
            </thead>
            <tbody>
              <tr><td>脱力発作</td><td>あり</td><td>なし</td></tr>
              <tr><td>オレキシン(ヒポクレチン)量</td><td>大きく低下</td><td>正常に近いことが多い</td></tr>
              <tr><td>ナルコレプシー全体に占める割合</td><td>64〜86%程度</td><td>14〜36%程度</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Sleep Foundation「Are There Different Types of Narcolepsy?」</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:Vibrance-2試験(第2相)の結果、プラセボ群との比較</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>用量</th><th>MWT(覚醒維持検査)</th><th>ESS(眠気の強さ)</th></tr>
            </thead>
            <tbody>
              <tr><td>10mg</td><td>有意差なし</td><td>有意差なし</td></tr>
              <tr><td>14mg</td><td class="num">p=0.049(有意)</td><td>有意差なし</td></tr>
              <tr><td>18mg</td><td class="num">p=0.047(有意)</td><td class="num">p=0.046(有意)</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Alkermes「Alkermes Presents Detailed Positive Results from Vibrance-2 Phase 2 Study of Alixorexton in Adults with Narcolepsy Type 2 at SLEEP 2026」</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:試験の概要</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">93人</span>
            <span class="stat-label">試験に参加したナルコレプシー2型の患者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">8週間</span>
            <span class="stat-label">アリキサオレクストンを1日1回投与した期間</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約6分</span>
            <span class="stat-label">投与前の平均的な覚醒維持時間(MWT)の目安</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約17点</span>
            <span class="stat-label">投与前の平均的な日中の眠気スコア(ESS)の目安</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Are There Different Types of Narcolepsy?」", url: "https://www.sleepfoundation.org/narcolepsy/what-narcolepsy/are-there-different-types-narcolepsy" },
      { label: "Alkermes「Alkermes Presents Detailed Positive Results from Vibrance-2 Phase 2 Study of Alixorexton in Adults with Narcolepsy Type 2 at SLEEP 2026」", url: "https://investor.alkermes.com/news-releases/news-release-details/alkermes-presents-detailed-positive-results-vibrance-2-phase-2" }
    ]
  },
  {
    title: "CPAPとは逆に、口の中を「吸う」ことで気道を広げる治療器があるって知っていますか",
    date: "2026-12-04",
    conclusion: "空気を送り込むCPAPとは逆に、口の中を陰圧にして舌を引き出す「iNAP」という治療器で、中等度から重度の無呼吸患者の52%に効果が見られました。",
    body: "CPAP治療は鼻や顔にマスクを密着させ、空気を送り込んで気道を広げる仕組みです。効果は折り紙付きですが、「マスクをつけて眠るのがどうしても苦手」「息苦しくて落ち着かない」と感じる人もいます。そんな人向けに、仕組みが真逆の治療器があるのをご存じでしょうか。「iNAP」という装置は、口に含んだマウスピース部分を小さなポンプにつなぎ、口の中の空気を吸い出して陰圧をつくることで、舌や軟口蓋を自然に前方へ引き出し、気道を広げます。2024年に発表された多施設共同研究では、中等度から重度の無呼吸がある患者63人のうち52%で、無呼吸・低呼吸の回数が半分以下に減るという基準を満たしたそうです。副作用も口の中の乾燥や刺激といった軽いものがほとんどでした。CPAPがどうしても合わないと感じている人は、こうした選択肢もあることを念頭に、一度主治医に相談してみるとよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:CPAPとiNAPの仕組みの違い</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th></th><th>CPAP</th><th>iNAP</th></tr>
            </thead>
            <tbody>
              <tr><td>圧力の向き</td><td>陽圧(空気を送り込む)</td><td>陰圧(口の中の空気を吸い出す)</td></tr>
              <tr><td>装着部位</td><td>鼻・顔のマスク</td><td>口に含むマウスピース</td></tr>
              <tr><td>気道が広がる仕組み</td><td>圧力で気道を押し広げる</td><td>舌・軟口蓋を前方に引き出す</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:多施設共同研究での改善率(Sher基準の達成)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">Sher基準を達成<br><span class="bar-sub">AHIが50%以上減少かつ治療後AHI20以下</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:52%"></span></span>
            <span class="bar-value">52%</span>
          </div>
        </div>
        <p class="viz-note">出典:Nilius G, et al. Sleep Med. 2024;119:139-146(中等度〜重度の無呼吸患者63人が解析対象、95%信頼区間40〜64%、p&lt;0.001)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:研究の概要</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">130人</span>
            <span class="stat-label">試験に登録された患者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">63人</span>
            <span class="stat-label">主要評価項目の解析対象になった患者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">28日後</span>
            <span class="stat-label">再検査でも効果が持続していた期間</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">AHI 15〜55</span>
            <span class="stat-label">試験の対象となった重症度の範囲</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Nilius G, et al. “Multi-center safety and efficacy study of a negative-pressure intraoral device in obstructive sleep apnea.” Sleep Med. 2024;119:139-146.", url: "https://pubmed.ncbi.nlm.nih.gov/38678757/" },
      { label: "U.S. FDA 510(k) Clearance Letter K220907「iNAP Sleep Therapy System」(Somnics, Inc.)", url: "https://www.accessdata.fda.gov/cdrh_docs/pdf22/K220907.pdf" }
    ]
  },
  {
    title: "CPAP治療を始めたら、閉塞型とは別の「中枢性」の無呼吸が現れることがあるって知っていますか",
    date: "2026-12-05",
    conclusion: "CPAP治療を始めた人の一部に、閉塞型とは別の「中枢性」の無呼吸が新たに現れることがあり、多くは8週間ほどで自然に治まるとされています。",
    body: "CPAP治療は鼻や顔のマスクから空気を送り込み、閉塞した気道を広げて無呼吸を防ぐ治療法です。ところが、CPAPを使い始めてから今度は脳の呼吸中枢の調節がうまく働かず、呼吸そのものが一時的に止まる「中枢性無呼吸」が新たに顔を出すことがあるんです。かつては「複雑型睡眠無呼吸」、今は「治療時出現中枢性無呼吸」と呼ばれています。米国で1286人のOSA患者を調べた研究では、CPAP導入時に84人、つまり6.5%にこの中枢性無呼吸が見られましたが、多くは8週間ほどで自然に治まり、長く続いたのは1.5%程度だったと報告されています。2025年12月にAASMが発表した新しい診療指針でも、CPAPだけでは安定しない中枢性無呼吸にはバックアップ機能付きの機器を使うことが提案されました。CPAPを始めてしばらく息苦しさを感じても多くは一時的なものですが、長引くようなら再検査も含めて主治医に相談してみるとよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAP導入時に現れる中枢性無呼吸(TECSA)の経過</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1286人</span>
            <span class="stat-label">CPAP導入時の経過を調べたOSA患者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">84人(6.5%)</span>
            <span class="stat-label">初回タイトレーション中に中枢性無呼吸が確認された人数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">8週間</span>
            <span class="stat-label">多くの中枢性無呼吸が自然に治まるまでの期間</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1.5%</span>
            <span class="stat-label">長期的に持続した中枢性無呼吸の割合</span>
          </div>
        </div>
        <p class="viz-note">出典:Javaheri S, Smith J, Chung E. J Clin Sleep Med. 2009;5(3):205-211(OSA患者1286人を対象とした後ろ向き研究);AASM診療指針. J Clin Sleep Med. 2025;21(12):2181-2191</p>
      </div>
    `,
    sources: [
      { label: "Javaheri S, Smith J, Chung E. “The prevalence and natural history of complex sleep apnea.” J Clin Sleep Med. 2009;5(3):205-211.", url: "https://pubmed.ncbi.nlm.nih.gov/19960639/" },
      { label: "Badr MS, Khayat RN, et al. “Treatment of central sleep apnea in adults: an American Academy of Sleep Medicine clinical practice guideline.” J Clin Sleep Med. 2025;21(12):2181-2191.", url: "https://doi.org/10.5664/jcsm.11858" }
    ]
  },
  {
    title: "むずむず脚症候群を治療しないと、実はパーキンソン病のリスクも上がるかもしれません",
    date: "2026-12-06",
    conclusion: "むずむず脚症候群の人は将来パーキンソン病を発症しやすく、治療薬で症状を抑えている人ほどそのリスクが低い傾向が報告されています。",
    body: "むずむず脚症候群(RLS)は、夜になると脚にじっとしていられないような不快感が出てくる神経の病気です。たかが脚のムズムズと思われがちですが、韓国の国民健康保険データを使った研究では、RLSのある人9,919人を最長15年追跡したところ、パーキンソン病を発症した人の割合はRLSのない人では1.0%だったのに対し、RLSのある人では1.6%と高くなっていました。さらに注目したいのは治療との関係です。RLSの薬として長く使われてきたドパミン作動薬で治療を受けていた人は発症率が0.5%にとどまったのに対し、治療を受けていなかった人では2.1%まで上がっていたと報告されています。研究者たちは、ドパミン神経とは別の仕組みが関わっている可能性も指摘していて、原因と結果が証明されたわけではありません。それでも脚の違和感を「よくあること」と放置せず、気になる症状が続くなら医療機関で相談してみるとよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:パーキンソン病の発症率(追跡最長15年、韓国の全国保険データ)</p>
        <div class="viz-bars">
          <p class="bar-group-label">RLSの有無別</p>
          <div class="bar-row">
            <span class="bar-label">RLSなし(対照群)</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:47.6%"></span></span>
            <span class="bar-value">1.0%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">RLSあり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:76.2%"></span></span>
            <span class="bar-value">1.6%</span>
          </div>
          <p class="bar-group-label">RLSの治療の有無別</p>
          <div class="bar-row">
            <span class="bar-label">ドパミン作動薬で治療</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:23.8%"></span></span>
            <span class="bar-value">0.5%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">未治療</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.1%</span>
          </div>
        </div>
        <p class="viz-note">出典:Bang M, et al. JAMA Netw Open. 2025;8(10):e2535759(韓国の全国健康保険データ、RLS患者9,919人を対照群と比較した後ろ向きコホート研究)</p>
      </div>
    `,
    sources: [
      { label: "Bang M, Park D, Kim JH, Kim HS. “Risk of Parkinson Disease Among Patients With Restless Leg Syndrome.” JAMA Netw Open. 2025;8(10):e2535759.", url: "https://pubmed.ncbi.nlm.nih.gov/41051773/" },
      { label: "American Academy of Sleep Medicine. “Restless legs syndrome linked to higher risk of Parkinson's disease.” SleepEducation.org", url: "https://sleepeducation.org/restless-legs-syndrome-linked-to-higher-risk-of-parkinsons-disease/" }
    ]
  },
  {
    title: "CPAPをつける時間、「あと1時間」延ばすだけで死亡リスクが下がるかもしれません",
    date: "2026-12-07",
    conclusion: "フランスの3万人超のCPAP使用者を追跡した研究で、使用時間が1時間長くなるごとに死亡リスクが13%下がるという関係が報告されました。",
    body: "CPAPは「毎晩何時間つけるか」で効果が変わると言われますが、その関係を3万人超のデータで具体的に示した報告があります。2026年のヨーロッパ呼吸器学会(ERS)で発表されたフランスの研究では、2018〜2020年にCPAP治療を始めた成人を、クラウド接続の装置から届く実際の使用時間とともに追跡しました。その結果、1晩あたりの使用時間が1時間長くなるごとに、全死亡のリスクが13%下がるという関係がみられたんです。さらに、使用時間が1晩2時間以上だと死亡リスクが下がり、4時間以上になると死亡と心臓・血管の重い合併症の両方でリスクが下がる傾向もあったそうです。あくまで観察研究なので「使うほど必ず長生きする」と言い切れるわけではありませんが、装着時間を少しでも延ばす工夫は無駄ではないかもしれません。マスクが合わないなどの悩みがあれば、我慢せずかかりつけの医療機関に相談してみましょう。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAP使用時間別の全死亡ハザード比(フランスのCPAP使用者31,700人超、2時間未満/夜を基準)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">2時間未満/夜<br><span class="bar-sub">基準群</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.00</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">2〜4時間/夜</span>
            <span class="bar-track"><span class="bar-fill" style="width:54%"></span></span>
            <span class="bar-value">0.54</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">4〜5時間/夜</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:36%"></span></span>
            <span class="bar-value">0.36</span>
          </div>
        </div>
        <p class="viz-note">出典:ERS Congress 2026(フランス・SNDSデータベースとクラウド接続CPAP機器の使用記録を連結した後ろ向き解析、2時間未満/夜を基準とした全死亡ハザード比)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">31,700人超</span>
            <span class="stat-label">2018〜2020年にCPAP治療を開始したフランスの成人患者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">13%低下</span>
            <span class="stat-label">CPAP使用時間が1時間長くなるごとの全死亡リスクの低下</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "The American Journal of Managed Care「Higher CPAP Adherence Linked With Lower Mortality Risk in OSA」", url: "https://www.ajmc.com/view/higher-cpap-adherence-linked-with-lower-mortality-risk-in-osa" },
      { label: "Respiratory Therapy「CPAP Adherence Tied With Reductions in Mortality, Major Cardiovascular Events, Study Finds」", url: "https://respiratory-therapy.com/?p=185709" }
    ]
  },
  {
    title: "ただの入院のはずが、実は無呼吸まで一緒に見つかる時代になったかもしれません",
    date: "2026-12-08",
    conclusion: "米国睡眠医学会は2025年12月、入院中の成人に無呼吸のスクリーニングとCPAP治療の開始を勧める初のガイドラインを発表しました。",
    body: "風邪やけが、心臓の病気など、無呼吸とは関係なさそうな理由で入院したときも、実は無呼吸が見つかることが少なくないんです。入院中の成人を調べた研究では、中等度から重度の無呼吸を持つ人の割合は対象集団によって25〜77%にもなり、しかもその多くが診断されていないことが分かっています。これを受けて米国睡眠医学会(AASM)は2025年12月、入院患者の無呼吸について初めての診療ガイドラインを発表しました。リスクが高い人には入院中にスクリーニングを行い、新たに見つかった、または治療を受けていない中等度〜重度の無呼吸には、入院中からCPAPなどのPAP治療を始めることを勧めています。すでにCPAPを使っている人は、入院中も基本的に継続した方がいいとされているんです。まだ根拠の強さは「弱い」段階ですが、入院中にいびきや日中の眠気が気になったら、遠慮せずスタッフに伝えてみるのもいいかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:入院中の成人における中等度〜重度の無呼吸の有病率</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">25〜77%</span>
            <span class="stat-label">医療目的で入院した成人のうち、中等度〜重度の無呼吸があると推定される割合(対象集団により差あり)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2025年12月</span>
            <span class="stat-label">AASMが入院患者の無呼吸に関する初めての診療ガイドラインを発表した時期</span>
          </div>
        </div>
        <p class="viz-note">出典:American Academy of Sleep Medicine「New guideline establishes clinical recommendations for sleep apnea in hospitalized adults」(Journal of Clinical Sleep Medicine, 2025年12月号掲載のガイドラインに基づく)</p>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine「New guideline establishes clinical recommendations for sleep apnea in hospitalized adults」", url: "https://aasm.org/new-guideline-establishes-clinical-recommendations-for-sleep-apnea-in-hospitalized-adults/" },
      { label: "PubMed「Evaluation and management of obstructive sleep apnea in adults hospitalized for medical care: an American Academy of Sleep Medicine clinical practice guideline」", url: "https://pubmed.ncbi.nlm.nih.gov/40838698/" }
    ]
  },
  {
    title: "不眠症の薬をもう飲んでいる人、実は後からCBT-Iを足すと楽になるかもしれません",
    date: "2026-12-09",
    conclusion: "不眠症の薬だけの人はCBT-Iを追加すると効果が高まる一方、CBT-Iだけの人が薬を追加してもあまり意味がないと、AASMの新しい診療指針が示しています。",
    body: "不眠症の治療というと、「お薬とカウンセリング、両方やれば鬼に金棒」と思いがちですよね。でも2026年に発表されたAASM(米国睡眠医学会)の新しい診療指針は、ちょっと意外な結論を示しています。すでに不眠症の薬だけで治療している人は、CBT-I(不眠症のための認知行動療法)を追加すると、薬だけより効果が高まる可能性があるとされました。一方で、すでにCBT-Iに取り組んでいる人が薬を追加しても、効果はほとんど変わらず、むしろ副作用などの不利益が利益を上回ると判断されたんです。つまり「足し算」は順番しだいということなんですね。根拠の確実性はまだ「低い」段階ですが、薬だけでなんとなく不眠と付き合ってきた人にとっては、CBT-Iを試してみる理由になりそうです。CBT-Iは睡眠外来や心理士のいる医療機関で受けられることが増えてきているので、薬だけで足踏みしている人は一度相談してみる価値があるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:AASM新指針(2026年)が示す不眠症の「治療の足し算」</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">追加を提案</span>
            <span class="stat-label">すでに薬だけで治療中の人が、CBT-Iを追加する場合(条件付き推奨・エビデンスの確実性は低)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">追加しないよう提案</span>
            <span class="stat-label">すでにCBT-Iだけで治療中の人が、薬を追加する場合(効果はごくわずかで、不利益が利益を上回ると判断・エビデンスの確実性は低)</span>
          </div>
        </div>
        <p class="viz-note">出典:American Academy of Sleep Medicine「Combination treatment for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline」(Journal of Clinical Sleep Medicine, 2026年)</p>
      </div>
    `,
    sources: [
      { label: "PMC「Combination treatment for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline」", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13076838/" },
      { label: "EurekAlert(AASM発)「New guideline provides recommendations on combining treatments for chronic insomnia」", url: "https://www.eurekalert.org/news-releases/1125197" }
    ]
  },
  {
    title: "なかなか治らない歯周病、実は無呼吸が隠れているかもしれません",
    date: "2026-12-10",
    conclusion: "睡眠時無呼吸のある人は歯周炎を抱えているリスクが約2倍高く、特に軽度〜中等度のOSAで関連が強いことが複数のメタ解析で示されています。",
    body: "歯科で「歯周病ですね」と言われたとき、まさか睡眠の話だとは思いませんよね。でも近年のメタ解析では、睡眠時無呼吸症候群(OSA)のある人は、ない人に比べて歯周炎を抱えているリスクがおよそ2倍高いという結果が繰り返し報告されているんです。しかもおもしろいことに、この関連は軽度〜中等度のOSAでとくに強く、重度になるとむしろ統計的な差がはっきりしなくなるという報告もあります。理由はまだ完全には分かっていませんが、口呼吸による乾燥や、無呼吸にともなう炎症反応が歯ぐきに影響しているのではないかと考えられています。もちろん歯周病の原因は歯垢や歯石が中心で、OSAだけで説明できるものではありません。ただ、歯科検診でなかなか歯周病が改善しないときや、歯科医からいびきを指摘されたときは、睡眠そのものにも目を向けてみる価値がありそうです。CPAP治療で無呼吸を整えることが、口の中の健康を守る一助になるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:OSAの重症度別 歯周炎を抱えるオッズ比</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">OSAなし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:39.8%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">重度OSA<br><span class="bar-sub">有意差なし</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:62.9%"></span></span>
            <span class="bar-value">1.58倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">OSA全体<br><span class="bar-sub">重症度問わず</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:86.5%"></span></span>
            <span class="bar-value">2.17倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">軽度〜中等度OSA<br><span class="bar-sub">最も関連が強い</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">2.51倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Khodadadi SS, et al. J Clin Exp Dent. 2022;14(4):e359-e365(歯周炎を抱えるオッズ比のメタ解析)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:別のメタ解析(2024年)でも同様の関連</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">2.46倍</span>
            <span class="stat-label">OSAのある人が歯周炎を抱えるオッズ比(10件の研究・計88,040人を統合)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">88,040人</span>
            <span class="stat-label">このメタ解析に統合された参加者の総数</span>
          </div>
        </div>
        <p class="viz-note">出典:Portelli M, et al. Dentistry Journal. 2024;12(8):236</p>
      </div>
    `,
    sources: [
      { label: "Khodadadi SS, Khodadadi SS, Zamani M. 「Is periodontitis associated with obstructive sleep apnea? A systematic review and meta-analysis」J Clin Exp Dent. 2022;14(4):e359-e365", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9000382/" },
      { label: "Portelli M, et al. 「Correlations between Obstructive Sleep Apnea Syndrome and Periodontitis: A Systematic Review and Meta-Analysis」Dentistry Journal. 2024;12(8):236", url: "https://www.mdpi.com/2304-6767/12/8/236" }
    ]
  },
  {
    title: "ナルコレプシー、実はワクチン接種がきっかけで一時的に増えた国があったって知っていますか",
    date: "2026-12-11",
    conclusion: "2009年のパンデミックワクチン接種後、フィンランドやスウェーデンで子ども・若者のナルコレプシー発症が一時的に増えたことが確認されています。",
    body: "2009〜2010年に流行した新型インフルエンザ(H1N1)の対策として、欧州の一部の国では「パンデムリックス」というワクチンが使われました。この接種後、フィンランドでは16歳以下の子どものナルコレプシー新規診断数が、それまでの平均の17倍にまで跳ね上がったんです。スウェーデンの大規模な追跡調査でも、20歳以下で発症リスクが約3倍に高まっていたことが確認されています。ナルコレプシーは脳内のオレキシンを作る神経が壊れて起こる病気で、免疫の働きが関係していると考えられ、このワクチンが遺伝的になりやすい子どもの免疫反応を強く引き起こしたのではないかとされています。ただし現在の季節性インフルエンザワクチンには同じ成分(アジュバント)は使われておらず、同じリスクがそのまま当てはまるわけではありません。日中の強い眠気に加え、笑うと体の力が抜けるような症状があれば、睡眠専門の医療機関に相談してみるのがよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:フィンランドの小児ナルコレプシー新規診断数(2010年)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">17倍</span>
            <span class="stat-label">2010年、16歳以下の新規診断数がそれまでの平均の17倍に急増(10万人あたり5.3人)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">1/16,000人</span>
            <span class="stat-label">接種を受けた4〜19歳のうち、ワクチンが原因と推定される発症リスク</span>
          </div>
        </div>
        <p class="viz-note">出典:Nohynek H, et al. PLoS ONE. 2012;7(3):e33536(フィンランドの後方視的コホート研究)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:スウェーデンの大規模レジストリ研究における発症リスク(20歳以下)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">ワクチン未接種<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:34.2%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">ワクチン接種後<br><span class="bar-sub">ハザード比</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.92倍</span>
          </div>
        </div>
        <p class="viz-note">出典:欧州疾病予防管理センター(ECDC)が確認したスウェーデンの全国レジストリ研究(ハザード比2.92、95%信頼区間1.78-4.79)</p>
      </div>
    `,
    sources: [
      { label: "Nohynek H, et al. 「AS03 Adjuvanted AH1N1 Vaccine Associated with an Abrupt Increase in the Incidence of Childhood Narcolepsy in Finland」PLoS ONE. 2012;7(3):e33536", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3314666" },
      { label: "ECDC「New Swedish registry study confirms increased risk narcolepsy children and adolescents」", url: "https://www.ecdc.europa.eu/en/news-events/new-swedish-registry-study-confirms-increased-risk-narcolepsy-children-and-adolescents" }
    ]
  },
  {
    title: "原因不明の耳鳴り、実は睡眠時無呼吸症候群が関係しているかもしれません",
    date: "2026-12-12",
    conclusion: "睡眠時無呼吸症候群の人は耳鳴りを抱えるリスクが高く、特に重症例でその関連が強いことが複数の研究で示されています。",
    body: "「キーン」とか「ジー」といった耳鳴りに悩んでいる人、実はその背景に睡眠時無呼吸症候群が隠れていることがあるんです。2024年に発表されたメタ解析では、8件の研究をまとめた結果、無呼吸がある人は耳鳴りを抱えるリスクが約1.65倍高いことが分かり、特に重症の無呼吸ではこの関連がより強く出ていました。ただ、2025年に韓国で行われた大規模な住民調査では、耳鳴りと直接結びついているのは無呼吸そのものではなく、無呼吸に伴って進む聴力低下の方だという結果も出ていて、仕組みはまだはっきりしていません。眠っている間に呼吸が止まるたびに血液中の酸素が繰り返し下がり、内耳の繊細な細胞がダメージを受けやすくなるのではないかと考えられています。耳鳴りがなかなか治らず、いびきや日中の強い眠気も気になるなら、耳鼻科だけでなく睡眠外来を訪ねてCPAP治療の相談もしてみる価値があるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:耳鳴りを抱えるリスク(2024年メタ解析、8件の観察研究の統合)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">無呼吸なし<br><span class="bar-sub">基準</span></span>
            <span class="bar-track"><span class="bar-fill" style="width:40%"></span></span>
            <span class="bar-value">1.00倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無呼吸あり<br><span class="bar-sub">オッズ比</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:66%"></span></span>
            <span class="bar-value">1.65倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Gao J, et al. Ear Nose Throat J. 2024(95%信頼区間1.14-2.39、重症例ではより強い関連)</p>
      </div>
      <div class="viz">
        <p class="viz-title">表:2つの研究が示した「耳鳴りの引き金」の違い</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>研究</th><th>対象</th><th>示された関連</th></tr>
            </thead>
            <tbody>
              <tr><td>Gao, et al. 2024</td><td>8件の研究のメタ解析</td><td>無呼吸そのものと耳鳴りに関連あり</td></tr>
              <tr><td>韓国全国コホート 2025</td><td>韓国の住民代表サンプル</td><td>耳鳴りと直接関連するのは聴力低下の方</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:J Clin Med. 2025;14(21):7492(プロペンシティスコアマッチングを用いた韓国の全国コホート研究)</p>
      </div>
    `,
    sources: [
      { label: "Gao J, Tan P, Liu Y, Chen S, Liu J. 「Association Between Sleep Apnea and Tinnitus: A Meta-Analysis」Ear Nose Throat J. 2024", url: "https://pubmed.ncbi.nlm.nih.gov/38321723/" },
      { label: "「Exploring a Possible Link Between Tinnitus and the Risk of Obstructive Sleep Apnea—A National Population-Based Cohort Study Using Propensity Score Matching Analysis」J Clin Med. 2025;14(21):7492", url: "https://www.mdpi.com/2077-0383/14/21/7492" }
    ]
  },
  {
    title: "CPAPがなかなか続かない人に、実は「遠隔モニタリング」が効くかもしれません",
    date: "2026-12-13",
    conclusion: "CPAPの遠隔モニタリングは、すでに順調に使えている人には効果が薄く、使い始めに苦戦している人ほど続けやすくなる効果が大きいかもしれません。",
    body: "CPAPを使い始めても、なかなか続けられない…という経験、ありませんか?実は「遠隔モニタリング」が効くかどうかは、人によって差があるようなんです。2024年のオランダの研究では、すでに順調に使えていた重症無呼吸の患者さんにモニタリングを追加しても、1年後の使用時間は1晩6時間43分と6時間49分でほとんど差がありませんでした。一方、同じ年のイタリアの研究では、使い始めに苦戦していた37人に、3か月の通常ケアのあと6か月間遠隔フォローアップを行うと、平均使用時間が1晩3.2時間から5.2時間へと大きく伸び、その効果は12か月後も続いていたんです。つまり遠隔モニタリングは、順調な人にはあまり意味がなく、続けられず悩んでいる人こそ助けになるのかもしれません。もしCPAPが続かず悩んでいるなら、遠隔サポートの仕組みがあるか、一度主治医や医療機関に相談してみる価値があるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:使い始めに苦戦していた患者での、遠隔フォローアップ前後のCPAP使用時間(イタリアの研究)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">フォローアップ前<br><span class="bar-sub">通常ケア3か月</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:61.5%"></span></span>
            <span class="bar-value">3.2時間/晩</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">フォローアップ後<br><span class="bar-sub">遠隔支援6か月</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">5.2時間/晩</span>
          </div>
        </div>
        <p class="viz-note">出典:Schisano G, et al. J Telemed Telecare. 2024(患者37人、p<0.0001、効果は12か月後も持続)</p>
      </div>
      <div class="viz">
        <p class="viz-title">表:対象患者の違いによる、遠隔モニタリングの効果の違い</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>研究</th><th>対象患者</th><th>1年後の使用時間</th></tr>
            </thead>
            <tbody>
              <tr><td>オランダ(2024年)</td><td>すでに順調に使えていた重症無呼吸の患者</td><td>6時間43分 vs 6時間49分(差なし)</td></tr>
              <tr><td>イタリア(2024年)</td><td>使い始めに苦戦していた患者</td><td>3.2時間→5.2時間(大幅改善)</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:van der Kleij S, et al. Sleep Breath. 2024(ランダム化比較試験、重症OSA患者、p=0.59)</p>
      </div>
    `,
    sources: [
      { label: "Schisano G, et al. 「Distance follow-up by a remote medical care centre improves adherence to CPAP in patients with obstructive sleep apnoea over the short and long term」J Telemed Telecare. 2024", url: "https://pubmed.ncbi.nlm.nih.gov/38532732/" },
      { label: "van der Kleij S, de Backer I, Hanraets B, Verbraecken J, Asin J. 「Effectiveness of remote monitoring in improving CPAP compliance and the impact of preexisting organisation of standard care: a randomised controlled trial」Sleep Breath. 2024", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11303419/" }
    ]
  },
  {
    title: "てんかんの発作、実は睡眠時無呼吸を治療すると減らせるかもしれません",
    date: "2026-12-14",
    conclusion: "てんかんのある人が睡眠時無呼吸をCPAPで治療し続けると、1年後に発作が半分以下に減る割合が大きく高まることが分かっています。",
    body: "てんかんの薬を真面目に飲んでいるのに発作が減らない…そんな人の中に、実は睡眠時無呼吸症候群(OSA)が隠れているケースが少なくないんです。てんかん患者の30〜40%は薬だけでは発作をコントロールしきれないと言われていますが、見過ごされがちなのがOSAとの関係。クリーブランドクリニックが197人のてんかん患者を調べたところ、約6割にOSAが併発していました。さらに、そのうちCPAPをきちんと使い続けた人では、1年後に発作が半分以下に減った人が63%にのぼった一方、使わなかった人では14%にとどまったんです。呼吸が止まるたびに脳が酸素不足や浅い覚醒を繰り返すことが、発作の起こりやすさに関係しているのではと考えられています。「発作とは別の話」と思われがちな睡眠の問題ですが、薬の調整だけで行き詰まっているなら、一度いびきや呼吸の止まりを医師に伝えてみる価値はありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:対象となった、てんかん患者197人の内訳</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">197人</span>
            <span class="stat-label">調査対象となったてんかん患者の総数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">122人(62%)</span>
            <span class="stat-label">睡眠時無呼吸(OSA)を併発していた患者数</span>
          </div>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:1年後に発作が50%以上減少した患者の割合</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">CPAP使用群</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">63%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">CPAP非使用群</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:22.2%"></span></span>
            <span class="bar-value">14%</span>
          </div>
        </div>
        <p class="viz-note">出典:Somboon T, et al. American Epilepsy Society 第71回年次集会発表(2017年)、クリーブランドクリニック神経内科チーム</p>
      </div>
    `,
    sources: [
      { label: "Cleveland Clinic「Treating Sleep Apnea Improves Long-Term Seizure Control in People With Epilepsy」", url: "https://consultqd.clevelandclinic.org/treating-sleep-apnea-improves-long-term-seizure-control-in-people-with-epilepsy/" },
      { label: "American Epilepsy Society「Obstructive Sleep Apnea Overlooked in People with Epilepsy」Press Release (2017)", url: "https://aesnet.org/about/aes-press-room/press-releases/obstructive-sleep-apnea-overlooked-in-people-with-epilepsy" }
    ]
  },
  {
    title: "夜中にふらついて転んだその一回、実は睡眠薬が関係しているかもしれません",
    date: "2026-12-15",
    conclusion: "高齢者が不眠症治療でベンゾジアゼピン系やZ系の睡眠薬を使うと、股関節骨折のリスクがそれぞれ約1.5倍・1.9倍に高まるとされています。",
    body: "夜中にトイレで起きたときにふらついて転んでしまった――高齢の方からよく聞く話ですが、実はその背景に睡眠薬が関わっていることがあるんです。2017年のメタ分析では、ベンゾジアゼピン系の睡眠薬を使う高齢者は股関節骨折のリスクが約1.5倍、Z系と呼ばれる新しいタイプでも約1.9倍に高まると報告されました。筋肉の緊張をゆるめる作用や、夜中に残る眠気・ふらつきが転倒につながるためと考えられています。しかも使い始めたばかりの時期はこの影響が特に出やすく、どちらもリスクが2.4倍前後まで跳ね上がっていたそうです。米国老年医学会のビアーズ基準でも、65歳以上にはこうした睡眠薬をできるだけ避けるよう注意が促されています。「眠れないなら薬で」と安易に考えず、以前紹介したCBT-Iのような方法も選択肢に入れつつ、睡眠外来で自分に合った対策を相談してみると、思わぬケガを防ぐことにつながるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:睡眠薬の種類別・股関節骨折リスク(メタ分析、相対リスク)</p>
        <div class="viz-bars">
          <p class="bar-group-label">ベンゾジアゼピン系</p>
          <div class="bar-row">
            <span class="bar-label">通常の使用<br><span class="bar-sub">全使用期間</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:63.3%"></span></span>
            <span class="bar-value">1.52倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">使い始め<br><span class="bar-sub">短期使用時</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">2.40倍</span>
          </div>
          <p class="bar-group-label">Z系(非ベンゾジアゼピン系)</p>
          <div class="bar-row">
            <span class="bar-label">通常の使用<br><span class="bar-sub">全使用期間</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:79.2%"></span></span>
            <span class="bar-value">1.90倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">使い始め<br><span class="bar-sub">短期使用時</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:99.6%"></span></span>
            <span class="bar-value">2.39倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Donnelly K, et al. PLoS ONE. 2017;12(4):e0174730(睡眠薬非使用者を基準とした統合相対リスク)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:高齢者の睡眠薬リスクをめぐる基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">65歳以上</span>
            <span class="stat-label">米国老年医学会のビアーズ基準が、ベンゾジアゼピン系・Z系睡眠薬への注意を促す対象年齢</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">4週間未満</span>
            <span class="stat-label">Sleep Foundationが勧める、睡眠薬を使う場合の目安の使用期間</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Donnelly K, Bracchi R, Hewitt J, Routledge PA, Carter B. 「Benzodiazepines, Z-drugs and the risk of hip fracture: A systematic review and meta-analysis」PLoS ONE. 2017;12(4):e0174730", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5407557/" },
      { label: "Sleep Foundation「How to Use Sleep Medications Safely」", url: "https://www.sleepfoundation.org/sleep-aids/how-to-use-sleep-medications-safely" }
    ]
  },
  {
    title: "ナルコレプシーの人、実は体重も増えやすいって知っていますか",
    date: "2026-12-16",
    conclusion: "ナルコレプシーのある人は肥満や糖尿病のリスクが高く、海外の調査では患者の4人に1人近くが摂食障害の基準を満たしていたと報告されています。",
    body: "居眠り発作で知られるナルコレプシーですが、実は体重の増えやすさとも関係が深いことが分かっています。Sleep Foundationによると、ナルコレプシーのある人は肥満や糖尿病といった代謝性の病気になるリスクが一般より高く、覚醒を保つ脳内物質「オレキシン」を作る神経が失われることが、体重や活動量に影響している可能性があるとされています。食べる量が特別多いわけではないのに体重が増えやすいのが不思議なところですが、さらに踏み込んだ報告もあります。米国睡眠医学会が紹介した研究では、情動脱力発作(カタプレキシー)を伴うナルコレプシー患者を調べたところ、23.3%が摂食障害の診断基準を満たしていた一方、比較対象の健康な人では0%だったそうです。過食やむちゃ食いの衝動も、見過ごせない特徴のひとつかもしれません。日中の眠気だけでなく体重の変化も気になる人は、睡眠専門の医療機関で一度相談してみると良さそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:カタプレキシーを伴うナルコレプシー患者における摂食障害の診断基準を満たした割合</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">ナルコレプシー+<br><span class="bar-sub">カタプレキシー患者</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">23.3%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">健康な<br><span class="bar-sub">対照群</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:0%"></span></span>
            <span class="bar-value">0%</span>
          </div>
        </div>
        <p class="viz-note">出典:Journal Sleep誌掲載の研究(AASM紹介記事より)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:ナルコレプシーと代謝リスクの基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">肥満・糖尿病</span>
            <span class="stat-label">ナルコレプシーのある人がより高いリスクを抱えるとされる代謝性の病気(Sleep Foundation)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">オレキシン神経</span>
            <span class="stat-label">覚醒維持に関わり、失われることで体重や活動量にも影響しうるとされる脳内の神経</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Narcolepsy Symptoms」", url: "https://www.sleepfoundation.org/narcolepsy/symptoms" },
      { label: "American Academy of Sleep Medicine「New study in the journal Sleep finds a high prevalence of eating disorders in narcoleptics」", url: "https://aasm.org/new-study-in-the-journal-sleep-finds-a-high-prevalence-of-eating-disorders-in-narcoleptics/" }
    ]
  },
  {
    title: "CPAPをちゃんと使っているのに眠い、それって「残存眠気」かもしれません",
    date: "2026-12-17",
    conclusion: "CPAPをきちんと使い続けても日中の眠気が残る人には、眠気を抑える薬を併用する治療法があり、臨床試験でその効果が確認されています。",
    body: "CPAPをきちんと毎晩使っているのに、日中の眠気がどうしても取れない…そんな経験はありませんか?実はこれ、珍しいことではなく、CPAP治療を続けている人の9〜22%に「残存眠気」と呼ばれる症状が残ると報告されているんです。マスクの使い方や装着時間に問題がなくても、脳の覚醒を保つ仕組み自体が影響を受けている場合があるからだと考えられています。こうしたケースに向けて開発されたのが、覚醒を助ける飲み薬です。代表的な薬の臨床試験では、12週間の服用で日中の眠気を測る指標が、偽薬を飲んだグループに比べてはっきり改善したことが確認されました。ただし、この薬はCPAPの代わりになるものではなく、あくまで併用が前提なんです。「薬さえ飲めばマスクはもういらない」と考えるのは早計で、無呼吸そのものの治療は続ける必要があります。眠気が残っている人は、自己判断で諦めずに、睡眠専門の医療機関に一度相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAP治療における「残存眠気」の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">9〜22%</span>
            <span class="stat-label">CPAP治療を続けている人のうち、日中の眠気が残る「残存眠気」がみられる割合の報告</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">476人</span>
            <span class="stat-label">眠気を抑える薬の効果を調べた12週間の臨床試験(TONES 3)に参加した患者数</span>
          </div>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:維持覚醒検査(MWT)で平均睡眠潜時20分以上を達成した割合(投与12週時点)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">偽薬<br><span class="bar-sub">プラセボ群</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:35.6%"></span></span>
            <span class="bar-value">23.4%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">37.5mg</span>
            <span class="bar-track"><span class="bar-fill" style="width:51.8%"></span></span>
            <span class="bar-value">34.0%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">75mg</span>
            <span class="bar-track"><span class="bar-fill" style="width:81.6%"></span></span>
            <span class="bar-value">53.6%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">150mg</span>
            <span class="bar-track"><span class="bar-fill" style="width:95.1%"></span></span>
            <span class="bar-value">62.5%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">300mg</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">65.7%</span>
          </div>
        </div>
        <p class="viz-note">出典:Schweitzer PK, et al. Am J Respir Crit Care Med. 2019;199(11):1421-1431(TONES 3試験、1日1回投与)</p>
      </div>
    `,
    sources: [
      { label: "Schweitzer PK et al. “Solriamfetol for Excessive Sleepiness in Obstructive Sleep Apnea (TONES 3). A Randomized Controlled Trial.” Am J Respir Crit Care Med. 2019;199(11):1421-1431.", url: "https://pubmed.ncbi.nlm.nih.gov/30521757/" },
      { label: "Mayo Clinic「Solriamfetol (Oral Route) - Proper Use」", url: "https://www.mayoclinic.org/drugs-supplements/solriamfetol-oral-route/proper-use/drg-20458456" }
    ]
  },
  {
    title: "CPAPでしっかり治療しているのに、実は体重が増えることがあるって知っていますか",
    date: "2026-12-18",
    conclusion: "CPAP治療を6か月間続けた臨床試験では、使用時間が長い人ほど体重がわずかに増える傾向が確認されています。",
    body: "CPAPは無呼吸を治す機械のはずなのに、実は体重が増えてしまう人がいる…そんな報告があるんです。アメリカの大規模試験「APPLES」では、本物のCPAPを6か月使った人は平均0.35kg増えたのに対し、効果のない偽の装置を使った人は逆に0.70kg減っていました。しかも真面目に使うほど増える傾向があり、1晩あたりの使用時間が1時間長いごとに、平均0.42kgの増加と関連していたそうです。原因ははっきりしていませんが、いびきをかくために使っていたエネルギーが減る、安静時の代謝が落ちる、体に水分がたまりやすくなるなど、いくつかの説が挙げられています。とはいえ、これはCPAPをやめていい理由にはなりません。無呼吸を放置するリスクの方がずっと大きいからです。体重の変化が気になる人は、自己判断でマスクを外さず、主治医に相談しながら食事や運動のバランスを一緒に見直していくのがおすすめです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAP群とシャムCPAP群の体重変化(APPLES試験、6か月間)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">CPAP群<br><span class="bar-sub">本物の装置を使用</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:50%"></span></span>
            <span class="bar-value">+0.35kg</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">シャムCPAP群<br><span class="bar-sub">効果のない偽の装置</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">-0.70kg</span>
          </div>
        </div>
        <p class="viz-note">出典:Quan SF, et al. J Clin Sleep Med. 2013;9(10):989-993(平均体重変化、p=0.001)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:APPLES試験の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">812人</span>
            <span class="stat-label">体重データが解析された、6か月間の二重盲検シャム対照試験の参加者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">+0.42kg</span>
            <span class="stat-label">CPAPの使用時間が1晩あたり1時間長いごとに増えた、平均体重増加量</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Quan SF, et al. “Impact of Treatment with Continuous Positive Airway Pressure (CPAP) on Weight in Obstructive Sleep Apnea.” J Clin Sleep Med. 2013;9(10):989-993.", url: "https://pubmed.ncbi.nlm.nih.gov/24127141/" },
      { label: "Sleep Foundation「Before and After CPAP Machine: How Your Body Changes」", url: "https://www.sleepfoundation.org/cpap/before-and-after-cpap-machine-body-changes" }
    ]
  },
  {
    title: "全身が痛む「線維筋痛症」、実は無呼吸が隠れていることが多いって知っていますか",
    date: "2026-12-19",
    conclusion: "全身に原因不明の痛みが広がる線維筋痛症の人は、睡眠時無呼吸症候群を合併している割合が平均21%にのぼり、特に女性でその傾向が強いことが分かっています。",
    body: "「あちこちが痛くてしんどいのに、検査では異常なし」と言われがちな線維筋痛症。実はこの痛みの背景に、睡眠時無呼吸症候群が隠れていることが少なくないんです。2024年に発表された、14件の研究をまとめた解析によると、睡眠時無呼吸のある人のうち平均21%が線維筋痛症も抱えていました。しかも男女差がはっきりしていて、男性では3%程度だったのに対し、女性では23%とかなりの開きがあったそうです。無呼吸のせいで眠りが浅く途切れがちになると、痛みをより強く感じやすい体の状態につながっているのではないかと考えられています。実際、無呼吸のある線維筋痛症の人では、血中酸素が最も下がる場面で、より深く下がっている傾向も報告されているんです。痛みと無呼吸は互いに悪化させ合う関係にあるとも言われていて、いびきや日中の強い疲労感を感じているなら、痛みの治療と並行して、一度CPAPなどの無呼吸治療を検討してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:睡眠時無呼吸症候群の患者における線維筋痛症の合併率(男女別)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">男性</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:13%"></span></span>
            <span class="bar-value">3%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">女性</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">23%</span>
          </div>
        </div>
        <p class="viz-note">出典:He J, et al. Front Physiol. 2024;15:1394865(14件の研究を統合したメタ解析)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:メタ解析の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">21%</span>
            <span class="stat-label">睡眠時無呼吸症候群の患者のうち、線維筋痛症を合併していた割合(全体平均)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">14件</span>
            <span class="stat-label">この合併率を算出するために統合された研究の数</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "He J, Chen M, Huang N, Wang B. “Fibromyalgia in obstructive sleep apnea-hypopnea syndrome: a systematic review and meta-analysis.” Front Physiol. 2024;15:1394865.", url: "https://pubmed.ncbi.nlm.nih.gov/38831795/" },
      { label: "Sleep Foundation「Fibromyalgia and Sleep」", url: "https://www.sleepfoundation.org/physical-health/fibromyalgia-and-sleep" }
    ]
  },
  {
    title: "CPAPのデータ、気にしすぎていませんか?それ「オルソソムニア」かもしれません",
    date: "2026-12-20",
    conclusion: "睡眠の数値を完璧にしようとこだわりすぎることが、かえって不眠を悪化させる「オルソソムニア」という状態があります。",
    body: "CPAPを使っていると、アプリに表示される「使用時間」や「AHI」の数字が気になって、ついチェックしすぎてしまうことはありませんか?実はこうした睡眠トラッカーのデータに過度にこだわってしまう状態は「オルソソムニア」と呼ばれていて、まだ正式な病名ではないものの、専門家の間で注目され始めているんです。米国睡眠医学会の2025年の調査では、スマートウォッチなどで睡眠を記録している人の実に51%が、良いスコアを出せるかどうかに不安やストレスを感じたことがあると答えました。皮肉なことに、数値を良くしようと意識しすぎるあまり、かえって寝つきが悪くなったり、ベッドにいる時間を無理に延ばしてしまったりすることもあるそうです。CPAPのデータは治療がうまくいっているかの大切な手がかりですが、一喜一憂しすぎず、気になる変化があれば自己判断せずに主治医に相談してみるのがよさそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:睡眠トラッカーの利用率の変化(AASM 2025年調査)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">2023年</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:72.9%"></span></span>
            <span class="bar-value">35%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">2025年</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">48%</span>
          </div>
        </div>
        <p class="viz-note">出典:AASM「2025 Sleep Prioritization Survey」(米国成人2,007人を対象、6月実施)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:トラッカー利用と睡眠への不安</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">51%</span>
            <span class="stat-label">トラッカー利用者のうち、良いスコアを出せるか不安・ストレスを感じたことがある人の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">76%</span>
            <span class="stat-label">睡眠の問題への不安が原因で、睡眠不足になったことがあると答えた成人の割合</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Sleep Foundation「Orthosomnia」", url: "https://www.sleepfoundation.org/orthosomnia" },
      { label: "American Academy of Sleep Medicine「Sleep tracking and 'sleepmaxxing' change bedtime behaviors — and keep some Americans awake at night」", url: "https://aasm.org/sleep-tracking-and-sleepmaxxing-change-bedtime-behaviors-and-keep-some-americans-awake-at-night/" }
    ]
  },
  {
    title: "ナルコレプシーがある人、実は交通事故で入院するリスクが6倍以上あるって知っていますか",
    date: "2026-12-22",
    conclusion: "ナルコレプシーがある人は交通事故で入院するリスクが約6.7倍高く、きちんと薬で治療するとそのリスクを下げられる可能性があります。",
    body: "日中に急に強い眠気に襲われるナルコレプシー、実は「車の運転」にも大きく関わっているんです。台湾で行われた大規模な追跡調査では、ナルコレプシーのある人は交通事故でケガをして入院するリスクが、ない人に比べて約6.7倍も高いという結果が出ました。「ちょっと眠いだけ」と軽く考えがちですが、信号待ちや高速道路の運転中に突然眠り込んでしまうこともあり、本人も気づかないうちに大きな危険にさらされていることがあるんです。しかも診断までに何年もかかることが珍しくなく、ただの居眠りと見過ごされがちな病気でもあります。ただ、この調査では興味深いことに、モダフィニルやメチルフェニデートといった覚醒を促す薬をきちんと使っていた人は、事故で入院するリスクが下がっていたことも分かっています。日中の眠気を「気合いで乗り切ろう」とせず、専門の医療機関で相談し、自分に合った治療を続けることが、自分だけでなく周りの人を守ることにもつながりそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:交通事故による入院リスクの比較(台湾の追跡調査)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">ナルコレプシーのない人<br><span class="bar-sub">対照群</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:15%"></span></span>
            <span class="bar-value">1.0倍</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">ナルコレプシーのある人</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">6.7倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Tzeng NS, et al. J Clin Sleep Med. 2019;15(6):881-889(交通事故による入院の調整ハザード比、95%信頼区間4.421〜10.231)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:調査の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">6.7倍</span>
            <span class="stat-label">ナルコレプシーのある人が交通事故で入院するリスク(対照群との比較、調整ハザード比)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">14年</span>
            <span class="stat-label">台湾の医療データベースを用いて追跡した期間(2000〜2013年のコホートを対象)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Tzeng NS, et al. “The risk of hospitalization for motor vehicle accident injury in narcolepsy and the benefits of stimulant use: a nationwide cohort study in Taiwan.” J Clin Sleep Med. 2019;15(6):881-889.", url: "https://pubmed.ncbi.nlm.nih.gov/31138389/" },
      { label: "Sleep Foundation「Driving, Narcolepsy, and Other Safety Risks」", url: "https://www.sleepfoundation.org/narcolepsy/what-narcolepsy/driving-narcolepsy-and-other-safety-risks" }
    ]
  },
  {
    title: "GLP-1のさらに先を行く新薬「レタトルチド」、無呼吸の重さを半分近くまで減らすかもしれません",
    date: "2026-12-23",
    conclusion: "肥満を伴う中等度から重度の無呼吸に、GIP・GLP-1・グルカゴンの3つの受容体に同時に効く新薬レタトルチドを使うと、無呼吸の重症度が大きく下がることが臨床試験で示されました。",
    body: "肥満と無呼吸の関係に効く薬といえば、これまでチルゼパチドなどのGLP-1関連薬をご紹介してきましたが、実はその「次」の薬もすでに研究が進んでいるんです。2026年にNEJMで発表された「TRIUMPH-OSA」という臨床試験では、GIP・GLP-1・グルカゴンという3つのホルモンの受容体に同時に作用する「レタトルチド」という薬を、肥満を伴う中等度〜重度の無呼吸がある人に80週間投与しました。その結果、糖尿病のない人の試験では1時間あたりの無呼吸・低呼吸の回数がプラセボ群より34回以上も多く減り、体重も平均で2割前後落ちたそうです。無呼吸がほぼ治ったとみなせる水準まで改善した人の割合も、プラセボ群の約13%に対し半数前後にのぼりました。まだ承認前の段階ではありますが、体重管理の選択肢がさらに広がりつつあるのは心強いニュースです。気になる人は自己判断せず、CPAPを含めた治療について専門医に相談してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:レタトルチド9mg群のAHI改善(TRIUMPH-1/2-OSA試験、80週後)</p>
        <div class="viz-bars">
          <p class="bar-group-label">TRIUMPH-1-OSA(2型糖尿病なし、n=243)</p>
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill" style="width:28.9%"></span></span>
            <span class="bar-value">-9.9回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">レタトルチド9mg群</span>
            <span class="bar-track"><span class="bar-fill" style="width:100%"></span></span>
            <span class="bar-value">-34.3回/時</span>
          </div>
          <p class="bar-group-label">TRIUMPH-2-OSA(2型糖尿病あり、n=448)</p>
          <div class="bar-row">
            <span class="bar-label">プラセボ群</span>
            <span class="bar-track"><span class="bar-fill" style="width:30.0%"></span></span>
            <span class="bar-value">-10.3回/時</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">レタトルチド9mg群</span>
            <span class="bar-track"><span class="bar-fill" style="width:72.0%"></span></span>
            <span class="bar-value">-24.7回/時</span>
          </div>
        </div>
        <p class="viz-note">出典:Grunstein RR, et al. N Engl J Med. 2026(doi:10.1056/NEJMoa2611477)。80週投与後の無呼吸低呼吸指数(AHI)のベースラインからの減少量(プラセボ群との差)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:80週後の寛解率と体重変化(レタトルチド高用量群)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">約4割〜5割</span>
            <span class="stat-label">無呼吸がほぼ改善(寛解)した割合(9mg・12mg群、プラセボ群は約13%)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">最大-22%</span>
            <span class="stat-label">80週間投与後の体重減少率(高用量群平均、プラセボ群は約5%)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Grunstein RR, et al. “Retatrutide Once Weekly for Treatment of Obstructive Sleep Apnea.” N Engl J Med. 2026. doi:10.1056/NEJMoa2611477.", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2611477" },
      { label: "Eli Lilly and Company「What is the impact of retatrutide in patients with obesity or overweight and obstructive sleep apnea?」", url: "https://medical.lilly.com/us/products/answers/what-is-the-impact-of-retatrutide-in-patients-with-obesity-or-overweight-and-obstructive-sleep-apnea-447579" }
    ]
  },
  {
    title: "むずむず脚症候群、実は死亡リスクそのものまで上げているかもしれません",
    date: "2026-12-24",
    conclusion: "むずむず脚症候群がある人は、男性で全死亡リスクが約1.3倍、女性では心血管疾患による死亡リスクが約1.4倍高いと、大規模な追跡調査で報告されています。",
    body: "むずむず脚症候群(RLS)というと、夜に脚がむずむずして眠れない、というイメージが強いかもしれません。でも実は、命そのものにまで関わっている可能性があるんです。米国の医療従事者を8年追跡した調査では、RLSのある男性(18,425人)は、ない人に比べて全死亡リスクが約1.3倍高かったと報告されました。糖尿病や関節炎などの持病がある人を除いて解析すると、リスクはさらに上がったそうです。女性看護師を10年追跡した別の調査でも、RLSのある人は心血管疾患による死亡リスクが約1.4倍高く、診断からの年数が長いほどリスクも上がる傾向が見られました。どちらも「関連がある」ことを示す調査であって、RLSそのものが直接の死因というわけではありません。それでも、脚のむずむずを「ただの癖」と放置せず、鉄分不足のチェックや薬による治療も含め、気になる症状は一度医療機関に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:むずむず脚症候群(RLS)がある人の死亡リスク(米国の2つの大規模追跡調査)</p>
        <div class="viz-bars">
          <p class="bar-group-label">男性・Health Professionals Follow-up Study(18,425人、8年追跡、全死亡)</p>
          <div class="bar-row">
            <span class="bar-label">RLSなし</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:69.9%"></span></span>
            <span class="bar-value">1.00倍(基準)</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">RLSあり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:90.9%"></span></span>
            <span class="bar-value">1.30倍</span>
          </div>
          <p class="bar-group-label">女性・Nurses' Health Study(57,417人、10年追跡、心血管疾患による死亡)</p>
          <div class="bar-row">
            <span class="bar-label">RLSなし</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:69.9%"></span></span>
            <span class="bar-value">1.00倍(基準)</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">RLSあり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">1.43倍</span>
          </div>
        </div>
        <p class="viz-note">出典:Li Y, et al. Neurology. 2013;81(1):52-59(多変量調整後ハザード比、95%信頼区間1.11〜1.52)/ Li Y, et al. Neurology. 2018;90(2):e135-e141(心血管疾患死亡の多変量調整後ハザード比、95%信頼区間1.02〜2.00)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:持病のある人を除いた解析では、さらにリスクが上がる</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">1.92倍</span>
            <span class="stat-label">男性で、糖尿病や関節炎など主な持病がある人を除いて解析した場合の全死亡リスク</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">2.27倍</span>
            <span class="stat-label">女性で、RLSによくある持病を除いて解析した場合の心血管疾患による死亡リスク</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Li Y, et al. “Prospective study of restless legs syndrome and mortality among men.” Neurology. 2013;81(1):52-59.", url: "https://pubmed.ncbi.nlm.nih.gov/23761622/" },
      { label: "Li Y, et al. “Prospective study of restless legs syndrome and total and cardiovascular mortality among women.” Neurology. 2018;90(2):e135-e141.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5772151/" }
    ]
  },
  {
    title: "CPAPのマスク、実は『どれを着けるか』で効き目まで変わるって知っていますか",
    date: "2026-12-25",
    conclusion: "CPAP治療は、口と鼻を覆うフルフェイス型のマスクより鼻だけを覆うタイプの方が、低い圧力で効きやすく、治療後に残る無呼吸も少ないと分かっています。",
    body: "CPAPは機械の性能だけでなく、実は「マスクの種類」でも効き目が変わってくるんです。鼻だけを覆う鼻マスクや鼻ピロー型に比べ、口と鼻を両方覆うフルフェイス型は、息が口側にも逃げやすく、気道を支えるのに高めの圧力が必要になりがちです。米国睡眠医学会が紹介した358人の後ろ向き研究では、必要な圧力の中央値がフルフェイス型で12cmH2O、鼻ピロー型で11、鼻マスクで10と、マスクの種類だけで差が出ました。治療後に残る無呼吸の回数も、フルフェイス型は1時間あたり11.3回と、鼻マスクの6.4回、鼻ピロー型の6.7回よりはっきり多かったそうです。口呼吸の癖でフルフェイス型を選ぶ人もいますが、「CPAPをつけても眠気が取れない」と感じたら、圧力より先にマスクの種類を見直す価値があるかもしれません。Mayo Clinicも、合うタイプが見つかるまでいくつか試すよう勧めています。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:CPAPマスクの種類別・必要な圧力と残存AHI(358例の後ろ向き研究)</p>
        <div class="viz-bars">
          <p class="bar-group-label">治療に必要な圧力の中央値</p>
          <div class="bar-row">
            <span class="bar-label">鼻マスク</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:83.3%"></span></span>
            <span class="bar-value">10 cmH2O</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">鼻ピロー型</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:91.7%"></span></span>
            <span class="bar-value">11 cmH2O</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">フルフェイス型</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">12 cmH2O</span>
          </div>
          <p class="bar-group-label">治療後に残る無呼吸(残存AHI、1時間あたり)</p>
          <div class="bar-row">
            <span class="bar-label">鼻マスク</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:56.6%"></span></span>
            <span class="bar-value">6.4回</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">鼻ピロー型</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:59.3%"></span></span>
            <span class="bar-value">6.7回</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">フルフェイス型</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">11.3回</span>
          </div>
        </div>
        <p class="viz-note">出典:Deshpande S, et al. J Clin Sleep Med. 2016;12(9):1263-1268(doi:10.5664/jcsm.6128)。2013年7月〜2014年6月にCPAP導入を行った358例の後ろ向き解析、マスクの種類別の圧力中央値と残存AHI(p&lt;0.0001)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:高い圧力(15 cmH2O以上)が必要になりやすさ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">約4.5倍</span>
            <span class="stat-label">フルフェイス型マスクで15cmH2O以上の高圧力が必要になるオッズ(鼻マスク・鼻ピロー型との比較)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">358例</span>
            <span class="stat-label">解析の対象となったCPAP導入患者数(Monash Health、オーストラリアの後ろ向き研究)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "American Academy of Sleep Medicine. “Study Finds that Oronasal Masks Are Associated with Higher CPAP Pressure Levels than Nasal Masks.”", url: "https://aasm.org/study-finds-that-oronasal-masks-are-associated-with-higher-cpap-pressure-levels-than-nasal-masks/" },
      { label: "Mayo Clinic. “Which CPAP masks are best for you?”", url: "https://www.mayoclinic.org/diseases-conditions/sleep-apnea/in-depth/cpap-masks/art-20546828" }
    ]
  },
  {
    title: "長引くコロナ後遺症、実は無呼吸がある人ほど起こりやすいかもしれません",
    date: "2026-12-26",
    conclusion: "新型コロナ感染後に後遺症(ロングCOVID)が残るリスクは、睡眠時無呼吸のある人で最大75%も高くなると報告されています。",
    body: "新型コロナにかかったあと、咳や倦怠感、ブレインフォグといった症状がなかなか抜けない「ロングCOVID」に悩む人は少なくありません。実はこの後遺症、睡眠時無呼吸(OSA)がある人ほど起こりやすいという報告があるんです。米国立衛生研究所(NIH)主導のRECOVER研究で、約170万人分の電子カルテを解析したところ、OSAのある成人はロングCOVIDになるリスクが最大75%も高かったそうです。女性では男性より影響が大きい傾向もあり、なぜこの関連が起きるのか研究チーム自身も「まだはっきり分かっていない」と認めています。肥満や年齢など、OSAとコロナ重症化に共通するリスク要因が影響している可能性も指摘されているそうです。いびきや日中の眠気に心当たりがある人は、コロナ後の体調不良を「仕方ない」と諦める前に、無呼吸の検査やCPAP治療も選択肢に入れて、一度医療機関に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:無呼吸がある人の「ロングCOVID」リスク増加(コホート別)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">N3C<br><span class="bar-sub">成人・約170万人分の電子カルテ</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">+75%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">PCORnet(成人)<br><span class="bar-sub">別の医療記録ネットワーク</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:16%"></span></span>
            <span class="bar-value">+12%</span>
          </div>
        </div>
        <p class="viz-note">出典:Mandel HL, et al. SLEEP. 2023;46(9):zsad126(doi:10.1093/sleep/zsad126)。年齢・肥満などの交絡因子を調整後の、無呼吸のない人と比べたロングCOVIDのオッズ増加率</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:性別で見た無呼吸ありの人のロングCOVIDリスク増加(N3Cコホート)</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">+89%</span>
            <span class="stat-label">女性で無呼吸がある場合のロングCOVIDリスク増加</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">+59%</span>
            <span class="stat-label">男性で無呼吸がある場合のロングCOVIDリスク増加</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "NHLBI「Obstructive sleep apnea associated with increased risks for long COVID」", url: "https://www.nhlbi.nih.gov/news/2023/obstructive-sleep-apnea-associated-increased-risks-long-covid" },
      { label: "Mandel HL, et al. “Risk of post-acute sequelae of SARS-CoV-2 infection associated with pre-COVID obstructive sleep apnea diagnoses.” SLEEP (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10485569" }
    ]
  },
  {
    title: "その心電図、実はAIが無呼吸まで見つけてくれる時代になったかもしれません",
    date: "2026-12-27",
    conclusion: "ふだんの健康診断で撮る心電図をAIで解析するだけで睡眠時無呼吸を見つけられ、特に女性でその精度が高いことが分かりました。",
    body: "睡眠時無呼吸の検査というと、電極だらけの機械を一晩つけて泊まる「ポリソムノグラフィー」を思い浮かべる人が多いかもしれません。でも実は、健康診断で撮るふだんの心電図(ECG)だけから無呼吸を見つけられるかもしれないんです。米国メイヨークリニックのチームは、睡眠検査も受けた11,299人分の心電図をAIに学習させ、無呼吸の有無を判定するモデルを作りました。判別の精度を表すAUCは全体で0.80でしたが、性別で分けると女性で0.82、男性で0.73と女性の方が見分けやすかったそうです。女性の参加者は男性より若く無呼吸も軽めだったのに、この結果だったというから驚きです。研究者は、無呼吸が心臓に与える影響が女性でより心電図に表れやすいのではと見ています。症状が分かりにくく見逃されがちな女性も、心電図から気づけるなら検査のハードルが下がりそうです。気になるいびきや眠気が続くなら、医療機関に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:AI心電図モデルによる無呼吸判定の精度(AUC、全体・女性・男性別)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">全体</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:97.6%"></span></span>
            <span class="bar-value">AUC 0.80</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">女性</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">AUC 0.82</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">男性</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:89%"></span></span>
            <span class="bar-value">AUC 0.73</span>
          </div>
        </div>
        <p class="viz-note">出典:Covassin N, et al. JACC Adv. 2025;4(10 Part 2):102139(doi:10.1016/j.jacadv.2025.102139)。睡眠検査も受けていたメイヨークリニック受診者11,299人分の12誘導心電図を用いた深層学習モデルの判別性能(AUC)、性別サブグループ解析</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:AIモデル全体の判定性能</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">11,299人</span>
            <span class="stat-label">解析対象となった、心電図と睡眠検査の両方を受けていたメイヨークリニック受診者数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">73.7%</span>
            <span class="stat-label">モデル全体の正解率(感度77.0%、特異度68.6%)</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Covassin N, et al. “Deep Neural Network Algorithm Using the Electrocardiogram for Detection of Obstructive Sleep Apnea.” JACC: Advances. 2025;4(10 Part 2):102139.", url: "https://www.jacc.org/doi/10.1016/j.jacadv.2025.102139" },
      { label: "Mayo Clinic「Mayo Clinic Cardiovascular Medicine artificial intelligence group's researchers develop AI-ECG to detect obstructive sleep apnea」", url: "https://www.mayoclinic.org/medical-professionals/cardiovascular-diseases/news/mayo-clinic-cardiovascular-medicine-artificial-intelligence-groups-researchers-develop-ai-ecg-to-detect-obstructive-sleep-apnea/mac-20594007" }
    ]
  },
  {
    title: "高齢者の無呼吸、実は「眠気」じゃなく「物忘れ」や「転倒」で気づかれるのかもしれません",
    date: "2026-12-28",
    conclusion: "高齢者の睡眠時無呼吸は「日中の眠気」より疲労感や物忘れ、転倒として現れやすく、AHIの数値だけで治療の要否を決めるべきではないという提言が出ました。",
    body: "睡眠時無呼吸というと「いびきをかいて昼間に猛烈に眠くなる」イメージが強いかもしれません。でも実はこのイメージ、高齢者にはあまり当てはまらないことがあるんです。米ワシントン大学とマーシャル大学の研究者らが専門誌『Sleep Medicine Reviews』に発表したレビューによると、高齢者の無呼吸は典型的な日中の眠気として現れにくく、むしろ疲労感や不眠、物忘れのような認知機能の変化、繰り返す転倒、気分の落ち込みという形で表れやすいそうです。夜間の低酸素や炎症、ホルモンの変化が積み重なり、フレイルを進めてしまう可能性もあるとのこと。だからこそ著者らは、治療を始めるかを無呼吸低呼吸指数(AHI)の数値だけで判断せず、本人のつらさや生活機能、フレイルの程度、希望まで含めて考えるべきだと提言しています。高齢のご家族の「なんだか元気がない」も、無呼吸のサインかもしれません。気になるときは医療機関に相談してみてください。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:睡眠時無呼吸の現れ方(若中年層と高齢者の違い)</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>世代</th><th>よくある現れ方</th></tr>
            </thead>
            <tbody>
              <tr><td>若中年層</td><td>強い日中の眠気、大きないびき</td></tr>
              <tr><td>高齢者</td><td>疲労感、不眠、物忘れ、繰り返す転倒、気分の落ち込み</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Pengo MF, et al. “OSA in the aging population: Diagnostic and therapeutic considerations.” Sleep Medicine Reviews. 2026;86:102247 の内容を伝える大学発表資料をもとに作成</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:提言のポイント</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">AHIだけに頼らない</span>
            <span class="stat-label">治療判断は症状のつらさ・生活機能・フレイルの程度・本人の希望も合わせて検討すべきだと提言</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">高齢者・フレイル層</span>
            <span class="stat-label">臨床試験で十分に対象になっていないとして、今後はこうした層を組み入れた研究が必要だと指摘</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "UW Medicine Newsroom「Different approach to sleep apnea needed for older adults」", url: "https://newsroom.uw.edu/news-releases/different-approach-to-sleep-apnea-needed-for-older-adults" },
      { label: "Marshall University Joan C. Edwards School of Medicine「International research team calls for age-specific approach to sleep apnea in older adults」", url: "https://jcesom.marshall.edu/news/musom-news/international-research-team-calls-for-age-specific-approach-to-sleep-apnea-in-older-adults/" }
    ]
  },
  {
    title: "どうしても朝起きられない「夜型」、実は体内時計のタイプによって2つに分かれているって知っていますか",
    date: "2026-12-29",
    conclusion: "朝起きられない「夜型」の睡眠相後退障害には体内時計そのものが遅れているタイプと生活習慣で夜更かしが定着しただけのタイプがあり、見分けて対応する必要があると指摘されています。",
    body: "夜更かしして朝起きられないと、本人の「だらしなさ」のように見られがちです。でも実はこれ、体内時計がずれる「睡眠相後退障害(DSWPD)」という立派な睡眠障害かもしれません。2026年の専門誌『Sleep Medicine Reviews』のレビューによると、この病気には大きく2タイプあるそうです。一つは体内時計そのものが後ろにずれ、メラトニン分泌も深夜にずれ込むタイプ。もう一つは体内時計はほぼ正常なのに、習慣で夜更かしが定着し後に引けなくなっているタイプです。原因が違えば効く対応も変わり、前者には体内時計を前に動かす治療、後者には生活習慣の立て直しが中心になると考えられています。The Sleep Foundationも、起床後すぐの高照度光やタイミングを合わせたメラトニンを助けになる方法として挙げています。「ただの夜型」で片付けず支障が出ているなら、睡眠専門の医療機関に相談してみる価値がありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">表:睡眠相後退障害(DSWPD)の2つのタイプ</p>
        <div class="viz-table-wrap">
          <table class="viz-table">
            <thead>
              <tr><th>タイプ</th><th>特徴</th></tr>
            </thead>
            <tbody>
              <tr><td>体内時計そのものが遅れているタイプ</td><td>メラトニン分泌のタイミングも深夜〜明け方にずれ込む、慢性的な位相後退</td></tr>
              <tr><td>体内時計は正常だが夜更かしが定着したタイプ</td><td>スマホ・ゲーム・仕事など行動的な要因で入眠が遅れ、そのまま固定化</td></tr>
            </tbody>
          </table>
        </div>
        <p class="viz-note">出典:Micic G, et al. “Understanding delayed sleep-wake phase disorder (DSWPD): Mechanisms, comorbidities, and evolving approaches to diagnosis and treatment.” Sleep Medicine Reviews. 2026;86:102240(doi:10.1016/j.smrv.2026.102240)</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:主な対応策</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">朝の高照度光</span>
            <span class="stat-label">起床後1〜2時間以内に明るい光を浴びると、体内時計を前に進めやすいとされる</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">タイミングを合わせたメラトニン</span>
            <span class="stat-label">眠気の出る時間帯に合わせて少量を服用する方法が主な治療として挙げられている</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Micic G, et al. “Understanding delayed sleep-wake phase disorder (DSWPD): Mechanisms, comorbidities, and evolving approaches to diagnosis and treatment.” Sleep Medicine Reviews. 2026;86:102240.", url: "https://doi.org/10.1016/j.smrv.2026.102240" },
      { label: "The Sleep Foundation「Delayed Sleep-Wake Phase Syndrome」", url: "https://www.sleepfoundation.org/circadian-rhythm-sleep-disorders/delayed-sleep-wake-phase-syndrome" }
    ]
  },
  {
    title: "体重のせいだと思っていたその無呼吸、実は『遺伝子』も関係しているかもしれません",
    date: "2026-12-30",
    conclusion: "睡眠時無呼吸症候群は肥満だけが原因ではなく、147個ものリスク遺伝子領域が関わる遺伝的な体質も発症に影響していることが大規模な遺伝子解析で分かりました。",
    body: "「太っているから無呼吸になった」と思われがちですが、それだけでは説明がつかないケースも多いようです。2026年にQIMR Berghoferなどの国際チームが発表した大規模な遺伝子解析では、世界各国の160万人以上のデータを調べ、睡眠時無呼吸症候群に関わる遺伝子領域が147個見つかり、うち141個はこれまで知られていなかったものでした。しかも体重に関する遺伝的な影響を差し引いても、39個の領域が独立して無呼吸のリスクと関係していたそうです。研究チームによると、脳が睡眠や呼吸、覚醒のリズムを調整する仕組みそのものに、生まれつきの個人差が関わっている可能性があるとのこと。さらに無呼吸のなりやすさは、うつ病やADHD、2型糖尿病、慢性的な痛みとも遺伝的なつながりがあることが分かりました。「痩せているから大丈夫」と安心せず、いびきや眠気が気になるなら、医療機関で相談してみる価値はありそうです。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:大規模遺伝子解析で分かったこと</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">147個</span>
            <span class="stat-label">睡眠時無呼吸症候群に関わると分かった遺伝子領域の数(うち141個は新発見)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">39個</span>
            <span class="stat-label">体重に関する遺伝的影響を除いても独立してリスクと関係していた領域の数</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約160万人</span>
            <span class="stat-label">解析対象となった参加者数(うち23万人超が無呼吸のある人)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">16%</span>
            <span class="stat-label">遺伝的な体質で説明できるとされたリスクの割合(SNPヘリタビリティ)</span>
          </div>
        </div>
        <p class="viz-note">出典:García-Marín LM, et al. “Genome-wide analysis in over 1.6 million participants uncovers 147 loci associated with obstructive sleep apnoea.” medRxiv preprint, 2025(Nature Genetics掲載予定)</p>
      </div>
    `,
    sources: [
      { label: "García-Marín LM, et al. “Genome-wide analysis in over 1.6 million participants uncovers 147 loci associated with obstructive sleep apnoea.” medRxiv preprint.", url: "https://www.medrxiv.org/content/10.1101/2025.11.08.25339824.full.pdf" },
      { label: "Scimex「Largest sleep apnoea genetics study uncovers risk factors beyond body weight」(QIMR Berghofer発表の研究リリース)", url: "https://www.scimex.org/newsfeed/largest-sleep-apnoea-genetics-study-uncovers-risk-factors-beyond-body-weight" }
    ]
  },
  {
    title: "無呼吸の重さが同じでも、実は症状のタイプで3つの『顔』に分かれているって知っていますか",
    date: "2026-12-31",
    conclusion: "睡眠時無呼吸症候群は無呼吸低呼吸指数(AHI)が同じくらいでも、症状の出方で「過眠型」「睡眠が乱れるタイプ」「無症状型」という3つのタイプに分かれることが研究で分かっています。",
    body: "「無呼吸の回数(AHI)が重い=つらい症状も重い」とは限らないようです。アイスランドの大規模コホート(新規診断の中等度〜重度OSA患者822人)を使った2014年の研究で、無呼吸の重さがほぼ同じでも、強い眠気が目立つ「過眠型」、不眠のように眠りそのものが乱れる「睡眠が乱れるタイプ」、ほとんど症状を感じない「無症状型」という3つのグループに分かれることが分かりました。割合はおよそ、睡眠が乱れるタイプが33%、無症状型が29%、過眠型が38%だったそうです。2025年の総説によると、この3タイプはその後、世界各国の複数のコホートでも繰り返し確認されているとのこと。タイプごとに高血圧や心血管疾患の合併率、CPAPの続けやすさまで違うとみられています。AHIの数字だけで「軽い」と決めつけず、感じている症状も合わせて医療機関に伝えることが、自分に合った治療を見つける近道になるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:症状別の3タイプの内訳(アイスランド睡眠時無呼吸コホート、n=822)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">睡眠が乱れるタイプ</span>
            <span class="bar-track"><span class="bar-fill" style="width:86.8%"></span></span>
            <span class="bar-value">33%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">無症状型</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:76.3%"></span></span>
            <span class="bar-value">29%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">過眠型</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">38%</span>
          </div>
        </div>
        <p class="viz-note">出典:Ye L, et al. Eur Respir J. 2014;44(6):1600-1607(doi:10.1183/09031936.00032314)。3タイプ間でAHIや性別、BMIに有意差はなかったと報告されている</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:この分類が意味すること</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">世界各国で再現</span>
            <span class="stat-label">2025年の総説によると、この3タイプはその後、複数国のコホートで繰り返し確認されている</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">合併症・治療継続にも差</span>
            <span class="stat-label">タイプによって高血圧・心血管疾患の合併率やCPAPの続けやすさが異なるとみられている</span>
          </div>
        </div>
      </div>
    `,
    sources: [
      { label: "Ye L, Pien GW, Ratcliffe SJ, et al. “The different clinical faces of obstructive sleep apnoea: a cluster analysis.” Eur Respir J. 2014;44(6):1600-1607. doi:10.1183/09031936.00032314.", url: "https://doi.org/10.1183/09031936.00032314" },
      { label: "“Clinical Phenotypes of Obstructive Sleep Apnea: A Decade of Evidence Toward Personalized Management.” Pathophysiology. 2025;33(1):2. doi:10.3390/pathophysiology33010002.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12821736/" }
    ]
  },
  {
    title: "子どものADHD、実はむずむず脚症候群も一緒に抱えていることが多いって知っていますか",
    date: "2027-01-01",
    conclusion: "注意欠如・多動症(ADHD)のある子どもは、そうでない子どもよりむずむず脚症候群(RLS)を高い割合で併せ持つことが、複数の研究で確認されています。",
    body: "注意欠如・多動症(ADHD)のある子どもを診察すると、脚のむずむず感や「じっとしていられない」という訴えが、実はADHDの症状だけでなく「むずむず脚症候群(RLS)」という別の病気のサインであることが珍しくないそうです。2025年にまとめられた系統的レビューによると、ADHDのある子どもや青年のうちRLSを併せ持つ割合は研究によって11〜54%とばらつきがあるものの、ADHDのない子どもより明らかに高い傾向が繰り返し報告されています。トルコの87人を対象にした研究では約3人に1人がRLSを併発し、RLSのある子どもは鉄欠乏も目立って多かったとのことです。2024年の遺伝統計を使った研究でも、ADHDがRLSを引き起こす側である可能性が示されました。夜になるとやたら脚を動かしたがる、寝つきが悪いといった様子が続くなら、ADHDの治療だけで片付けず、睡眠や鉄の状態も医療機関で相談してみる価値があるかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:ADHDの子どもにおけるRLSの併存率</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">11〜54%</span>
            <span class="stat-label">ADHDのある子ども・青年がRLSも併せ持つ割合(2025年の系統的レビュー、9件の研究より)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">約3人に1人</span>
            <span class="stat-label">トルコの87人のADHD児を対象にした調査でRLSが確認された割合(33.3%)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">OR 1.20</span>
            <span class="stat-label">ADHDがRLS発症の原因側である可能性を示した遺伝統計解析の結果(2024年)</span>
          </div>
        </div>
        <p class="viz-note">出典:Ghayad T, et al. Clocks Sleep. 2025;7(3):50. doi:10.3390/clockssleep7030050</p>
      </div>
      <div class="viz">
        <p class="viz-title">図:ADHD児における鉄欠乏の割合(RLSの有無別、トルコの研究)</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">RLSあり</span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:100%"></span></span>
            <span class="bar-value">20.7%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">RLSなし</span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:8.2%"></span></span>
            <span class="bar-value">1.7%</span>
          </div>
        </div>
        <p class="viz-note">出典:Oner P, et al. Tohoku J Exp Med. 2007;213(3):269-276(ADHD児87人、p=0.005)</p>
      </div>
    `,
    sources: [
      { label: "Ghayad T, Mungo A, Hein M. “Prevalence and Clinical Impact of Restless Legs Syndrome in Pediatric Populations with Attention-Deficit/Hyperactivity Disorder: A Systematic Review.” Clocks Sleep. 2025;7(3):50. doi:10.3390/clockssleep7030050.", url: "https://doi.org/10.3390/clockssleep7030050" },
      { label: "Xiao G, Shi H, Lan Q, et al. “Association among attention-deficit hyperactivity disorder, restless legs syndrome, and peripheral iron status: a two-sample Mendelian randomization study.” Front Psychiatry. 2024;15:1310259.", url: "https://doi.org/10.3389/fpsyt.2024.1310259" }
    ]
  },
  {
    title: "マウスピース治療、実は「自宅の無呼吸検査」のデータだけで効きそうな人が分かるかもしれません",
    date: "2027-01-02",
    conclusion: "自宅で受ける簡易的な睡眠検査のデータを分析するだけで、マウスピース治療が効きやすい人をあらかじめ見分けられる可能性があることが、6500人超の分析で示されました。",
    body: "無呼吸の治療でCPAPの次によく使われるのが、顎を少し前に出した状態で固定するマウスピース型の装置(口腔内装置)です。ただ誰にでも効くわけではなく、「つけてみたけど数値があまり変わらなかった」という人も一定数いるのが悩みどころでした。2026年にオーストラリアの研究チームが発表した論文では、自宅で受ける簡易的な睡眠検査のデータ―酸素の下がり方や覚醒のしやすさなど―だけを使って、無呼吸の原因となっている体質のタイプを推定するモデルを、6514人分のデータに当てはめました。その結果、約6割の人に「気道の形」以外の原因(覚醒閾値の低さなど)が関わっていると推定され、さらに全体の59.4%がマウスピース治療に良い反応を示すと予測されたそうです。まだ実際の治療結果との照合はこれからの段階ですが、CPAPが合わない人にとって装着前から相性の目安が分かるようになれば、治療選びの「ガチャ」感がぐっと減るかもしれません。",
    visual: `
      <div class="viz">
        <p class="viz-title">図:研究の基礎データ</p>
        <div class="viz-stats">
          <div class="stat-tile">
            <span class="stat-value">6,514人</span>
            <span class="stat-label">解析対象となった在宅睡眠検査のデータ数(AHI 5以上)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">62%</span>
            <span class="stat-label">気道の形以外の原因(覚醒閾値の低さなど)が1つ以上見られた人の割合</span>
          </div>
          <div class="stat-tile">
            <span class="stat-value">49歳</span>
            <span class="stat-label">対象者の平均年齢(男性61%、平均BMI 31.2)</span>
          </div>
        </div>
      </div>
      <div class="viz">
        <p class="viz-title">図:マウスピース治療への反応予測の内訳</p>
        <div class="viz-bars">
          <div class="bar-row">
            <span class="bar-label">良い反応が<br><span class="bar-sub">予測された人</span></span>
            <span class="bar-track"><span class="bar-fill fill-calm" style="width:100%"></span></span>
            <span class="bar-value">59.4%</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">反応が<br><span class="bar-sub">予測されなかった人</span></span>
            <span class="bar-track"><span class="bar-fill fill-warn" style="width:68.4%"></span></span>
            <span class="bar-value">40.6%</span>
          </div>
        </div>
        <p class="viz-note">出典:Manners J, et al. Respirology. 2026(在宅睡眠検査データのみに基づく推定モデルによる予測。実際の治療効果との照合は今後の課題)</p>
      </div>
    `,
    sources: [
      { label: "Manners J, Dutta R, Levendowski DJ, Eckert DJ. “Scalable Sleep Apnoea Endotype Profiling and Estimated Oral Appliance Treatment Response in a Large Clinical Cohort.” Respirology. 2026.", url: "https://pubmed.ncbi.nlm.nih.gov/43026159" },
      { label: "Flinders University「Home sleep studies could take guesswork out of obstructive sleep apnoea treatment」", url: "https://news.flinders.edu.au/blog/2026/12/08/home-sleep-studies-could-take-guesswork-out-of-obstructive-sleep-apnoea-treatment/" }
    ]
  }
];

// build.js（Node）から読み込むためのエクスポート。ブラウザでは無視される。
if (typeof module !== "undefined") {
  module.exports = { ARTICLES };
}
