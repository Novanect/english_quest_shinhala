// ඉංග්‍රීසි ක්වෙස්ට් — ද්‍රව්‍ය දත්ත: ලෝක 10 × ක්වෙස්ට් 11 = 110
const WORLDS = [
{
  id:"w1", name:"සුබ පැතුම් වනය", emoji:"🌳", color:"#3EC9A7", dark:"#2BA98A",
  desc:"ඉංග්‍රීසි ආචාර කිරීම් ඉගෙන ගමු!", tiles:true,
  eps:[
    {en:"Hello!", ja:"හෙලෝ! (ආයුබෝවන්!)"},
    {en:"Good morning!", ja:"සුබ උදෑසනක්!"},
    {en:"How are you?", ja:"කොහොමද ඉන්නේ?"},
    {en:"I'm fine, thank you.", ja:"මම හොඳින් ඉන්නවා, ස්තූතියි."},
    {en:"Nice to meet you.", ja:"ඔයාව හමුවීම සතුටක්."},
    {en:"My name is Ken.", ja:"මගේ නම කෙන්."},
    {en:"Goodbye! See you!", ja:"ගිහින් එන්නම්! ආයෙත් හමුවෙමු!"},
    {en:"Good night.", ja:"සුබ රාත්‍රියක්."},
    {en:"Thank you very much.", ja:"බොහොම ස්තූතියි."},
    {en:"You're welcome.", ja:"සුළු දෙයක්."},
    {en:"Have a nice day!", ja:"සුබ දවසක් වේවා!"}
  ]
},
{
  id:"w2", name:"සත්ව දූපත", emoji:"🦁", color:"#FFC93C", dark:"#E8AD1B",
  desc:"සතුන් එක්ක ඉංග්‍රීසි සෙල්ලම් කරමු!", tiles:true,
  eps:[
    {en:"I have a dog.", ja:"මට බල්ලෙක් ඉන්නවා."},
    {en:"This is my cat.", ja:"මේ මගේ පූසා."},
    {en:"The rabbit is cute.", ja:"හාවා හරි හුරතල්."},
    {en:"Lions are strong.", ja:"සිංහයෝ ශක්තිමත්."},
    {en:"I like pandas.", ja:"මම පැන්ඩලාට කැමතියි."},
    {en:"Birds can fly.", ja:"කුරුල්ලන්ට පියාඹන්න පුළුවන්."},
    {en:"Fish swim in the sea.", ja:"මාළු මුහුදේ පීනනවා."},
    {en:"The elephant is very big.", ja:"අලියා හරිම ලොකුයි."},
    {en:"Monkeys like bananas.", ja:"වඳුරෝ කෙසෙල්වලට කැමතියි."},
    {en:"Do you like animals?", ja:"ඔයා සතුන්ට කැමතිද?"},
    {en:"The penguin walks on the ice.", ja:"පෙන්ගුයින් අයිස් උඩ ඇවිදිනවා."}
  ]
},
{
  id:"w3", name:"කෑම නගරය", emoji:"🍰", color:"#FF6B6B", dark:"#E14F4F",
  desc:"රසවත් ඉංග්‍රීසි ගොඩක් තියෙනවා!", tiles:true,
  eps:[
    {en:"I like apples.", ja:"මම ඇපල්වලට කැමතියි."},
    {en:"This cake is sweet.", ja:"මේ කේක් එක පැණි රසයි."},
    {en:"I eat rice every day.", ja:"මම හැමදාම බත් කනවා."},
    {en:"Do you like pizza?", ja:"ඔයා පීසාවලට කැමතිද?"},
    {en:"The soup is hot.", ja:"සුප් එක උණුයි."},
    {en:"I want some ice cream.", ja:"මට අයිස්ක්‍රීම් ටිකක් ඕනේ."},
    {en:"Let's eat lunch together.", ja:"අපි එකට දවල් කෑම කමු."},
    {en:"My mother makes good curry.", ja:"අම්මා රසට කරි හදනවා."},
    {en:"I drink milk in the morning.", ja:"මම උදේට කිරි බොනවා."},
    {en:"This orange is very juicy.", ja:"මේ දොඩම යුෂයෙන් පිරිලා."},
    {en:"What is your favorite food?", ja:"ඔයා වැඩියෙන්ම කැමති කෑම මොකක්ද?"}
  ]
},
{
  id:"w4", name:"පාසල් ලෝකය", emoji:"🏫", color:"#4DA8F2", dark:"#2F89D6",
  desc:"පාසල් ඉංග්‍රීසිවලට අභියෝග කරමු!", tiles:true,
  eps:[
    {en:"I go to school.", ja:"මම ඉස්කෝලේ යනවා."},
    {en:"I like English class.", ja:"මම ඉංග්‍රීසි පන්තියට කැමතියි."},
    {en:"My teacher is kind.", ja:"මගේ ටීචර් හරි කරුණාවන්තයි."},
    {en:"Let's play after school.", ja:"ඉස්කෝලෙන් පස්සේ සෙල්ලම් කරමු."},
    {en:"I study math every day.", ja:"මම හැමදාම ගණිතය ඉගෙන ගන්නවා."},
    {en:"Where is the library?", ja:"පුස්තකාලය කොහෙද?"},
    {en:"I have many friends.", ja:"මට යාළුවෝ ගොඩක් ඉන්නවා."},
    {en:"We sing songs in music class.", ja:"සංගීත පන්තියේදී අපි සිංදු කියනවා."},
    {en:"The school bell is ringing.", ja:"ඉස්කෝලේ සීනුව නාද වෙනවා."},
    {en:"I forgot my homework today.", ja:"අද මට ගෙදර වැඩ අමතක වුණා."},
    {en:"Our classroom is on the second floor.", ja:"අපේ පන්ති කාමරය දෙවෙනි තට්ටුවේ තියෙනවා."}
  ]
},
{
  id:"w5", name:"පවුලේ ගෙදර", emoji:"🏠", color:"#FF9F68", dark:"#E8854B",
  desc:"පවුල ගැන ඉංග්‍රීසියෙන් කියමු!", tiles:true,
  eps:[
    {en:"This is my family.", ja:"මේ මගේ පවුල."},
    {en:"I have a big brother.", ja:"මට අයියා කෙනෙක් ඉන්නවා."},
    {en:"My father is tall.", ja:"තාත්තා උසයි."},
    {en:"My mother likes flowers.", ja:"අම්මා මල්වලට කැමතියි."},
    {en:"I help my family.", ja:"මම පවුලට උදව් කරනවා."},
    {en:"My sister plays the piano.", ja:"නංගී පියානෝ වාදනය කරනවා."},
    {en:"We watch TV together.", ja:"අපි එකට ටීවී බලනවා."},
    {en:"Grandma makes cookies for us.", ja:"ආච්චි අපිට කුකීස් හදලා දෙනවා."},
    {en:"My grandpa lives in Kandy.", ja:"සීයා මහනුවර ජීවත් වෙනවා."},
    {en:"We clean the house on Sunday.", ja:"ඉරිදාට අපි ගේ පිරිසිදු කරනවා."},
    {en:"I love my family very much.", ja:"මම මගේ පවුලට හරිම ආදරෙයි."}
  ]
},
{
  id:"w6", name:"පාට සහ අංක රට", emoji:"🌈", color:"#9B7CF5", dark:"#7E5DE0",
  desc:"පාට සහ අංකවල ඉංග්‍රීසි මාස්ටර් වෙමු!", tiles:true,
  eps:[
    {en:"I like blue.", ja:"මම නිල් පාටට කැමතියි."},
    {en:"The sky is blue.", ja:"අහස නිල් පාටයි."},
    {en:"I have three pencils.", ja:"මට පැන්සල් තුනක් තියෙනවා."},
    {en:"The apple is red.", ja:"ඇපල් ගෙඩිය රතු පාටයි."},
    {en:"Ten birds are in the tree.", ja:"ගහේ කුරුල්ලෝ දහ දෙනෙක් ඉන්නවා."},
    {en:"My bag is yellow and green.", ja:"මගේ බෑගය කහ සහ කොළ පාටයි."},
    {en:"How many books do you have?", ja:"ඔයාට පොත් කීයක් තියෙනවාද?"},
    {en:"I can count to one hundred.", ja:"මට සියය වෙනකම් ගණන් කරන්න පුළුවන්."},
    {en:"The rainbow has seven colors.", ja:"දේදුන්නේ පාට හතක් තියෙනවා."},
    {en:"What color do you like?", ja:"ඔයා කැමති මොන පාටටද?"},
    {en:"Two black cats sleep on the sofa.", ja:"කළු පූසෝ දෙන්නෙක් සෝෆා එකේ නිදාගෙන ඉන්නවා."}
  ]
},
{
  id:"w7", name:"ක්‍රීඩාංගණය", emoji:"🏏", color:"#3EC9A7", dark:"#2BA98A",
  desc:"ක්‍රීඩා ඉංග්‍රීසියෙන් විනෝද වෙමු!", tiles:false,
  eps:[
    {en:"I play soccer on Saturday.", ja:"මම සෙනසුරාදට පාපන්දු ගහනවා."},
    {en:"Can you swim fast?", ja:"ඔයාට වේගයෙන් පීනන්න පුළුවන්ද?"},
    {en:"Cricket is fun.", ja:"ක්‍රිකට් හරි විනෝදයි."},
    {en:"I practice tennis with my friend.", ja:"මම යාළුවා එක්ක ටෙනිස් පුහුණු වෙනවා."},
    {en:"He can jump very high.", ja:"එයාට හරිම උසට පනින්න පුළුවන්."},
    {en:"We won the game yesterday.", ja:"ඊයේ අපි තරගය දිනුවා."},
    {en:"I ride my bike in the park.", ja:"මම උද්‍යානයේ බයිසිකල් පදිනවා."},
    {en:"Running makes me happy.", ja:"දුවනකොට මට හරි සතුටුයි."},
    {en:"My favorite sport is volleyball.", ja:"මම වැඩියෙන්ම කැමති ක්‍රීඩාව වොලිබෝල්."},
    {en:"Let's play cricket after school.", ja:"ඉස්කෝලෙන් පස්සේ ක්‍රිකට් ගහමු."},
    {en:"She is the fastest runner in our class.", ja:"එයා අපේ පන්තියේ වේගයෙන්ම දුවන කෙනා."}
  ]
},
{
  id:"w8", name:"සොබාදහමේ කන්ද", emoji:"⛰️", color:"#6BBF59", dark:"#519B41",
  desc:"අහසේ සහ කාලගුණයේ ඉංග්‍රීසි හොයමු!", tiles:false,
  eps:[
    {en:"It is sunny today.", ja:"අද හොඳට පායලා."},
    {en:"Look at the beautiful moon.", ja:"ලස්සන හඳ බලන්න."},
    {en:"It rains a lot in June.", ja:"ජූනි මාසේ ගොඩක් වහිනවා."},
    {en:"The flowers bloom in spring.", ja:"වසන්ත කාලයේ මල් පිපෙනවා."},
    {en:"We can see many stars at night.", ja:"රෑට අපිට තරු ගොඩක් පේනවා."},
    {en:"The wind is strong today.", ja:"අද හුළඟ සැරයි."},
    {en:"Leaves turn red in autumn.", ja:"සරත් කාලයේ කොළ රතු පාට වෙනවා."},
    {en:"Let's make a snowman in winter.", ja:"ශීත කාලයේ හිම මිනිහෙක් හදමු."},
    {en:"The river runs through the forest.", ja:"ගඟ කැලය මැදින් ගලාගෙන යනවා."},
    {en:"I found a big rainbow after the rain.", ja:"වැස්සෙන් පස්සේ මම ලොකු දේදුන්නක් දැක්කා."},
    {en:"The sun rises in the east every morning.", ja:"හිරු හැම උදේම නැගෙනහිරෙන් පායනවා."}
  ]
},
{
  id:"w9", name:"නගර සංචාරය", emoji:"🚌", color:"#4DA8F2", dark:"#2F89D6",
  desc:"නගරයේ පාවිච්චි කරන ඉංග්‍රීසිවලට අභියෝගයක්!", tiles:false,
  eps:[
    {en:"Where is the station?", ja:"ස්ටේෂන් එක කොහෙද?"},
    {en:"Turn right at the corner.", ja:"කොනෙන් දකුණට හැරෙන්න."},
    {en:"I want to buy a new book.", ja:"මට අලුත් පොතක් ගන්න ඕනේ."},
    {en:"How much is this toy?", ja:"මේ සෙල්ලම් බඩුව කීයද?"},
    {en:"The bus stops near my house.", ja:"බස් එක අපේ ගෙදර ළඟ නවතිනවා."},
    {en:"Let's go to the zoo tomorrow.", ja:"හෙට අපි සත්වෝද්‍යානයට යමු."},
    {en:"The park is next to the school.", ja:"උද්‍යානය ඉස්කෝලේ ළඟම තියෙනවා."},
    {en:"My town has a big festival in summer.", ja:"ගිම්හානයේ අපේ නගරයේ ලොකු උත්සවයක් තියෙනවා."},
    {en:"I take the train with my mother.", ja:"මම අම්මා එක්ක කෝච්චියේ යනවා."},
    {en:"Excuse me, can you help me?", ja:"සමාවෙන්න, මට උදව් කරන්න පුළුවන්ද?"},
    {en:"The ice cream shop opens at ten o'clock.", ja:"අයිස්ක්‍රීම් කඩේ දහයට ඇරෙනවා."}
  ]
},
{
  id:"w10", name:"වික්‍රම මාලිගය", emoji:"🏰", color:"#9B7CF5", dark:"#7E5DE0",
  desc:"අවසාන වික්‍රමය! දිග වාක්‍යවලට අභියෝග කරමු!", tiles:false,
  eps:[
    {en:"I want to be a hero.", ja:"මට වීරයෙක් වෙන්න ඕනේ."},
    {en:"The dragon sleeps in the castle.", ja:"මකරා මාලිගයේ නිදාගෙන ඉන්නවා."},
    {en:"We found a secret door.", ja:"අපි රහස් දොරක් හොයාගත්තා."},
    {en:"The treasure box is under the tree.", ja:"නිධන් පෙට්ටිය ගහ යට තියෙනවා."},
    {en:"A wizard gave me a magic map.", ja:"මායාකාරයෙක් මට මැජික් සිතියමක් දුන්නා."},
    {en:"Let's cross the old bridge together.", ja:"අපි එකට පරණ පාලමෙන් එගොඩ වෙමු."},
    {en:"The brave knight rides a white horse.", ja:"නිර්භීත රණශූරයා සුදු අශ්වයා පිට යනවා."},
    {en:"We sailed across the deep blue sea.", ja:"අපි ගැඹුරු නිල් මුහුද හරහා යාත්‍රා කළා."},
    {en:"The princess lives at the top of the tower.", ja:"කුමරිය කුලුනේ මුදුනේ ජීවත් වෙනවා."},
    {en:"If you are kind, the magic will help you.", ja:"ඔයා කරුණාවන්ත නම්, මැජික් එක ඔයාට උදව් කරයි."},
    {en:"Our adventure starts when the morning sun comes up.", ja:"උදේ හිරු පායනකොට අපේ වික්‍රමය පටන් ගන්නවා."}
  ]
},
];

// බැජ් අර්ථ දැක්වීම්
const BADGES = [
  {id:"first",   emoji:"👟", name:"පළමු පියවර",        desc:"පළමු ක්වෙස්ට් එක ජය ගත්තා"},
  {id:"q10",     emoji:"🎒", name:"ගමනේ මිතුරා",       desc:"ක්වෙස්ට් 10ක් ජය ගත්තා"},
  {id:"q30",     emoji:"🗡️", name:"කඩුකාරයා",          desc:"ක්වෙස්ට් 30ක් ජය ගත්තා"},
  {id:"q60",     emoji:"🛡️", name:"නයිට්වරයා",         desc:"ක්වෙස්ට් 60ක් ජය ගත්තා"},
  {id:"q110",    emoji:"👑", name:"ජනප්‍රවාද වීරයා",   desc:"ක්වෙස්ට් 110ම ජය ගත්තා"},
  {id:"s10",     emoji:"⭐", name:"තරු එකතු කරන්නා",   desc:"තරු 10ක් එකතු කළා"},
  {id:"s50",     emoji:"🌟", name:"තරු දඩයක්කාරයා",    desc:"තරු 50ක් එකතු කළා"},
  {id:"s150",    emoji:"💫", name:"තරු මාස්ටර්",       desc:"තරු 150ක් එකතු කළා"},
  {id:"perfect", emoji:"💯", name:"පර්ෆෙක්ට්",         desc:"ලිවීමෙන් ලකුණු 100 ගත්තා"},
  {id:"wmaster", emoji:"🏆", name:"ලෝක මාස්ටර්",       desc:"එක ලෝකයක් සම්පූර්ණයෙන් ⭐3 කළා"},
  {id:"streak3", emoji:"🔥", name:"දවස් 3ක් දිගටම",    desc:"දවස් 3ක් දිගටම මහන්සි වුණා"},
  {id:"streak7", emoji:"🚀", name:"සතියක් දිගටම",      desc:"දවස් 7ක් දිගටම මහන්සි වුණා"},
  {id:"lv5",     emoji:"🦊", name:"නරියා රැංක්",       desc:"ලෙවල් 5ට ආවා"},
  {id:"lv10",    emoji:"🐺", name:"වෘකයා රැංක්",       desc:"ලෙවල් 10ට ආවා"},
  {id:"lv20",    emoji:"🐉", name:"මකරා රැංක්",        desc:"ලෙවල් 20ට ආවා"}
];

// ලෙවල් නාම
const RANKS = [
  [1,"බිත්තරය","🥚"],[2,"කුකුළු පැටියා","🐣"],[3,"කුරුල්ලා","🐤"],[5,"නරියා","🦊"],
  [7,"පූස් පැටියා","🐱"],[10,"වෘකයා","🐺"],[13,"සිංහයා","🦁"],[16,"යුනිකෝන්","🦄"],
  [20,"මකරා","🐉"],[25,"ජනප්‍රවාද වීරයා","👑"]
];
