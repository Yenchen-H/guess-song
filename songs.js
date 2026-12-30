/* =====================================================================
   前奏一響・歌單
   ---------------------------------------------------------------------
   格式：一行一首  歌名|歌手|年份|語言|標籤|出處
   語言：zh 華語、tw 台語、yue 粵語、en 英語、jp 日語、kr 韓語、ot 其他
   標籤：用逗號分開，例如 ktv,sad。常用的有
         tiktok 抖音熱門、ktv KTV 熱門、ost 影視原聲帶、sad 抒情悲歌、
         crush 曖昧告白、wed 婚禮、grad 畢業、cheer 熱血勵志、party 派對、
         rock 搖滾、rap 饒舌、anime 動畫、kids 兒歌
   出處：電影或劇名，寫成「電影:片名」「台劇:劇名」，猜劇名模式會用到
   別名：歌名或歌手有其他寫法（簡體、英文名）用 / 接在後面

   ★ 刪掉一首歌：把那一行整行刪掉
   ★ 暫時不要出這首：在那一行最前面加 #（之後拿掉 # 就恢復）
   ★ 新增歌：在任一區塊裡加一行
   ===================================================================== */

/* ===== 1. 我的歌單（會出現在「我的歌單」主題，也會混進一般出題） ===== */
window.MY_SONGS = `
`;

/* ===== 2. 近期新增（抖音熱門等） ===== */
window.EXTRA_SONGS = `
`;

/* ===== 3. 主要題庫（較耳熟的歌，「主要題庫」只從這裡和上面兩區出題） ===== */
window.MAIN_SONGS = `
月亮代表我的心|鄧麗君|1977|zh|crush,ktv,wed|
甜蜜蜜|鄧麗君|1979|zh|crush,wed|
小城故事|鄧麗君|1979|zh|ost|電影:小城故事
何日君再來|鄧麗君|1978|zh||
但願人長久|鄧麗君|1983|zh||
我只在乎你|鄧麗君|1987|zh|wed|
恰似你的溫柔|蔡琴|1979|zh|folk|
被遺忘的時光|蔡琴|1979|zh|folk|
酒干倘賣無|蘇芮|1983|zh|ost|電影:搭錯車
一樣的月光|蘇芮|1983|zh|ost|電影:搭錯車
童年|羅大佑|1982|zh|folk|
光陰的故事|羅大佑|1982|zh|folk|
鹿港小鎮|羅大佑|1982|zh|folk|
戀曲1990|羅大佑|1989|zh|ost|電影:阿郎的故事
掌聲響起|鳳飛飛|1986|zh||
冬天裡的一把火|費翔|1987|zh||
外面的世界|齊秦|1987|zh||
大約在冬季|齊秦|1987|zh||
一場遊戲一場夢|王傑|1987|zh||
忘了你忘了我|王傑|1988|zh||
我的未來不是夢|張雨生|1988|zh|cheer|
天天想你|張雨生|1988|zh||
大海|張雨生|1992|zh||
夢醒時分|陳淑樺|1989|zh|ktv,sad|
再回首|姜育恆|1988|zh||
其實你不懂我的心|童安格|1988|zh||
我想有個家|潘美辰|1988|zh||
青蘋果樂園|小虎隊|1989|zh||
愛|小虎隊|1991|zh||
我很醜可是我很溫柔|趙傳|1988|zh||
我是一隻小小鳥|趙傳|1990|zh|cheer|
哭砂|黃鶯鶯|1990|zh||
讓我一次愛個夠|庾澄慶|1990|zh|ktv|
情非得已|庾澄慶|2001|zh|crush,ktv,ost|偶像劇:流星花園
你怎麼捨得我難過|黃品源|1990|zh||
對你愛不完|郭富城|1990|zh||
認錯|優客李林|1991|zh||
瀟灑走一回|葉蒨文|1991|zh||
今夜你會不會來|黎明|1991|zh||
讓我歡喜讓我憂|周華健|1991|zh||
花心|周華健|1993|zh||
風雨無阻|周華健|1994|zh||
朋友|周華健|1997|zh|grad|
謝謝你的愛|劉德華|1992|zh||
忘情水|劉德華|1994|zh|ktv,sad|
冰雨|劉德華|1997|zh||
中國人|劉德華|1997|zh||
水手|鄭智化|1992|zh|cheer|
星星點燈|鄭智化|1992|zh|cheer|
把悲傷留給自己|陳昇|1992|zh||
鬼迷心竅|李宗盛|1992|zh||
山丘|李宗盛|2013|zh||
冬季到台北來看雨|孟庭葦|1993|zh||
新鴛鴦蝴蝶夢|黃安|1993|zh|ost|古裝劇:包青天
吻別|張學友|1993|zh|ktv,sad|
一路上有你|張學友|1993|zh||
心如刀割|張學友|1993|zh|ktv,sad|
愛如潮水|張信哲|1993|zh|ktv|
過火|張信哲|1995|zh|ktv,sad|
白月光|張信哲|1998|zh||
用心良苦|張宇|1993|zh||
一言難盡|張宇|1995|zh||
月亮惹的禍|張宇|1998|zh||
征服|那英|1998|zh||
領悟|辛曉琪|1994|zh|ktv,sad|
味道|辛曉琪|1995|zh|ktv,sad|
新不了情|萬芳|1994|zh|ktv,ost,sad|電影:新不了情
浪人情歌|伍佰|1994|zh|rock|
挪威的森林|伍佰|1996|zh|rock|
Last Dance|伍佰|1996|zh|ost,rock|台劇:想見你
突然的自我|伍佰|2003|zh|rock|
我願意|王菲|1994|zh|wed|
人間|王菲|1997|zh||
紅豆|王菲|1998|zh||
傳奇|王菲|2010|zh||
匆匆那年|王菲|2014|zh|grad,ktv,ost,sad|電影:匆匆那年
因為愛情|陳奕迅、王菲|2008|zh|ost|電影:將愛情進行到底
如果雲知道|許茹芸|1996|zh|ktv,sad|
獨角戲|許茹芸|1996|zh||
城裡的月光|許美靜|1996|zh||
火柴天堂|熊天平|1996|zh||
心太軟|任賢齊|1996|zh|ktv|
對面的女孩看過來|任賢齊|1998|zh|ktv|
姊妹/姐妹|張惠妹|1996|zh||
聽海|張惠妹|1997|zh|ktv,ktv100,sad|
我可以抱你嗎|張惠妹|1997|zh||
記得|張惠妹|2001|zh|ktv,ktv100|
愛很簡單|陶喆|1997|zh|crush,ktv,wed|
小鎮姑娘|陶喆|1997|zh||
普通朋友|陶喆|1999|zh|ktv|
愛我別走|張震嶽|1997|zh|ktv,rock,sad|
思念是一種病|張震嶽、蔡健雅|2007|zh|rock|
陰天|莫文蔚|1998|zh|ktv,ktv100|
雨蝶|李翊君|1998|zh|ost|古裝劇:還珠格格
很愛很愛你|劉若英|1998|zh|ktv,ktv100,sad|
後來|劉若英|2000|zh|ktv,ktv100,sad|
親愛的你怎麼不在我身邊/親愛的你怎麼不在身邊|江美琪|1999|zh||
擁抱|五月天|1999|zh|crush,ktv,rock|
溫柔|五月天|2000|zh|ktv,ktv100,rock|
你不是真正的快樂|五月天|2003|zh|rock|
倔強|五月天|2004|zh|cheer,ktv,ktv100,rock|
知足|五月天|2005|zh|ktv,ktv100,rock|
戀愛ING|五月天|2006|zh|crush,ktv,ktv100,rock,wed|
突然好想你|五月天|2008|zh|ktv,ktv100,rock,sad|
後來的我們|五月天|2016|zh|rock|
那些花兒|朴樹|1999|zh|grad|
至少還有你|林憶蓮|2000|zh|ktv,ktv100|
黃昏|周傳雄|2000|zh|ktv,sad|
有多少愛可以重來|迪克牛仔|2000|zh||
最熟悉的陌生人|蕭亞軒|2000|zh||
月光愛人|李玟|2000|zh|ost|電影:臥虎藏龍
天黑黑|孫燕姿|2000|zh|ktv,ktv100|
開始懂了|孫燕姿|2000|zh|ktv,ktv100|
綠光|孫燕姿|2001|zh|ktv,ktv100|
遇見|孫燕姿|2003|zh|crush,ktv,ktv100,ost|電影:向左走・向右走
我懷念的|孫燕姿|2006|zh|ktv,ktv100|
勇氣|梁靜茹|2000|zh|ktv,ktv100|
分手快樂|梁靜茹|2002|zh|ktv,ktv100,sad|
寧夏|梁靜茹|2004|zh|ktv,ktv100|
可惜不是你|梁靜茹|2005|zh|ktv,ktv100,sad|
暖暖|梁靜茹|2006|zh|crush,ktv,ktv100|
可愛女人|周杰倫|2000|zh||
星晴|周杰倫|2000|zh||
龍捲風|周杰倫|2000|zh|ktv,ktv100|
簡單愛|周杰倫|2001|zh|crush,ktv,ktv100,wed|
雙截棍/雙節棍|周杰倫|2001|zh|rap|
安靜|周杰倫|2001|zh|ktv,sad|
開不了口|周杰倫|2001|zh|crush,ktv|
半島鐵盒|周杰倫|2002|zh||
晴天|周杰倫|2003|zh|crush,ktv,ktv100|
東風破|周杰倫|2003|zh||
以父之名|周杰倫|2003|zh||
七里香|周杰倫|2004|zh|crush,ktv,ktv100|
擱淺|周杰倫|2004|zh|ktv,ktv100,sad|
夜曲|周杰倫|2005|zh|ktv,ktv100|
一路向北|周杰倫|2005|zh|ost,ktv|電影:頭文字D
青花瓷|周杰倫|2007|zh|ktv|
彩虹|周杰倫|2007|zh||
蒲公英的約定|周杰倫|2007|zh||
不能說的祕密/不能說的秘密|周杰倫|2007|zh|ktv,ktv100,ost|電影:不能說的祕密
稻香|周杰倫|2008|zh|ktv,ktv100|
說好的幸福呢|周杰倫|2008|zh|ktv,ktv100,sad|
告白氣球|周杰倫|2016|zh|crush,ktv,ktv100,wed|
等你下課|周杰倫|2018|zh|crush,ktv|
說好不哭|周杰倫|2019|zh|ktv|
流星雨|F4|2001|zh|ost|偶像劇:流星花園
第一次|光良|2001|zh|crush|
童話|光良|2005|zh|ktv,wed|
唯一|王力宏|2001|zh||
心中的日月|王力宏|2004|zh||
大城小愛|王力宏|2005|zh||
落葉歸根|王力宏|2007|zh||
你不知道的事|王力宏|2010|zh|crush,ost|電影:戀愛通告
戀人未滿|S.H.E|2001|zh|crush,ktv|
Super Star|S.H.E|2003|zh|ktv,party|
不想長大|S.H.E|2005|zh||
中國話|S.H.E|2007|zh||
死了都要愛|信樂團|2002|zh|ktv,ktv100,rock|
你的背包|陳奕迅|2002|zh||
十年|陳奕迅|2003|zh|ktv,sad|
好久不見|陳奕迅|2007|zh|ktv,sad|
愛情轉移|陳奕迅|2007|zh||
紅玫瑰|陳奕迅|2007|zh||
你要的愛|戴佩妮|2002|zh|ost|偶像劇:流星花園
癡心絕對/痴心絕對|李聖傑|2002|zh|ktv,ktv100,sad|
說愛你|蔡依林|2003|zh|crush,ktv|
看我72變|蔡依林|2003|zh|party|
倒帶|蔡依林|2004|zh|ktv|
愛情36計|蔡依林|2004|zh|ktv,party|
舞孃/舞娘|蔡依林|2006|zh|party|
日不落|蔡依林|2007|zh|party|
大藝術家|蔡依林|2012|zh|party|
最初的夢想|范瑋琪|2003|zh|cheer,grad|
江南|林俊傑|2004|zh|ktv,ktv100|
美人魚|林俊傑|2004|zh||
曹操|林俊傑|2006|zh||
小酒窩|林俊傑|2008|zh|crush,ktv,wed|
她說|林俊傑|2010|zh|ktv,sad|
修煉愛情|林俊傑|2013|zh|ktv,ktv100,sad|
不為誰而作的歌|林俊傑|2015|zh|ktv,sad|
旅行的意義|陳綺貞|2004|zh||
歐若拉|張韶涵|2004|zh||
隱形的翅膀|張韶涵|2006|zh|cheer,grad,ktv|
愛你|王心凌|2004|zh|crush,ktv,ktv100,party,tiktok|
快樂崇拜|潘瑋柏、張韶涵|2004|zh|party,rap|
我們的愛|飛兒樂團|2004|zh|rock,ktv|
不得不愛|潘瑋柏、弦子|2005|zh|ktv,rap|
曖昧|楊丞琳|2005|zh|crush,ktv,ost|偶像劇:惡魔在身邊
雨愛|楊丞琳|2009|zh|ktv,ost|偶像劇:海派甜心
你是我的眼|蕭煌奇|2005|zh|ktv|
末班車|蕭煌奇|2011|zh||
小情歌|蘇打綠|2006|zh|crush,ktv,rock|
寶貝|張懸|2006|zh||
三國戀|Tank|2006|zh||
我相信|楊培安|2006|zh|cheer|
戀愛達人|羅志祥|2008|zh||
我愛你|盧廣仲|2008|zh||
魚仔|盧廣仲|2017|zh|ost,tiktok|台劇:花甲男孩轉大人
洋蔥|楊宗緯|2008|zh|ktv,sad|
說謊|林宥嘉|2009|zh|ktv,sad|
王妃|蕭敬騰|2009|zh|ktv,ktv100|
沒那麼簡單|黃小琥|2009|zh||
紅色高跟鞋|蔡健雅|2009|zh|tiktok|
身騎白馬|徐佳瑩|2009|zh|ktv|
失落沙洲|徐佳瑩|2009|zh|ktv,sad|
給我一個理由忘記|A-Lin|2010|zh|ktv,sad|
魔鬼中的天使|田馥甄|2011|zh||
你就不要想起我|田馥甄|2011|zh|ktv,sad|
小幸運|田馥甄|2015|zh|crush,grad,ktv,ktv100,ost|電影:我的少女時代
我的歌聲裡|曲婉婷|2012|zh|ktv|
泡沫|鄧紫棋|2012|zh|ktv|
光年之外|鄧紫棋|2016|zh|ost,tiktok|電影:星際過客
演員|薛之謙|2015|zh|ktv,sad|
醜八怪|薛之謙|2013|zh||
你還要我怎樣|薛之謙|2013|zh||
紳士|薛之謙|2015|zh||
剛剛好|薛之謙|2016|zh||
認真的雪|薛之謙|2006|zh||
你，好不好？|周興哲|2016|zh|ktv,sad|
年少有為|李榮浩|2018|zh|ktv,tiktok|
愛人錯過|告五人|2019|zh|indie,rock,sad,tiktok,ktv|
如果可以|韋禮安|2021|zh|ost,ktv|電影:月老
千言萬語|鄧麗君|1972|zh||
在水一方|鄧麗君|1980|zh||
我是一片雲|鳳飛飛|1977|zh||
追夢人|鳳飛飛|1991|zh|ost|古裝劇:雪山飛狐
橄欖樹|齊豫|1979|zh|folk|
龍的傳人|李建復|1980|zh|folk|
故鄉的雲|費翔|1987|zh||
跟著感覺走|蘇芮|1988|zh||
牽手|蘇芮|1993|zh|wed|
原來的我|齊秦|1988|zh||
安妮|王傑|1989|zh||
滾滾紅塵|陳淑樺|1990|zh|ost|電影:滾滾紅塵
跟往事乾杯|姜育恆|1990|zh||
我是不是該安靜的走開|郭富城|1990|zh||
凡人歌|李宗盛|1991|zh||
失戀陣線聯盟|草蜢|1991|zh||
青青河邊草|高勝美|1992|zh|ost|台劇:青青河邊草
千年等一回|高勝美|1992|zh|ost|古裝劇:新白娘子傳奇
其實不想走|周華健|1993|zh||
刀劍如夢|周華健|1994|zh|ost|古裝劇:倚天屠龍記
她來聽我的演唱會|張學友|1993|zh||
風中有朵雨做的雲|孟庭葦|1993|zh||
九百九十九朵玫瑰|邰正宵|1993|zh||
最浪漫的事|趙詠華|1994|zh|wed|
一天到晚游泳的魚|張雨生|1994|zh||
雪人|范曉萱|1996|zh||
愛的初體驗|張震嶽|1997|zh|rock|
笨小孩|劉德華|1997|zh||
小薇|黃品源|1997|zh||
Bad Boy|張惠妹|1997|zh|party|
傷心太平洋|任賢齊|1998|zh||
當|動力火車|1998|zh|ost,rock|古裝劇:還珠格格
棋子|王菲|1998|zh||
白天不懂夜的黑|那英|1998|zh||
愛就一個字|張信哲|1999|zh||
心動|林曉培|1999|zh|crush,ost|電影:心動
天涯|任賢齊|2000|zh|ost|古裝劇:笑傲江湖
他不愛我|莫文蔚|2000|zh|ktv,ktv100|
盛夏的果實|莫文蔚|2000|zh|ktv,ktv100|
原來你什麼都不要|張惠妹|2001|zh||
流年|王菲|2001|zh||
愛在西元前|周杰倫|2001|zh|ktv,ktv100|
屋頂|周杰倫、溫嵐|2001|zh|crush,ktv,wed|
風箏|孫燕姿|2001|zh||
人生海海|五月天|2001|zh|rock|
愛的就是你|王力宏|2001|zh||
回到過去|周杰倫|2002|zh||
黑色柳丁|陶喆|2002|zh||
流沙|陶喆|2002|zh||
練習|劉德華|2002|zh|ktv|
軌跡|周杰倫|2003|zh|ost|電影:尋找周杰倫
布拉格廣場|蔡依林|2003|zh||
我知道你很難過|蔡依林|2003|zh||
愛你不是兩三天|梁靜茹|2003|zh||
半糖主義|S.H.E|2003|zh||
春泥|庾澄慶|2003|zh||
從開始到現在|張信哲|2003|zh||
黑色毛衣|周杰倫|2004|zh|lang-x|
天使|五月天|2004|zh|rock|
雨天|孫燕姿|2004|zh||
Lydia|飛兒樂團|2004|zh|ktv,ost,rock|偶像劇:鬥魚
離歌|信樂團|2004|zh|ktv,rock,sad|
手放開|李聖傑|2004|zh|ktv,ktv100|
髮如雪|周杰倫|2005|zh||
楓|周杰倫|2005|zh|ktv,ktv100|
就是愛你|陶喆|2005|zh||
恭喜發財|劉德華|2005|zh||
睫毛彎彎|王心凌|2005|zh|ktv,ktv100|
遺失的美好|張韶涵|2003|zh|ktv,ost|偶像劇:海豚灣戀人
一個像夏天一個像秋天|范瑋琪|2005|zh||
千里之外|周杰倫、費玉清|2006|zh||
菊花台|周杰倫|2006|zh|ost|電影:滿城盡帶黃金甲
聽媽媽的話|周杰倫|2006|zh|ktv,ktv100|
本草綱目|周杰倫|2006|zh|rap|
退後|周杰倫|2006|zh|ktv,ktv100,sad|
一千年以後|林俊傑|2006|zh||
盛夏光年|五月天|2006|zh|ost,rock|電影:盛夏光年
精舞門|羅志祥|2006|zh|party|
牛仔很忙|周杰倫|2007|zh|party,rap|
離開地球表面|五月天|2007|zh|ktv,ktv100,rock|
崇拜|梁靜茹|2007|zh||
逆光|孫燕姿|2007|zh||
改變自己|王力宏|2007|zh||
淘汰|陳奕迅|2007|zh||
無與倫比的美麗|蘇打綠|2007|zh|rock|
給我一首歌的時間|周杰倫|2008|zh||
醉赤壁|林俊傑|2008|zh||
期待愛|林俊傑、金莎|2008|zh||
如煙|五月天|2008|zh|rock|
不要說話|陳奕迅|2008|zh||
下一個天亮|郭靜|2008|zh||
背對背擁抱|林俊傑|2009|zh|ktv,sad|
想自由|林宥嘉|2009|zh||
怎麼說我不愛你|蕭敬騰|2009|zh||
偏愛|張芸京|2009|zh|ost,tiktok|古裝劇:仙劍奇俠傳三
最炫民族風|鳳凰傳奇|2009|zh|party|
煙花易冷|周杰倫|2010|zh||
寂寞寂寞就好|田馥甄|2010|zh||
穩穩的幸福|陳奕迅|2010|zh|wed|
那些你很冒險的夢|林俊傑|2011|zh|ktv|
學不會|林俊傑|2011|zh||
諾亞方舟|五月天|2011|zh|lang-x,rock|
你給我聽好|陳奕迅|2011|zh||
給未來的自己|梁靜茹|2011|zh|cheer,lang-x|
紅塵客棧|周杰倫|2012|zh||
傷心的人別聽慢歌|五月天|2013|zh|rock|
李白|李榮浩|2013|zh||
聽見下雨的聲音|魏如昀|2013|zh|ost|電影:聽見下雨的聲音
算什麼男人|周杰倫|2014|zh||
可惜沒如果|林俊傑|2014|zh||
克卜勒|孫燕姿|2014|zh||
女孩|韋禮安|2014|zh|crush|
尋人啟事|徐佳瑩|2015|zh||
一次就好|楊宗緯|2015|zh|ost|電影:夏洛特煩惱
多遠都要在一起|鄧紫棋|2015|zh|ktv|
來自天堂的魔鬼|鄧紫棋|2015|zh||
讓我留在你身邊|陳奕迅|2015|zh|ost|電影:從你的全世界路過
謝謝妳愛我|謝和弦|2015|zh||
床邊故事|周杰倫|2016|zh|lang-x|
好好|五月天|2016|zh|lang-x,rock|
如果我們不曾相遇|五月天|2016|zh|rock|
以後別做朋友|周興哲|2014|zh|ktv,ost,sad|偶像劇:16個夏天
帥到分手|周湯豪|2016|zh||
怪美的|蔡依林|2018|zh||
玫瑰少年|蔡依林|2018|zh||
倒數|鄧紫棋|2018|zh||
怎麼了|周興哲|2019|zh|sad,ktv|
Mojito|周杰倫|2020|zh||
想見你想見你想見你|八三夭|2020|zh|crush,ost,rock,tiktok,ktv|台劇:想見你
刻在我心底的名字|盧廣仲|2020|zh|ost,sad,tiktok,ktv|電影:刻在你心底的名字
孤勇者|陳奕迅|2021|zh|cheer,game,ost,tiktok,ktv|動畫:英雄聯盟：雙城之戰
最偉大的作品|周杰倫|2022|zh|lang-x|
我要的幸福|孫燕姿|2000|zh||
火力全開|王力宏|2008|zh|lang-x|
不該|周杰倫、張惠妹|2016|zh|ktv|
披星戴月的想你|告五人|2019|zh|indie,rock,tiktok,ktv|
北方的狼/狼|齊秦|1985|zh||
夜來香|鄧麗君|1978|zh||
戀愛症候群|黃舒駿|1989|zh||
你走你的路|陳淑樺|1989|zh||
紅蜻蜓|小虎隊|1990|zh||
東方之珠|羅大佑|1991|zh||
笑紅塵|陳淑樺|1992|zh|ost|電影:笑傲江湖II東方不敗
愛要怎麼說出口|趙傳|1992|zh||
祝福|張學友|1993|zh||
別怕我傷心|張信哲|1993|zh||
當愛已成往事|張國榮|1993|zh|ost|電影:霸王別姬
愛的代價|張艾嘉|1993|zh||
你看你看月亮的臉|孟庭葦|1993|zh||
夜夜夜夜|齊秦|1993|zh|sad|
那有一天不想你|黎明|1994|zh||
特別的愛給特別的你|伍思凱|1994|zh||
一千個傷心的理由|張學友|1995|zh|ktv,sad|
今天|劉德華|1995|zh||
為愛癡狂/為愛痴狂|劉若英|1995|zh|ost|電影:少女小漁
你把我灌醉|黃大煒|1995|zh||
是不是這樣的夜晚你才會這樣的想起我|吳宗憲|1995|zh||
情書|張學友|1996|zh||
忘記你我做不到|張學友|1996|zh||
信仰|張信哲|1996|zh||
健康歌|范曉萱|1996|zh|kids|
三天三夜|張惠妹|1997|zh|party|
女人花|梅艷芳|1997|zh||
單身情歌|林志炫|1997|zh|ktv,sad|
掌心|無印良品|1997|zh||
任逍遙|任賢齊|1998|zh||
我是一隻魚|任賢齊|1998|zh||
我是女生|徐懷鈺|1998|zh||
忽然之間|莫文蔚|1999|zh||
膽小鬼|梁詠琪|2000|zh||
男人哭吧不是罪|劉德華|2000|zh||
曲終人散|張宇|2000|zh||
美麗新世界|S.H.E|2001|zh||
熱帶雨林|S.H.E|2002|zh||
他一定很愛你|阿杜|2002|zh||
相見恨晚|彭佳慧|2002|zh||
斷了的弦|周杰倫|2003|zh|ost|電影:尋找周杰倫
我難過|5566|2002|zh|ktv,ktv100,ost,sad|偶像劇:MVP情人
那就這樣吧|動力火車|2003|zh|rock|
園遊會|周杰倫|2004|zh||
2002年的第一場雪|刀郎|2004|zh||
兩隻蝴蝶|龐龍|2004|zh||
特務J|蔡依林|2005|zh||
花田錯|王力宏|2005|zh|lang-x|
下雨天|南拳媽媽|2005|zh||
特別的人|方大同|2005|zh|ktv|
背叛|曹格|2005|zh|ktv,sad|
當你孤單你會想起誰|張棟樑|2005|zh||
霍元甲|周杰倫|2006|zh|ost|電影:霍元甲
愛愛愛|方大同|2006|zh||
大舌頭|吳克群|2006|zh||
我可以|蔡旻佑|2006|zh||
我愛台妹|熱狗|2006|zh|party,rap|
最長的電影|周杰倫|2007|zh||
甜甜的|周杰倫|2007|zh|crush,lang-x|
陽光宅男|周杰倫|2007|zh|party|
私奔到月球|五月天、陳綺貞|2007|zh|rock|
豆漿油條|林俊傑|2007|zh||
一首簡單的歌|王力宏|2007|zh||
為你寫詩|吳克群|2007|zh||
花海|周杰倫|2008|zh||
天后|陳勢安|2008|zh|ktv|
國境之南|范逸臣|2008|zh|ost|電影:海角七號
檸檬草的味道|蔡依林|2009|zh||
還是要幸福|田馥甄|2011|zh||
愛笑的眼睛|林俊傑|2010|zh||
乾杯|五月天|2011|zh|grad,rock|
我不願讓你一個人|五月天|2011|zh|ktv,ktv100,rock|
那些年|胡夏|2011|zh|crush,grad,ktv,ktv100,ost,tiktok|電影:那些年，我們一起追的女孩
達爾文|蔡健雅|2011|zh||
明明就|周杰倫|2012|zh||
因你而在|林俊傑|2013|zh|lang-x|
模特|李榮浩|2013|zh||
我好想你|蘇打綠|2013|zh|ost,rock|電影:小時代
Play我呸/我呸|蔡依林|2014|zh|party|
手寫的從前|周杰倫|2015|zh||
陪你度過漫長歲月|陳奕迅|2015|zh|wed|
你曾是少年|S.H.E|2015|zh|grad|
步步|五月天|2016|zh|rock|
大風吹|草東沒有派對|2016|zh|indie,rock|
偉大的渺小|林俊傑|2017|zh|lang-x|
如果雨之後|周興哲|2017|zh||
愛了很久的朋友|田馥甄|2018|zh|ost|電影:後來的我們
如願|王菲|2021|zh|ost|電影:我和我的父輩
給你一瓶魔法藥水|告五人|2021|zh|indie,rock,tiktok|
往事只能回味|尤雅|1970|zh||
三月裡的小雨|劉文正|1979|zh||
雨中即景|王夢麟|1981|zh|folk|
月琴|鄭怡|1983|zh|folk|
台北的天空|王芷蕾|1986|zh||
魯冰花|甄妮|1989|zh|ost|電影:魯冰花
我是不是你最疼愛的人|潘越雲|1989|zh||
我曾用心愛著你|潘美辰|1990|zh||
為你我受冷風吹|林憶蓮|1991|zh||
十七歲的雨季|林志穎|1992|zh||
你知道我在等你嗎/你知道我在等你們分手嗎|張洪量|1990|zh||
把根留住|童安格|1993|zh||
愛我的人和我愛的人|裘海正|1994|zh||
太傻|巫啟賢|1994|zh||
不再讓你孤單|陳昇|1996|zh||
你愛我像誰|張衛健|1997|zh||
鴨子|蘇慧倫|1998|zh||
男人不該讓女人流淚|蘇永康|1998|zh||
還是會寂寞|陳綺貞|2000|zh||
約定|周蕙|1999|zh||
因為愛所以愛|謝霆鋒|1999|zh||
三萬英尺/三萬英呎|迪克牛仔|2001|zh||
星期五晚上|Energy|2002|zh|party|
葉子|阿桑|2003|zh|ost|偶像劇:薔薇之戀
一輩子的孤單|劉若英|2003|zh||
天高地厚|信樂團|2003|zh|cheer,rock|
孤單北半球|林依晨|2004|zh|ktv,ost|偶像劇:愛情合約
獨家記憶|陳小春|2004|zh|ktv,sad|
揮著翅膀的女孩|容祖兒|2004|zh||
陪我看日出|蔡淳佳|2004|zh||
想太多|李玖哲|2004|zh||
對的人|戴愛玲|2005|zh||
那年夏天寧靜的海|王心凌|2007|zh|ktv,ktv100,sad|
怎樣|戴佩妮|2005|zh||
只對你有感覺|飛輪海、田馥甄|2007|zh|ost|偶像劇:東方茱麗葉
我愛他|丁噹|2009|zh|ost|偶像劇:下一站，幸福
地球上最浪漫的一首歌|黃鴻升|2009|zh||
心牆|郭靜|2009|zh||
煎熬|李佳薇|2010|zh|ktv,sad|
夜空中最亮的星|逃跑計劃|2011|zh|cheer,grad,rock|
愛我還是他|陶喆|2002|zh|ktv|
飄向北方|黃明志、王力宏|2016|zh|rap,tiktok|
有一種悲傷|A-Lin|2018|zh|ost,sad|電影:比悲傷更悲傷的故事
起風了|吳青峰|2019|zh|grad,ost,tiktok|陸劇:加油你是最棒的
Without You|高爾宣|2019|zh|tiktok,ktv|
CHANGE|瘦子E.SO|2020|zh|lang-x,rap|
我這個人|艾怡良|2021|zh||
好不容易|告五人|2021|zh|indie,ost,rock|台劇:華燈初上
想知道你在想什麼|周興哲|2022|zh||
訣愛|詹雯婷|2022|zh|ost|古裝劇:蒼蘭訣
眼淚記得你|孫盛希|2022|zh|ost|電影:想見你
離開的一路上|理想混蛋|2023|zh|indie,rock,ktv|
若月亮沒來/若是月亮還沒來|王宇宙Leto、喬浚丞|2024|tw|tiktok|
I Hate Myself Sometimes|派偉俊、李浩瑋|2024|zh|lang-x|
一起寂寞|邱鋒澤、艾薇|2024|zh|lang-x|
都是 weather 你/都是weather你|JOYCE就以斯|2024|zh||
愛情的大壞蛋|美秀集團|2024|zh|indie,rock,ktv|
青春紀念冊|可米小子|2002|zh|grad|
你那麼愛她|李聖傑|2002|zh|ktv,ktv100|
一個人生活|林凡|2004|zh||
最近|李聖傑|2006|zh|ktv,ktv100|
愛，一直存在/愛一直存在|梁文音|2008|zh||
今天不回家|姚蘇蓉|1969|zh||
南海姑娘|鄧麗君|1977|zh||
路邊的野花不要採|鄧麗君|1977|zh||
外婆的澎湖灣|潘安邦|1979|zh|folk|
鄉間的小路|葉佳修|1979|zh|folk|
蘭花草|銀霞|1979|zh|folk|
美酒加咖啡|鄧麗君|1979|zh||
又見炊煙|鄧麗君|1980|zh||
你怎麼說|鄧麗君|1980|zh||
你的眼神|蔡琴|1980|zh||
閃亮的日子|劉文正|1980|zh||
獨上西樓|鄧麗君|1983|zh||
是否|蘇芮|1983|zh|ost|電影:搭錯車
償還|鄧麗君|1984|zh||
最後一夜|蔡琴|1984|zh||
你的樣子|羅大佑|1984|zh||
愛人|鄧麗君|1985|zh||
海上花|甄妮|1986|zh||
驛動的心|姜育恆|1987|zh||
不讓我的眼淚陪我過夜|齊秦|1988|zh||
晚安曲|費玉清|1988|zh||
是否我真的一無所有|王傑|1989|zh||
明天你是否依然愛我|童安格|1990|zh||
愛上一個不回家的人|林憶蓮|1990|zh||
沒有煙抽的日子|張雨生|1990|zh||
蝴蝶飛呀|小虎隊|1990|zh||
渡口|蔡琴|1990|zh||
奉獻|蘇芮|1990|zh||
風中的承諾|李翊君|1990|zh||
來生緣|劉德華|1991|zh|lang-x|
漂洋過海來看你|金智娟|1991|zh||
熱情的沙漠|庾澄慶|1992|zh||
問|陳淑樺|1993|zh||
梅花三弄|姜育恆|1993|zh||
我真的受傷了|張學友|1993|zh||
情網|張學友|1993|zh||
孤枕難眠|周華健|1993|zh||
執迷不悔|王菲|1993|zh||
檸檬樹/Lemon Tree|蘇慧倫|1994|zh||
別問我是誰|王馨平|1994|zh||
太委屈|陶晶瑩|1995|zh||
天下有情人|周華健、齊豫|1995|zh|ost|古裝劇:神鵰俠侶
廣島之戀|莫文蔚、張洪量|1995|zh|ktv,ktv100|
青藏高原|李娜|1995|zh||
剪愛|張惠妹|1996|zh||
愛你一萬年|伍佰|1996|zh|rock,wed|
你快樂所以我快樂|王菲|1996|zh||
天意|劉德華|1997|zh|lang-x|
你最珍貴|張學友、高慧君|1997|zh|wed|
有沒有一首歌會讓你想起我|周華健|1997|zh||
春天花會開|任賢齊|1997|zh||
愛像太平洋|任賢齊|1998|zh||
雨一直下|張宇|1998|zh||
瘋狂世界|五月天|1999|zh|rock|
白鴿|伍佰|1999|zh|rock|
缺口|庾澄慶|1999|zh|lang-x,ost|電影:等一個人咖啡
成全|劉若英|1999|zh|ktv,ktv100|
如果這都不算愛|張學友|1999|zh||
浪花一朵朵|任賢齊|1999|zh||
我要我們在一起|范曉萱|1999|zh||
不想讓你知道|周蕙|1999|zh||
下沙|游鴻明|1999|zh||
黑色幽默|周杰倫|2000|zh||
愛情萬歲|五月天|2000|zh|rock|
K歌之王|陳奕迅|2001|zh||
蒙娜麗莎的眼淚|林志炫|2000|zh||
威廉古堡|周杰倫|2001|zh|lang-x,rap|
依然愛你|王力宏|2001|zh|lang-x|
如果你也聽說|張惠妹|2001|zh|ktv,ktv100|
刀馬旦|李玟|2001|zh||
痛哭的人|伍佰|2001|zh|rock|
情深深雨濛濛|趙薇|2001|zh|ost|陸劇:情深深雨濛濛
爺爺泡的茶|周杰倫|2002|zh||
龍拳|周杰倫|2002|zh|lang-x,rap|
找自己|陶喆|2002|zh||
我不難過|孫燕姿|2002|zh|ktv|
我也很想他|孫燕姿|2002|zh||
愛情證書|孫燕姿|2002|zh|lang-x|
會呼吸的痛|梁靜茹|2002|zh|ktv,ktv100,sad|
一個人的精彩|蕭亞軒|2002|zh||
太聰明|陳綺貞|2002|zh||
飛機場的10:30|陶喆|2003|zh||
Melody|陶喆|2003|zh||
波斯貓|S.H.E|2003|zh||
彩虹的微笑|王心凌|2006|zh|ktv,ktv100,ost|偶像劇:微笑Pasta
陌生人|蔡健雅|2003|zh||
忠孝東路走九遍|動力火車|2003|zh|rock|
壁虎漫步|潘瑋柏|2003|zh|party,rap|
人質|張惠妹|2004|zh|ktv,ktv100|
我最親愛的|張惠妹|2004|zh|ktv,ktv100|
假如|信樂團|2004|zh|rock|
那年的情書|江美琪|2004|zh||
放生|范逸臣|2004|zh|ktv,sad|
珊瑚海|周杰倫、Lara|2005|zh||
愛錯|王力宏|2005|zh|ktv|
需要人陪|王力宏|2005|zh||
寂寞的季節|陶喆|2005|zh||
妥協|蔡依林|2005|zh|ktv|
電台情歌|莫文蔚|2005|zh||
愛轉角|羅志祥|2006|zh|ost|偶像劇:轉角遇到愛
第一次愛的人|王心凌|2005|zh|crush,ktv,ktv100|
寓言|張韶涵|2005|zh|lang-x|
類似愛情|蕭亞軒|2005|zh||
千年之戀|飛兒樂團|2005|zh|rock|
第幾個100天|林俊傑|2006|zh|lang-x|
Kiss Goodbye|王力宏|2006|zh||
燕尾蝶|梁靜茹|2006|zh||
左邊|楊丞琳|2006|zh||
到不了|范瑋琪|2006|zh||
今天你要嫁給我|陶喆、蔡依林|2006|zh|ktv,wed|
明明很愛你|品冠、梁靜茹|2006|zh||
你被寫在我的歌裡|蘇打綠、Ella|2006|zh|rock|
最重要的小事|五月天|2007|zh|rock|
殺手|林俊傑|2007|zh||
大眠|王心凌|2007|zh|ktv,ktv100,tiktok|
被風吹過的夏天|林俊傑、金莎|2008|zh||
不潮不用花錢|林俊傑|2008|zh||
帶我走|楊丞琳|2008|zh|ost|偶像劇:不良笑花
馬德里不思議|蔡依林|2009|zh||
情歌|梁靜茹|2009|zh|sad|
喜歡|張懸|2009|zh||
早安晨之美|盧廣仲|2009|zh|cheer|
三人遊|方大同|2009|zh||
說了再見|周杰倫|2010|zh||
小手拉大手|梁靜茹|2010|zh||
阿飛的小蝴蝶|蕭敬騰|2010|zh||
不只是朋友|黃小琥|2010|zh||
孤獨患者|陳奕迅|2011|zh||
頑固|五月天|2011|zh|rock|
星空|五月天|2011|zh|ost,rock|電影:星空
第二人生|五月天|2011|zh|lang-x,rock|
笑忘歌|五月天|2011|zh|grad,rock|
浪費|林宥嘉|2012|zh|sad|
失戀無罪|A-Lin|2011|zh|ktv,sad|
大笨鐘|周杰倫|2012|zh||
幸福了 然後呢/幸福了然後呢|A-Lin|2014|zh||
其實都沒有|楊宗緯|2015|zh||
任意門|五月天|2016|zh|rock|
生存以上生活以下|五月天|2016|zh|lang-x,rock|
派對動物|五月天|2016|zh|rock|
年輪說|楊丞琳|2016|zh||
連名帶姓|張惠妹|2017|zh|ktv,ktv100|
淋雨一直走|張韶涵|2017|zh|cheer,lang-x|
還是會|韋禮安|2011|zh|ost|偶像劇:我可能不會愛你
不愛我就拉倒|周杰倫|2018|zh|lang-x|
慢慢喜歡你|莫文蔚|2018|zh|wed,tiktok|
句號|鄧紫棋|2019|zh||
交換餘生|林俊傑|2020|zh||
很久以後|鄧紫棋|2020|zh|lang-x|
還在流浪|周杰倫|2022|zh|lang-x|
紅顏如霜|周杰倫|2022|zh|lang-x|
親愛的對象|蔡依林|2023|zh||
情字這條路|潘越雲|1989|zh||
跟你說聽你說|陳淑樺|1989|zh||
你是我胸口永遠的痛|王傑|1989|zh||
我終於失去了你|趙傳|1990|zh||
往事隨風|齊秦|1993|zh||
夜太黑|林憶蓮|1993|zh||
割愛|萬芳|1993|zh||
寬容|張信哲|1994|zh||
羞答答的玫瑰靜悄悄地開|孟庭葦|1994|zh||
分享|伍思凱|1994|zh||
親密愛人|梅艷芳|1991|zh||
神話情話|周華健、齊豫|1995|yue|ost|港劇:神鵰俠侶
祝你一路順風|吳奇隆|1995|zh|grad|
Susan說|陶喆|1997|zh||
比我幸福|陳曉東|1998|zh||
最近比較煩|周華健、李宗盛、黃品源|1998|zh||
當愛在靠近|劉若英|1998|zh||
DiDaDi|李玟|1998|zh||
有一個姑娘|趙薇|1999|zh|ost|古裝劇:還珠格格
日光機場|許茹芸|2000|zh||
Forever Love|王力宏|2001|zh||
堅持到底|阿杜|2002|zh||
One Night in 北京|信樂團|2002|zh|rock|
散了吧|林志炫|2003|zh||
如果沒有你|莫文蔚|2003|zh||
街角的祝福|戴佩妮|2003|zh||
夏夜晚風|伍佰|2003|zh|rock|
孫悟空|五月天|2004|zh|rock|
一支獨秀|羅志祥|2004|zh||
給你們|張宇|2004|zh|wed|
魚|陳綺貞|2009|zh||
別找我麻煩|蔡健雅|2006|zh||
看得最遠的地方|張韶涵|2006|zh|cheer|
100種生活|盧廣仲|2008|zh||
神秘嘉賓|林宥嘉|2008|zh||
差不多先生|熱狗|2008|zh|rap|
我還想她|林俊傑|2009|zh||
親愛的那不是愛情|張韶涵|2009|zh||
你在煩惱什麼|蘇打綠|2009|zh|rock|
空白格|蔡健雅|2010|zh||
對的時間點|林俊傑|2013|zh||
我是如此相信|周杰倫|2019|zh|lang-x|
透明|鄧紫棋|2019|zh|lang-x|
在這座城市遺失了你|告五人|2021|zh|indie,rock|
摯友|A-Lin|2021|zh|ktv|
我很好騙|動力火車|2021|zh|rock,ktv|
最後一堂課|周興哲|2022|zh|ost|台劇:媽，別鬧了！
怪獸|徐懷鈺|1999|zh||
好想好好愛你|周蕙|2001|zh||
體溫|周蕙|2002|zh|lang-x|
風鈴|周蕙|2003|zh|lang-x|
可不可以不勇敢|范瑋琪|2009|zh||
喜歡兩個人|彭佳慧|2009|zh||
給自己的歌|李宗盛|2010|zh||
後會無期|鄧紫棋|2014|zh|grad,ost|電影:後會無期
言不由衷|徐佳瑩|2015|zh||
夜的第七章|周杰倫|2006|zh|rap|
迷迭香|周杰倫|2006|zh||
我不配|周杰倫|2007|zh|ktv,ktv100|
Always Online|林俊傑|2008|zh||
任性|孫燕姿|2001|zh|lang-x|
暗號|周杰倫|2002|zh||
我比從前想你了|畢書盡|2019|zh||
無人知曉|田馥甄|2020|zh|lang-x|
偷走你的心|陳零九、邱鋒澤|2022|zh||
孤獨娛樂|林俊傑|2023|zh|lang-x|
假裝|蔡依林|2006|zh||
觸電|S.H.E|2006|zh||
親親|梁靜茹|2006|zh|lang-x|
遇上愛|楊丞琳|2006|zh||
給我你的愛|Tank|2006|zh||
不是因為天氣晴朗才愛你|理想混蛋|2023|zh|indie,rock|
月牙灣|飛兒樂團|2004|zh|rock|
脆弱一分鐘|林宥嘉|2008|zh|lang-x|
我還年輕 我還年輕|老王樂隊|2016|zh|indie,rock|
激情過後|張清芳|1985|zh||
如果還有明天|薛岳|1990|zh||
野百合也有春天|潘越雲|1983|zh||
原來你也在這裡|劉若英|2003|zh|ktv,ktv100,ost|台劇:她從海上來
笑忘書|王菲|2000|zh||
野蠻遊戲|蔡依林|2005|zh||
天空|蔡依林|2005|zh||
他還是不懂|S.H.E|2006|zh||
花都開好了|S.H.E|2003|zh|ost|偶像劇:薔薇之戀
發現愛|林俊傑、金莎|2005|zh||
老鼠愛大米|楊臣剛|2004|zh||
I Believe|范逸臣|2001|zh||
那女孩對我說|黃義達|2005|zh||
專屬天使|Tank|2006|zh|crush,ost,ktv|偶像劇:花樣少年少女
夏天的風/夏日の風|溫嵐|2004|zh||
寂寞先生|曹格|2009|zh|ktv,sad|
一個人想著一個人|曾沛慈|2012|zh|ost,sad,tiktok,ktv|偶像劇:終極一班2
全世界誰傾聽你|林宥嘉|2016|zh|ost|電影:從你的全世界路過
再見|張震嶽|2007|zh|grad,rock|
唯一|告五人|2021|zh|indie,rock,tiktok|
任性|五月天|2024|zh|rock,tiktok|
太陽與地球|盧廣仲|2025|zh|ktv|
怪情歌|林宥嘉|2025|zh|lang-x|
瞬間的瞬間|林俊傑|2025|zh|lang-x|
Pleasure|蔡依林|2025|zh|lang-x|
浪人的|張震嶽|2025|zh|rock|
幸福在歌唱|A-Lin|2025|zh|ktv|
沒有人像我一樣|宇宙人|2026|zh|indie,rock,ktv|
我對緣分小心翼翼|林俊傑|2026|zh|lang-x|
那天下雨了|周杰倫|2026|zh||
這世界那麼多人|莫文蔚|2021|zh|ost,tiktok|電影:我要我們在一起
釣魚記|YOYO家族藝人|2002|zh|kids|
YOYO LOVE YOU|YOYO家族藝人|2002|zh|kids|
暖和和的太陽|YOYO家族藝人|2002|zh|kids|
糖果俱樂部|YOYO家族藝人|2003|zh|kids|
火車嘟嘟嘟|YOYO家族藝人|2003|zh|kids|
彩虹的約定|YOYO家族藝人|2003|zh|kids|
卡加布烈島|YOYO家族藝人|2004|zh|kids|
地球寶貝|YOYO家族藝人|2004|zh|kids|
打起精神來|YOYO家族藝人|2004|zh|kids|
蟲蟲派對|YOYO家族藝人|2004|zh|kids|
哈啦嘎啦蹦|YOYO家族藝人|2005|zh|kids|
球球不見了|YOYO家族藝人|2005|zh|kids|
寶貝四季謠|YOYO家族藝人|2005|zh|kids|
兔子跳跳跳|YOYO家族藝人|2006|zh|kids|
彩色雨傘花|YOYO家族藝人|2006|zh|kids|
捏泥巴|YOYO家族藝人|2007|zh|kids|
愛就是我的家|YOYO家族藝人|2007|zh|kids|
刷牙冠軍|YOYO家族藝人|2007|zh|kids|
長高精靈|YOYO家族藝人|2007|zh|kids|
時鐘在走路|YOYO家族藝人|2007|zh|kids|
棒棒棒|YOYO家族藝人|2009|zh|kids|
我是小黑|YOYO家族藝人|2009|zh|kids|
和動物做朋友|YOYO家族藝人|2009|zh|kids|
微笑嘟嚕嚕/微笑都嚕嚕|YOYO家族藝人|2009|zh|kids|
叭噗冰淇淋|YOYO家族藝人|2011|zh|kids|
小木馬|YOYO家族藝人|2011|zh|kids|
恐龍巴士|YOYO家族藝人|2011|zh|kids|
YOYO V.V.I.P|YOYO家族藝人|2012|zh|kids|
爺爺的大果園|YOYO家族藝人|2012|zh|kids|
甜心世界|YOYO家族藝人|2012|zh|kids|
天才阿呆|YOYO家族藝人|2013|zh|kids|
大肚魚|YOYO家族藝人|2013|zh|kids|
Home Run 全壘打/Home Run全壘打|YOYO家族藝人|2013|zh|kids|
幸福電波|YOYO家族藝人|2016|zh|kids|
生日快快樂|YOYO家族藝人|2016|zh|kids|
洗澡呱呱呱|YOYO家族藝人|2016|zh|kids|
YOYO百分百|YOYO家族藝人|2016|zh|kids|
形狀變變變|YOYO家族藝人|2018|zh|kids|
Dan Dan Dan Dan|YOYO家族藝人|2018|zh|kids|
數字歌|范曉萱|1996|zh|kids|
擦肩而過|李聖傑|2008|zh||
沒有如果|梁靜茹|2009|zh|ost|偶像劇:敗犬女王
愛久見人心|梁靜茹|2012|zh||
明天我要嫁給你|周華健|1993|zh|ktv,wed|
安靜了|S.H.E|2006|zh||
天天|陶喆|1999|zh||
旋木|王菲|2003|zh||
蝸牛|周杰倫|2001|zh||
好想你|朱主愛|2016|zh|crush|
渺小|田馥甄|2013|zh||
兜圈|林宥嘉|2015|zh|ost|偶像劇:必娶女人
海芋戀|蕭敬騰|2009|zh||
高手|潘瑋柏|2005|zh|lang-x,rap|
我要快樂|張惠妹|2006|zh||
一想到你呀|張惠妹|1996|zh|lang-x|
Letting Go|蔡健雅|2013|zh|tiktok|
我不會喜歡你|陳柏霖|2012|zh|ost|偶像劇:我可能不會愛你
解脫|張惠妹|2001|zh|ktv,ktv100|
不醉不會|田馥甄|2016|zh|lang-x|
失憶的金魚|楊丞琳|2014|zh||
背影|林宥嘉|2007|zh|ost|偶像劇:鬥牛，要不要
你是我的眼|林宥嘉|2009|zh||
小宇宙|蘇打綠|2006|zh|lang-x,rock|
左邊|蘇打綠|2007|zh|rock|
陪我歌唱|蘇打綠|2008|zh|lang-x,rock|
生煎包|頑童MJ116|2014|zh|rap|
幹大事|頑童MJ116|2017|zh|rap|
台北直直撞|李英宏|2016|zh|rap|
三年二班|周杰倫|2003|zh|rap|
爸我回來了|周杰倫|2001|zh|rap|
花香|許紹洋|2001|zh|ost|偶像劇:薰衣草
存在|5566|2003|zh|ost|偶像劇:西街少年
傳說|5566|2003|zh|ost|偶像劇:西街少年
當你|王心凌|2003|zh|crush,ktv,ktv100,ost|偶像劇:西街少年
花的嫁紗|王心凌|2004|zh|ost|偶像劇:天國的嫁衣
迷魂計|183 Club|2005|zh|ost|偶像劇:王子變青蛙
惡作劇|王藍茵|2005|zh|ost|偶像劇:惡作劇之吻
終極一班|Tank|2005|zh|ost|偶像劇:終極一班
北極星的眼淚|張棟樑|2006|zh|ost|偶像劇:微笑Pasta
小烏龜|張棟樑|2006|zh|ost|偶像劇:微笑Pasta
怎麼辦|S.H.E|2006|zh|ost|偶像劇:花樣少年少女
口袋的天空|張韶涵|2006|zh|lang-x,ost|偶像劇:愛殺17
不想懂得|張韶涵|2007|zh|ost|偶像劇:公主小妹
99次我愛他|元若藍|2008|zh|lang-x,ost|偶像劇:命中注定我愛你
心願便利貼|元若藍、吳忠明|2008|zh|crush,ost|偶像劇:命中注定我愛你
半情歌|元若藍|2008|zh|ost|偶像劇:命中注定我愛你
我們沒有在一起|劉若英|2010|zh|ost,sad|偶像劇:偷心大聖PS男
指望|郁可唯|2010|zh|ktv,ost,sad|台劇:犀利人妻
好的事情|嚴爵|2011|zh|ost|偶像劇:醉後決定愛上你
微加幸福|郁可唯|2012|zh|ost|偶像劇:小資女孩向前衝
不曾回來過|李千娜|2017|zh|ktv,ost|台劇:通靈少女
Someday or One Day|孫盛希|2019|zh|ost|台劇:想見你
因為是你|韋禮安|2021|zh|ost|台劇:火神的眼淚
無樂不作|范逸臣|2008|zh|ost|電影:海角七號
等一個人|林芯儀|2014|zh|ost|電影:等一個人咖啡
半句再見|孫燕姿|2016|zh|lang-x,ost|電影:六弄咖啡館
幾分之幾|盧廣仲|2017|zh|ost,ktv|電影:花甲大人轉男孩
黃金甲|周杰倫|2006|zh|lang-x,ost|電影:滿城盡帶黃金甲
飄移|周杰倫|2005|zh|ost|電影:頭文字D
致青春|王菲|2013|zh|grad,ost|電影:致我們終將逝去的青春
時間煮雨|郁可唯|2013|zh|ost|電影:小時代
我們|陳奕迅|2018|zh|ost,sad|電影:後來的我們
說散就散|袁婭維|2017|zh|ost,sad,tiktok|電影:前任3：再見前任
體面|于文文|2017|zh|ost,sad,tiktok|電影:前任3：再見前任
卡路里|火箭少女101|2018|zh|ost,party|電影:西虹市首富
小蘋果|筷子兄弟|2014|zh|ost,party|電影:老男孩之猛龍過江
平凡之路|朴樹|2014|zh|grad,ost|電影:後會無期
殺破狼|JS|2005|zh|ost|古裝劇:仙劍奇俠傳
六月的雨|胡歌|2005|zh|lang-x,ost|古裝劇:仙劍奇俠傳
星月神話|金莎|2010|zh|ost|古裝劇:神話
入陣曲|五月天|2013|zh|ost,rock|古裝劇:蘭陵王
手掌心|丁噹|2013|zh|ost|古裝劇:蘭陵王
年輪|張碧晨|2015|zh|ost|古裝劇:花千骨
涼涼|張碧晨、楊宗緯|2017|zh|ost|古裝劇:三生三世十里桃花
反方向的鐘|周杰倫|2000|zh||
Honey|王心凌|2004|zh||
愛的天靈靈|王心凌|2004|zh||
月光|王心凌|2004|zh|ktv,ktv100|
猜不透|丁噹|2010|zh|ktv,sad|
梁山伯與茱麗葉|曹格、卓文萱|2007|zh|ktv|
不將就|李榮浩|2016|zh||
戒煙|李榮浩|2017|zh|sad|
爸爸媽媽|李榮浩|2013|zh||
永不失聯的愛|周興哲|2017|zh|ktv|
帶我去找夜生活|告五人|2019|zh|indie,rock,ktv|
同桌的你|老狼|1994|zh|grad|
鳳凰花開的路口|林志炫|2009|zh|grad|
慢冷|梁靜茹|2014|zh|ktv,sad|
關鍵詞|林俊傑|2015|zh|ktv|
無底洞|蔡健雅|2003|zh||
雙棲動物|蔡健雅|2005|zh||
在樹上唱歌|郭靜|2009|zh||
陪著我的時候想著她/你陪著我的時候想著她|郭靜|2011|zh|sad|
你的香氣|郭靜|2005|zh||
是非題|范瑋琪|2007|zh||
橘子汽水|南拳媽媽|2005|zh||
香草把噗/香草吧噗|南拳媽媽|2005|zh||
牡丹江|南拳媽媽|2005|zh||
一眼萬年|S.H.E|2006|zh||
夢裡花|張韶涵|2006|zh||
我想要佔據你|告五人|2023|zh|crush,indie,rock|
烏梅子醬|李榮浩|2022|zh|crush,ktv|
妙妙妙|徐懷鈺|1998|zh||
踏浪|徐懷鈺|2000|zh||
自己|李玟|1998|zh|ost|動畫電影:花木蘭
愛的套餐|王心凌|2004|zh||
木棉道|王夢麟|1980|zh|folk|
大大的擁抱|A-Lin|2011|zh||
寂寞不痛|A-Lin|2010|zh|sad|
羽毛|王心凌|2004|zh|ktv,ktv100,sad|
明天見|王心凌|2004|zh|ktv|
我會好好的|王心凌|2005|zh|ktv,ktv100,sad|
原來這才是真的你|王心凌|2007|zh|ktv,sad|
這就是愛|王心凌|2007|zh|crush,wed|
我很好，那麼你呢/我很好那麼你呢|王心凌|2009|zh|ktv,sad|
下一頁的我|王心凌|2011|zh|ktv|
變成陌生人|王心凌|2012|zh|ktv,lang-x,sad|
Baby Boy|王心凌|2014|zh|lang-x,party|
從未到過的地方|王心凌|2014|zh|ktv,lang-x,sad|
在青春迷失的咖啡館|王心凌|2018|zh|ktv,lang-x,sad|
BITE BACK|王心凌|2023|zh|lang-x,party|
感情用事|王心凌|2023|zh|ktv,lang-x,sad|
裹著心的光|林俊傑|2021|zh|cheer|
浪漫血液|林俊傑|2014|zh|ktv|
聽爸爸的話|周杰倫|2014|zh|ktv|
河濱公園|S.H.E|2003|zh|ktv,sad|
我們怎麼了|S.H.E|2006|zh|ktv,sad|
深呼吸|范曉萱|1996|zh|ktv,lang-x|
你的甜蜜|范曉萱|1996|zh|crush|
眼淚|范曉萱|1995|zh|ktv,lang-x,sad|
Darling|范曉萱|1998|zh|crush,ktv|
愛的路上只有我和你|任賢齊|2000|zh|ktv,wed|
呢喃|任賢齊|1998|zh|ktv,lang-x|
沖動的懲罰/衝動的懲罰|刀郎|2004|zh|ktv|
你的電話|李聖傑|2006|zh|ktv,sad|
眼前|李聖傑|2008|zh|ktv,sad|
我這個你不愛的人|迪克牛仔|1999|zh|ktv,sad|
傷心1999|王傑|1999|zh|ktv,sad|
放手|李聖傑|2009|zh|ktv,sad|
愛轉動|庾澄慶|2008|zh|ktv,lang-x|
我離開我自己|楊乃文|2006|zh|ktv,sad|
微光|華晨宇|2014|zh|cheer,lang-x|
老伴|李榮浩|2014|zh|ktv,lang-x,wed|
天真有邪|林宥嘉|2016|zh|ktv,sad|
善良的我們|蔡健雅|2024|zh|lang-x,ost|台劇:不夠善良的我們
你敢不敢|徐佳瑩|2012|zh|ktv,sad|
踮起腳尖愛|洪佩瑜|2011|zh|ktv,ost|偶像劇:我可能不會愛你
都幾歲了|張惠妹|2017|zh|ktv,lang-x,sad|
U Make Me Wanna|蕭亞軒、Blue|2002|zh||
秘密|張震嶽|1997|zh|rock|
十二樓|莫文蔚|2000|zh||
不眠|范瑋琪|2005|zh||
遠走高飛|林憶蓮|2000|zh||
詞不達意|林憶蓮|2006|zh||
會痛的石頭|蕭敬騰|2009|zh|sad|
畫沙|袁詠琳、周杰倫|2009|zh||
我愛的人|陳小春|2001|zh|ktv,sad|
若你碰到他|蔡健雅|2009|zh|sad|
愛上未來的你|潘瑋柏|2003|zh|crush|
淚海|許茹芸|1996|zh|ktv,sad|
殘酷月光|林宥嘉|2008|zh|sad|
只要你過得比我好|鍾鎮濤|1989|zh|ktv|
想和你看五月的晚霞|陳華|2022|zh|crush,ktv|
鴿子|楊宗緯|2008|zh||
那個男人|楊宗緯|2011|zh|sad|
背叛|楊宗緯|2008|zh|sad|
空白格|楊宗緯|2014|zh|sad|
越過山丘|楊宗緯|2017|zh||
Can You Hear Me|蔡旻佑|2006|zh|crush,ost|偶像劇:轉角遇到愛
我想要說|蔡旻佑|2006|zh|crush,ost|偶像劇:轉角遇到愛
斷點|張敬軒|2002|zh||
只是太愛你|張敬軒|2011|zh||
吻得太逼真|張敬軒|2008|zh||
愛拼才會贏|葉啟田|1988|tw|cheer,ktv,ktv100|
愛人醉落去|葉啟田|1987|tw||
心事誰人知|沈文程|1982|tw|ktv,ktv100|
媽媽請你也保重|文夏|1957|tw||
愛情的騙子我問你/愛情騙子我問你|陳小雲|1985|tw|ktv,ktv100|
愛情恰恰|陳小雲|1992|tw|ktv,ktv100,party|
舞女|陳小雲|1984|tw|ktv,ktv100|
家後|江蕙|2001|tw|ktv,ktv100,wed|
酒後的心聲|江蕙|1992|tw|ktv,ktv100|
惜別的海岸|江蕙|1984|tw||
半醉半清醒|江蕙|1999|tw||
落雨聲|江蕙|1999|tw||
金包銀|蔡秋鳳|1989|tw||
歡喜就好|陳雷|1990|tw|ktv,ktv100|
向前走|林強|1990|tw|cheer|
車站|張秀卿|1992|tw|ktv,ktv100|
你是我的花朵|伍佰|2006|tw|rock|
樹枝孤鳥|伍佰|1998|tw|rock|
鼓聲若響|新寶島康樂隊|1997|tw||
海海人生|陳盈潔|1997|tw|ktv,ktv100|
追追追|黃妃|1999|tw|ktv,ktv100|
志明與春嬌|五月天|1999|tw|rock|
憨人|五月天|2000|tw|cheer,rock|
阿嬤的話|蕭煌奇|2007|tw|ktv,ktv100|
姐姐|謝金燕|2010|tw|party|
浪子回頭|茄子蛋|2017|tw|indie,ktv,ktv100,rock,tiktok|
思慕的人|洪一峰|1957|tw||
黃昏的故鄉|文夏|1958|tw||
孤女的願望|陳芬蘭|1959|tw||
快樂的出帆|陳芬蘭|1961|tw||
舊情綿綿|洪一峰|1962|tw||
愛情一斤值外多/愛一斤是值外多|洪榮宏|1985|tw||
一卡皮箱|洪榮宏|1986|tw||
男性的本領|葉啟田|1986|tw||
內山姑娘要出嫁|葉啟田|1987|tw||
誰人甲我比|吳淑敏|1989|tw||
春風少年兄|林強|1990|tw||
藝界人生|江蕙|1992|tw||
風飛沙|陳盈潔|1992|tw||
傷心酒店|江蕙、施文彬|1993|tw|ktv,ktv100|
苦戀夢|陳小雲|1993|tw||
雙人枕頭|王識賢|1995|tw|ktv,ktv100,wed|
船過水無痕|蔡小虎|1996|tw||
世界第一等|劉德華|1997|tw||
傷心的所在/離開傷心的所在|施文彬|1997|tw||
叫你一聲My Love|施文彬|1998|tw||
空襲警報|伍佰|1998|tw|rock|
流浪到淡水|金門王、李炳輝|1998|tw||
博杯|江蕙|2006|tw||
我問天|翁立友|2006|tw|ktv,ktv100|
紅線|江蕙|2002|tw||
好膽你就來|阿密特|2009|tw|party|
當時欲嫁|江蕙|2010|tw||
島嶼天光|滅火器|2014|tw|cheer,indie,rock|
浪流連|茄子蛋|2018|tw|indie,ktv,ktv100,rock|
萬千花蕊慈母悲哀|珂拉琪|2021|tw|indie,rock|
愛情限時批|伍佰、萬芳|1998|tw|ktv,ktv100,rock|
無字的情批|黃乙玲|1999|tw|ktv,ktv100|
愛到無命不知驚|王識賢|2001|tw||
夢中的情話|江蕙、阿杜|2002|tw||
雲中月圓|王識賢、孫淑媚|2004|tw|ktv,ktv100|
人生的歌|黃乙玲|2005|tw|ktv,ktv100|
練舞功|謝金燕|2005|tw|party|
甲你攬牢牢|江蕙|2008|tw|wed|
晚安台灣|滅火器|2008|tw|indie,rock|
心裡有針|蕭煌奇|2009|tw|ktv,ktv100|
嗶嗶嗶|謝金燕|2010|tw|party|
心花開|李千娜|2014|tw||
癡情的男子漢/癡情男子漢|玖壹壹|2014|tw|rap|
棉照被|許富凱|2015|tw||
長途夜車|滅火器|2017|zh|indie,rock|
閣愛妳一擺/閣愛你一擺|茄子蛋|2017|tw|indie,rock,ktv|
鄉下來的|玖壹壹|2018|tw|rap|
愛情你比我想的閣較偉大|茄子蛋|2021|tw|indie,ktv,ktv100,ost,rock|電影:當男人戀愛時
必巡|曾瑋中|2022|tw||
運轉人生|邱軍|2024|tw||
若無你我欲去佗位|黃奇斌|2025|tw|tiktok,ktv|
燒肉粽|郭金發|1960|tw||
望月想愛人|洪榮宏|1985|tw||
一支小雨傘|洪榮宏、江淑娜|1986|tw||
愛人跟人走|陳小雲|1990|tw||
講什麼山盟海誓|黃乙玲|1990|tw||
風吹的願望|江蕙|1994|tw|lang-x|
含淚跳恰恰|謝金燕|1995|tw||
垃圾車|五月天|1999|tw|rock|
雪中花|王識賢、孫淑媚|2005|tw||
一片天|王識賢|2005|tw||
炮仔聲|江蕙|2007|tw||
愛著啊|江蕙|2009|tw|lang-x|
夜市人生|翁立友|2009|tw||
一級棒|謝金燕|2013|tw|party|
下輩子|玖壹壹|2014|tw|rap|
憨阿嬤|江蕙|2014|tw|lang-x|
癡情玫瑰花|Under Lover|2015|tw||
伊的身邊已經有別人|許富凱|2016|tw||
電火王|美秀集團|2019|tw|indie,rock|
想要彈同調|鳳飛飛|1990|tw||
再會中港路|玖壹壹|2014|tw|rap|
打鐵|玖壹壹|2015|tw|rap|
捲菸|美秀集團|2019|tw|indie,rock,ktv|
一生只督妳一人|玖壹壹|2023|tw|lang-x,rap|
再會啦心愛的無緣的人|李千娜、黃奇斌|2025|tw||
無人熟識|張清芳|1996|tw||
非常女|黃妃|1997|tw||
心肝寶貝|鳳飛飛|1991|tw||
若是明仔載|曹雅雯|2020|tw||
決心|許富凱|2021|tw|lang-x|
今生的願望|許富凱、曹雅雯|2019|tw|lang-x|
思念的歌|曹雅雯|2018|tw||
心愛的再會啦|伍佰|1998|tw|rock|
煞到妳|伍佰|2005|tw|rock|
歪國人|玖壹壹|2015|zh|lang-x,rap|
嘻哈庄腳情|玖壹壹、黃路梓茵|2015|tw|rap|
來個蹦蹦|玖壹壹、Ella|2019|zh|lang-x,rap|
堅持|翁立友|2006|tw|cheer,ktv|
送行|翁立友|2008|tw|ktv,lang-x|
迷魂香|翁立友|2007|tw|ktv|
前途|翁立友|2005|tw|ktv,lang-x|
一路行來|翁立友|2007|tw|ktv,lang-x|
感情放一邊|江蕙|2005|tw|ktv,lang-x,sad|
返來阮身邊|江蕙|1993|tw|ktv,lang-x,sad|
月娘半屏圓|江蕙|1999|tw|ktv,lang-x|
夢中之歌|江蕙|1999|tw|ktv,lang-x|
想起伊|江蕙|1999|tw|ktv,lang-x,sad|
沒你卡快活|黃乙玲|1996|tw|ktv,lang-x,sad|
愛你無條件|黃乙玲|2003|tw|ktv|
講乎自己聽|黃乙玲|2005|tw|ktv,sad|
世界無比大|黃乙玲|2008|tw|ktv,lang-x|
海波浪|黃乙玲、郭桂彬|2000|tw|ktv|
錯愛|翁立友、龍千玉|2005|tw|ktv,sad|
男人情女人心|龍千玉、袁小迪|2002|tw|ktv|
不如甭相識|龍千玉、蔡小虎|2000|tw|ktv,sad|
春夏秋冬|蔡小虎|1998|tw|ktv|
心借過|郭忠祐|2018|tw|ktv,lang-x,sad|
將你放袂記|曾瑋中|2018|tw|ktv,sad|
你愛的不是我|孫淑媚|2005|tw|ktv,sad|
婆娑世界|孫淑媚|2002|tw|ktv|
愛到才知痛|孫淑媚|1999|tw|ktv,sad|
無情人請你離開|蔡秋鳳|2003|tw|ktv,sad|
醉英雄|陳雷|1995|tw|ktv|
有影無|陳雷|1993|tw|ktv|
港都夜雨|洪一峰|1962|tw|ktv|
男兒哀歌|郭金發|1969|tw|ktv|
寫乎你的歌|許富凱|2011|tw|ktv,lang-x|
一寸真心|許富凱|2014|tw|ktv,lang-x|
想你的時陣|許富凱|2016|tw|ktv,lang-x|
故鄉的門口埕|許富凱|2013|tw|lang-x|
阿母的青春|許富凱|2025|tw|lang-x|
無聲|許富凱|2021|tw|ktv,lang-x|
唱甲燒聲|許富凱|2018|tw|ktv,lang-x|
換我甲你疼|許富凱|2014|tw|ktv,lang-x|
今夜相思飛滿天|許富凱|2015|tw|ktv,lang-x|
南都夜曲|洪一峰|1962|tw|ktv|
車頂美姑娘|葉啟田|1968|tw|ktv|
敬自由|伍佰|2019|tw|rock|
踅夜市|拍謝少年|2017|tw|indie,lang-x,rock|
暗流|拍謝少年|2017|tw|indie,lang-x,rock|
歹勢好勢|拍謝少年|2021|tw|indie,lang-x,rock|
佇世界安靜的時|拍謝少年|2021|tw|indie,lang-x,rock|
千千萬萬|鄭宜農|2022|zh||
591|百合花|2021|tw|indie,lang-x,rock|
燒金蕉|百合花|2019|tw|indie,lang-x,rock|
鳥仔|百合花|2019|tw|indie,lang-x,rock|
海上的人|滅火器|2009|tw|cheer,indie,lang-x,rock|
十二月的妳/十二月的你|滅火器|2019|tw|indie,lang-x,rock|
有你的所在|李千娜|2019|tw|ktv|
查某囡仔|李千娜|2018|tw|ktv,sad|
上水的花|蕭煌奇|2014|tw||
軋車|五月天|1999|tw|rock|
好不好|五月天|2001|tw|rock|
浪子的心情|葉啟田|1987|tw|ktv|
望春風|鄧麗君|1980|tw||
雨夜花|鄧麗君|1980|tw||
保庇|王彩樺|2011|tw|party|
Can't Help Falling in Love|Elvis Presley|1961|en|ost,wed|電影:藍色夏威夷
Yesterday|The Beatles|1965|en|rock|
Hey Jude|The Beatles|1968|en|rock|
Yesterday Once More|Carpenters|1973|en||
Bohemian Rhapsody|Queen|1975|en|rock|
Dancing Queen|ABBA|1976|en||
Hotel California|Eagles|1976|en|rock|
We Will Rock You|Queen|1977|en|cheer,rock,sport|
How Deep Is Your Love|Bee Gees|1977|en||
Don't Stop Believin'|Journey|1981|en|cheer,rock|
Billie Jean|Michael Jackson|1982|en||
Beat It|Michael Jackson|1982|en||
Thriller|Michael Jackson|1982|en||
Africa|Toto|1982|en|rock|
Eye of the Tiger|Survivor|1982|en|cheer,ost,rock,sport|電影:洛基3
Girls Just Want to Have Fun|Cyndi Lauper|1983|en||
Last Christmas|Wham!|1984|en||
Take On Me|a-ha|1985|en||
Sweet Child O' Mine|Guns N' Roses|1987|en|rock|
Like a Prayer|Madonna|1989|en||
Right Here Waiting|Richard Marx|1989|en||
Heal the World|Michael Jackson|1991|en|cheer|
Smells Like Teen Spirit|Nirvana|1991|en|rock|
(Everything I Do) I Do It for You/I Do It for You|Bryan Adams|1991|en|ost,rock|電影:俠盜王子羅賓漢
I Will Always Love You|Whitney Houston|1992|en|ost|電影:終極保鑣
25 Minutes|Michael Learns to Rock|1993|en||
Hero|Mariah Carey|1993|en|cheer|
All I Want for Christmas Is You|Mariah Carey|1994|en||
Wonderwall|Oasis|1995|en|rock|
Wannabe|Spice Girls|1996|en||
As Long As You Love Me|Backstreet Boys|1997|en||
My Heart Will Go On|Celine Dion|1997|en|ost|電影:鐵達尼號
Truly Madly Deeply|Savage Garden|1997|en|wed|
...Baby One More Time/Baby One More Time|Britney Spears|1998|en||
I Want It That Way|Backstreet Boys|1999|en||
My Love|Westlife|2000|en||
It's My Life|Bon Jovi|2000|en|cheer,rock|
Yellow|Coldplay|2000|en|rock|
Complicated|Avril Lavigne|2002|en|rock|
Sk8er Boi|Avril Lavigne|2002|en|rock|
Numb|Linkin Park|2003|en|rock|
Toxic|Britney Spears|2003|en||
Take Me to Your Heart|Michael Learns to Rock|2004|en||
You Raise Me Up|Westlife|2005|en|cheer|
Umbrella|Rihanna|2007|en||
Viva la Vida|Coldplay|2008|en|rock|
Poker Face|Lady Gaga|2008|en||
Love Story|Taylor Swift|2008|en|wed|
Halo|Beyoncé|2008|en||
I'm Yours|Jason Mraz|2008|en|wed|
Bad Romance|Lady Gaga|2009|en||
I Gotta Feeling|The Black Eyed Peas|2009|en|rap|
Fireflies|Owl City|2009|en||
Just the Way You Are|Bruno Mars|2010|en|wed|
Marry You|Bruno Mars|2010|en|wed|
Rolling in the Deep|Adele|2010|en||
Firework|Katy Perry|2010|en|cheer|
Baby|Justin Bieber|2010|en||
Waka Waka/Waka Waka (This Time for Africa)|Shakira|2010|en|cheer,sport|
Someone Like You|Adele|2011|en||
Moves Like Jagger|Maroon 5|2011|en|rock|
Radioactive|Imagine Dragons|2012|en|rock|
Roar|Katy Perry|2013|en|cheer|
Counting Stars|OneRepublic|2013|en|rock|
Happy|Pharrell Williams|2013|en|anime,ost|動畫電影:神偷奶爸2
All of Me|John Legend|2013|en|wed|
Wake Me Up|Avicii|2013|en|edm|
Uptown Funk|Mark Ronson、Bruno Mars|2014|en||
Shake It Off|Taylor Swift|2014|en||
Blank Space|Taylor Swift|2014|en||
Sugar|Maroon 5|2014|en|rock|
Thinking Out Loud|Ed Sheeran|2014|en|wed|
Stay With Me|Sam Smith|2014|en||
Hello|Adele|2015|en||
See You Again|Wiz Khalifa、Charlie Puth|2015|en|ost,rap|電影:玩命關頭7
Sorry|Justin Bieber|2015|en||
Faded|Alan Walker|2015|en|edm|
Closer|The Chainsmokers|2016|en|edm|
Shape of You|Ed Sheeran|2017|en|tiktok|
Perfect|Ed Sheeran|2017|en|wed|
Believer|Imagine Dragons|2017|en|cheer,rock|
Attention|Charlie Puth|2017|en||
Havana|Camila Cabello|2017|en||
Shallow|Lady Gaga、Bradley Cooper|2018|en|ost|電影:一個巨星的誕生
Sunflower|Post Malone、Swae Lee|2018|en|rap|
Someone You Loved|Lewis Capaldi|2018|en||
bad guy|Billie Eilish|2019|en|tiktok|
Blinding Lights|The Weeknd|2019|en|tiktok|
Levitating|Dua Lipa|2020|en|tiktok|
drivers license|Olivia Rodrigo|2021|en||
As It Was|Harry Styles|2022|en|tiktok|
Anti-Hero|Taylor Swift|2022|en||
Flowers|Miley Cyrus|2023|en|tiktok|
Espresso|Sabrina Carpenter|2024|en|tiktok|
Die With A Smile|Lady Gaga、Bruno Mars|2024|en|wed,tiktok|
Stand by Me|Ben E. King|1961|en|ost|電影:站在我這邊
What a Wonderful World|Louis Armstrong|1967|en||
My Way|Frank Sinatra|1969|en||
Let It Be|The Beatles|1970|en|rock|
Imagine|John Lennon|1971|en||
Take Me Home, Country Roads|John Denver|1971|en||
Don't Stop Me Now|Queen|1979|en|cheer,rock|
Every Breath You Take|The Police|1983|en|rock|
Total Eclipse of the Heart|Bonnie Tyler|1983|en||
Careless Whisper|George Michael|1984|en||
Wake Me Up Before You Go-Go|Wham!|1984|en||
Time After Time|Cyndi Lauper|1984|en||
I Want to Break Free|Queen|1984|en|rock|
Livin' on a Prayer|Bon Jovi|1986|en|rock|
Livin' la Vida Loca|Ricky Martin|1999|en||
Mambo No. 5|Lou Bega|1999|en||
In the End|Linkin Park|2000|en|rock|
Oops!... I Did It Again|Britney Spears|2000|en||
Lose Yourself|Eminem|2002|en|cheer,ost,rap|電影:街頭痞子
Boulevard of Broken Dreams|Green Day|2004|en|rock|
Hips Don't Lie|Shakira|2006|en||
Bleeding Love|Leona Lewis|2007|en||
Party Rock Anthem|LMFAO|2011|en|edm,rap|
Call Me Maybe|Carly Rae Jepsen|2012|en||
Let It Go|Idina Menzel|2013|en|anime|動畫電影:冰雪奇緣
Chandelier|Sia|2014|en||
Love Yourself|Justin Bieber|2015|en||
Cheap Thrills|Sia|2016|en||
Dance Monkey|Tones and I|2019|en|tiktok|
Old Town Road|Lil Nas X|2019|en|rap|
Señorita|Shawn Mendes、Camila Cabello|2019|en|tiktok|
Cruel Summer|Taylor Swift|2019|en||
Watermelon Sugar|Harry Styles|2020|en||
Stay|The Kid LAROI、Justin Bieber|2021|en|tiktok|
Beautiful Things|Benson Boone|2024|en|tiktok|
Birds of a Feather|Billie Eilish|2024|en|tiktok|
Golden|HUNTR/X|2025|en|anime,tiktok|動畫電影:KPop 獵魔女團
Soda Pop|Saja Boys|2025|en|anime,tiktok|動畫電影:KPop 獵魔女團
Ordinary|Alex Warren|2025|en|tiktok|
Something Just Like This|The Chainsmokers、Coldplay|2017|en|edm,rock|
Dancing With Your Ghost|Sasha Alex Sloan|2018|en||
We Don't Talk Anymore|Charlie Puth、Selena Gomez|2016|en||
Lemon Tree|Fool's Garden|1995|en|rock|
Big Big World|Emilia|1998|en||
Let Her Go|Passenger|2012|en||
Nothing's Gonna Change My Love for You|Glenn Medeiros|1987|en||
Heat Waves|Glass Animals|2020|en|rock,tiktok|
Love Me Like You Do|Ellie Goulding|2015|en|ost|電影:格雷的五十道陰影
Because of You|Kelly Clarkson|2004|en||
Apologize|Timbaland、OneRepublic|2007|en|rock|
Shape of My Heart|Backstreet Boys|2000|en||
Everybody (Backstreet's Back)/Everybody|Backstreet Boys|1997|en||
Un-Break My Heart/Unbreak My Heart|Toni Braxton|1996|en||
Because You Loved Me|Celine Dion|1996|en||
That's Why (You Go Away)/That's Why You Go Away|Michael Learns to Rock|1995|en||
Sleeping Child|Michael Learns to Rock|1993|en|lang-x|
Seasons in the Sun|Westlife|1999|en||
Uptown Girl|Westlife|2001|en||
Flying Without Wings|Westlife|1999|en||
Hey There Delilah|Plain White T's|2006|en|rock|
You Belong with Me|Taylor Swift|2008|en||
We Are Never Ever Getting Back Together|Taylor Swift|2012|en||
Lover|Taylor Swift|2019|en||
Fortnight|Taylor Swift、Post Malone|2024|en||
The Fate of Ophelia|Taylor Swift|2025|en||
Photograph|Ed Sheeran|2014|en||
Bad Habits|Ed Sheeran|2021|en||
7 rings|Ariana Grande|2019|en||
thank u, next|Ariana Grande|2018|en||
Locked Out of Heaven|Bruno Mars|2012|en||
When I Was Your Man|Bruno Mars|2013|en||
Grenade|Bruno Mars|2010|en||
Talking to the Moon|Bruno Mars|2010|en||
24K Magic|Bruno Mars|2016|en||
Payphone|Maroon 5|2012|en|rock|
Girls Like You|Maroon 5|2018|en|rock|
Memories|Maroon 5|2019|en|rock|
One Call Away|Charlie Puth|2015|en||
Demons|Imagine Dragons|2012|en|rock|
Thunder|Imagine Dragons|2017|en|rock|
Natural|Imagine Dragons|2018|en|lang-x,rock|
Bones|Imagine Dragons|2022|en|lang-x,rock|
Unstoppable|Sia|2016|en|cheer|
Titanium|David Guetta、Sia|2011|en|cheer,edm|
Easy On Me|Adele|2021|en||
Rather Be|Clean Bandit|2014|en|edm|
Treat You Better|Shawn Mendes|2016|en||
Stitches|Shawn Mendes|2015|en||
Don't Start Now|Dua Lipa|2019|en||
New Rules|Dua Lipa|2017|en||
Sign of the Times|Harry Styles|2017|en||
That Girl|Olly Murs|2016|en||
Troublemaker|Olly Murs|2012|en||
Life Goes On|Oliver Tree|2021|en||
blue|yung kai|2024|en||
back to friends|sombr|2024|en||
Greedy|Tate McRae|2023|en||
What I've Done|Linkin Park|2007|en|rock|
Hymn for the Weekend|Coldplay|2016|en|rock|
The Scientist|Coldplay|2002|en|rock|
Fix You|Coldplay|2005|en|cheer,rock|
A Sky Full of Stars|Coldplay|2014|en|rock|
Abracadabra|Lady Gaga|2025|en|tiktok|
That's So True|Gracie Abrams|2024|en||
lovely|Billie Eilish、Khalid|2018|en||
vampire|Olivia Rodrigo|2023|en||
good 4 u|Olivia Rodrigo|2021|en||
Let Me Love You|DJ Snake、Justin Bieber|2016|en|edm|
Don't Let Me Down|The Chainsmokers|2016|en|edm|
Alone|Alan Walker|2016|en|edm|
Mamma Mia|ABBA|1975|en||
Karma Chameleon|Culture Club|1983|en||
I Just Called to Say I Love You|Stevie Wonder|1984|en|ost|電影:紅衣女郎
We Are the World|USA for Africa|1985|en|cheer|
Endless Love|Diana Ross、Lionel Richie|1981|en|ost,wed|電影:Endless Love
Say You, Say Me|Lionel Richie|1985|en|ost|電影:飛越蘇聯
Greatest Love of All|Whitney Houston|1985|en|cheer|
The Day You Went Away|M2M|2000|en||
Pretty Boy|M2M|2000|en||
Back for Good|Take That|1995|en||
Don't Look Back in Anger|Oasis|1996|en|rock|
Creep|Radiohead|1992|en|rock|
Zombie|The Cranberries|1994|en|rock|
Torn|Natalie Imbruglia|1997|en||
Iris|Goo Goo Dolls|1998|en|ost,rock|電影:天使之城
Kiss Me|Sixpence None the Richer|1998|en|ost,rock|電影:麻雀變公主
Lucky|Jason Mraz、Colbie Caillat|2008|en|wed|
Hey, Soul Sister|Train|2009|en|rock|
Mr. Brightside|The Killers|2004|en|rock|
Somebody That I Used to Know|Gotye|2011|en||
Price Tag|Jessie J|2011|en||
Just Give Me a Reason|P!nk|2012|en||
Wrecking Ball|Miley Cyrus|2013|en||
Rude|MAGIC!|2013|en||
Shut Up and Dance|Walk the Moon|2014|en|rock|
Can't Stop the Feeling!|Justin Timberlake|2016|en|anime,ost|動畫電影:魔髮精靈
7 Years|Lukas Graham|2015|en||
Stressed Out|Twenty One Pilots|2015|en|rock|
This Is Me|Keala Settle|2017|en|cheer,ost|電影:大娛樂家
Before You Go|Lewis Capaldi|2019|en||
Save Your Tears|The Weeknd|2020|en||
Calm Down|Rema、Selena Gomez|2022|en|tiktok|
Kill Bill|SZA|2022|en|tiktok|
Please Please Please|Sabrina Carpenter|2024|en||
Lose Control|Teddy Swims|2023|en||
A Whole New World|Peabo Bryson、Regina Belle|1992|en|anime,wed|動畫電影:阿拉丁
Can You Feel the Love Tonight|Elton John|1994|en|anime|動畫電影:獅子王
Beauty and the Beast|Celine Dion、Peabo Bryson|1991|en|anime|動畫電影:美女與野獸
Your Idol|Saja Boys|2025|en|anime|動畫電影:KPop 獵魔女團
Gangsta's Paradise|Coolio|1995|en|rap|
U Can't Touch This|MC Hammer|1990|en|rap|
Ice Ice Baby|Vanilla Ice|1990|en|rap|
Without Me|Eminem|2002|en|rap|
Love the Way You Lie|Eminem、Rihanna|2010|en|rap|
Hey Ya!|OutKast|2003|en|rap|
Where Is the Love?|The Black Eyed Peas|2003|en|rap|
Empire State of Mind|Jay-Z、Alicia Keys|2009|en|rap|
God's Plan|Drake|2018|en|rap|
Hotline Bling|Drake|2015|en|rap|
Not Like Us|Kendrick Lamar|2024|en|rap|
Style|Taylor Swift|2014|en||
All Too Well|Taylor Swift|2012|en||
Delicate|Taylor Swift|2017|en|lang-x|
The Lazy Song|Bruno Mars|2011|en||
A Thousand Years|Christina Perri|2011|en|ost,wed|電影:暮光之城：破曉
Can't Take My Eyes Off You|Frankie Valli|1967|en||
Unchained Melody|The Righteous Brothers|1965|en|ost|電影:第六感生死戀
Wonderful Tonight|Eric Clapton|1977|en|wed|
Tears in Heaven|Eric Clapton|1992|en||
Bad Day|Daniel Powter|2005|en||
You're Beautiful|James Blunt|2005|en||
The A Team|Ed Sheeran|2011|en||
Lego House|Ed Sheeran|2011|en|lang-x|
Sing|Ed Sheeran|2014|en|lang-x|
Castle on the Hill|Ed Sheeran|2017|en|lang-x|
I Don't Care|Ed Sheeran、Justin Bieber|2019|en||
Shivers|Ed Sheeran|2021|en||
In My Place|Coldplay|2002|en|lang-x,rock|
Clocks|Coldplay|2002|en|rock|
Paradise|Coldplay|2011|en|rock|
Adventure of a Lifetime|Coldplay|2015|en|lang-x,rock|
My Universe|Coldplay、BTS|2021|en|rock|
Don't Stop 'Til You Get Enough|Michael Jackson|1979|en||
Bad|Michael Jackson|1987|en||
The Way You Make Me Feel|Michael Jackson|1987|en||
Man in the Mirror|Michael Jackson|1987|en|cheer|
Smooth Criminal|Michael Jackson|1987|en||
Black or White|Michael Jackson|1991|en||
Remember the Time|Michael Jackson|1991|en|lang-x|
Earth Song|Michael Jackson|1995|en||
You Are Not Alone|Michael Jackson|1995|en|lang-x|
We Don't Talk About Bruno|Encanto Cast|2021|en|anime|動畫電影:魔法滿屋
Stayin' Alive|Bee Gees|1977|en|ost|電影:週末夜狂熱
Flashdance... What a Feeling/What a Feeling|Irene Cara|1983|en|ost|電影:閃舞
Ghostbusters|Ray Parker Jr.|1984|en|lang-x,ost|電影:魔鬼剋星
Take My Breath Away|Berlin|1986|en|ost|電影:捍衛戰士
Danger Zone|Kenny Loggins|1986|en|ost|電影:捍衛戰士
(I've Had) The Time of My Life/The Time of My Life|Bill Medley、Jennifer Warnes|1987|en|ost|電影:熱舞17
Kiss from a Rose|Seal|1994|en|ost|電影:Batman Forever
I Don't Want to Miss a Thing|Aerosmith|1998|en|ost,rock,wed|電影:世界末日
Skyfall|Adele|2012|en|ost|電影:007：空降危機
Lost Stars|Adam Levine|2014|en|ost|電影:曼哈頓戀習曲
Warriors|Imagine Dragons|2014|en|game,rock|遊戲:英雄聯盟
Enemy|Imagine Dragons、JID|2021|en|game,rock|動畫:英雄聯盟：雙城之戰
We Are the Champions|Queen|1977|en|cheer,rock,sport|
Wavin' Flag|K'NAAN|2009|en|sport|
Seven Nation Army|The White Stripes|2003|en|sport|
Centuries|Fall Out Boy|2014|en|sport|
Whatever It Takes|Imagine Dragons|2017|en|cheer,lang-x,rock,sport|
Thunderstruck|AC/DC|1990|en|sport|
Song 2|Blur|1997|en|sport|
Sweet Caroline|Neil Diamond|1969|en|sport|
Go the Distance|Michael Bolton|1997|en|anime,lang-x|動畫電影:大力士
Get Lucky|Daft Punk、Pharrell Williams|2013|en|edm|
Lean On|Major Lazer、DJ Snake|2015|en|edm,party|
This Is What You Came For|Calvin Harris、Rihanna|2016|en|edm|
We Found Love|Rihanna、Calvin Harris|2011|en|edm|
Happier|Marshmello、Bastille|2018|en|edm|
Blue (Da Ba Dee)|Eiffel 65|1998|en|edm,party|
Sandstorm|Darude|1999|en|edm|
Slide|Goo Goo Dolls|1998|en|lang-x,rock|
Manchild|Sabrina Carpenter|2025|en||
Undressed|sombr|2025|en||
Messy|Lola Young|2024|en||
Anxiety|Doechii|2025|en|rap|
Good Luck, Babe!|Chappell Roan|2024|en||
Pink Pony Club|Chappell Roan|2020|en||
The Subway|Chappell Roan|2025|en||
End of Beginning|Djo|2022|en||
Die for You|The Weeknd|2016|en||
Less Than Zero|The Weeknd|2022|en||
Decode|Paramore|2008|en|lang-x,ost,rock|電影:暮光之城－無懼的愛
Misery Business|Paramore|2007|en|lang-x,rock|
The Only Exception|Paramore|2009|en|rock,wed|
Somewhere Only We Know|Keane|2004|en|rock|
Everybody's Changing|Keane|2004|en|rock|
Unwritten|Natasha Bedingfield|2004|en|cheer|
A Thousand Miles|Vanessa Carlton|2002|en||
You Get What You Give|New Radicals|1998|en|cheer|
How to Save a Life|The Fray|2005|en|rock|
Rhythm of the Rain|The Cascades|1962|en||
Tie a Yellow Ribbon Round the Ole Oak Tree|Tony Orlando & Dawn|1973|en||
Vincent|Don McLean|1971|en||
Starboy|The Weeknd|2016|en||
One Last Time|Ariana Grande|2014|en||
Diamonds|Rihanna|2012|en||
Circles|Post Malone|2019|en||
Golden Hour|JVKE|2022|en|crush|
Glimpse of Us|Joji|2022|en|sad|
Top of the World|Carpenters|1972|en||
Fly Me to the Moon|Frank Sinatra|1964|en||
Rewrite the Stars|Zac Efron、Zendaya|2017|en|ost|電影:大娛樂家
Royals|Lorde|2013|en||
Cheerleader|OMI|2015|en||
Tell Me|Wonder Girls|2007|kr||
Nobody|Wonder Girls|2008|kr||
Haru Haru/하루하루|BIGBANG|2008|kr||
Gee|少女時代|2009|kr||
Genie/소원을 말해봐|少女時代|2009|kr||
Sorry, Sorry/Sorry Sorry|Super Junior|2009|kr||
Mister/미스터|KARA|2009|kr||
Bo Peep Bo Peep|T-ara|2009|kr||
Good Day/좋은 날|IU|2010|kr||
Mr. Simple|Super Junior|2011|kr||
I Am the Best/내가 제일 잘 나가|2NE1|2011|kr||
Roly-Poly/롤리폴리|T-ara|2011|kr||
Gangnam Style/강남스타일|PSY|2012|kr|rap|
Fantastic Baby|BIGBANG|2012|kr||
Growl/으르렁|EXO|2013|kr||
Bang Bang Bang/뱅뱅뱅|BIGBANG|2015|kr||
TT|TWICE|2016|kr||
Cheer Up|TWICE|2016|kr||
Stay With Me|Chanyeol、Punch|2016|kr|ost|韓劇:孤單又燦爛的神－鬼怪
Always|Yoon Mi-rae|2016|kr|ost|韓劇:太陽的後裔
DNA|BTS|2017|kr||
As If It's Your Last/마지막처럼|BLACKPINK|2017|kr||
Red Flavor/빨간 맛|Red Velvet|2017|kr||
DDU-DU DDU-DU/뚜두뚜두|BLACKPINK|2018|kr||
Fake Love|BTS|2018|kr||
What Is Love?|TWICE|2018|kr||
Love Shot|EXO|2018|kr||
Boy With Luv/작은 것들을 위한 시|BTS|2019|kr||
Kill This Love|BLACKPINK|2019|kr||
Fancy|TWICE|2019|kr||
Psycho|Red Velvet|2019|kr||
Dynamite|BTS|2020|kr|tiktok|
How You Like That|BLACKPINK|2020|kr||
Butter|BTS|2021|kr|tiktok|
Celebrity|IU|2021|kr||
Next Level|aespa|2021|kr||
Pink Venom|BLACKPINK|2022|kr|tiktok|
Hype Boy|NewJeans|2022|kr|tiktok|
Ditto|NewJeans|2022|kr||
LOVE DIVE|IVE|2022|kr|tiktok|
ANTIFRAGILE|LE SSERAFIM|2022|kr|tiktok|
Super Shy|NewJeans|2023|kr|tiktok|
I AM|IVE|2023|kr|tiktok|
Seven|Jung Kook|2023|kr|tiktok|
Supernova|aespa|2024|kr|tiktok|
APT.|ROSÉ、Bruno Mars|2024|kr|tiktok|
Lies/거짓말|BIGBANG|2007|kr||
Abracadabra|Brown Eyed Girls|2009|kr||
Ring Ding Dong/링딩동|SHINee|2009|kr||
Bad Girl Good Girl|miss A|2010|kr||
Lucifer|SHINee|2010|kr||
Run Devil Run|少女時代|2010|kr||
Lonely|2NE1|2011|kr||
Bubble Pop!/Bubble Pop|HyunA|2011|kr||
Call Me Baby|EXO|2015|kr||
Lion Heart|少女時代|2015|kr||
Whistle/휘파람|BLACKPINK|2016|kr||
BOOMBAYAH/붐바야|BLACKPINK|2016|kr||
Very Nice/아주 NICE|SEVENTEEN|2016|kr||
Spring Day/봄날|BTS|2017|kr||
IDOL|BTS|2018|kr||
Love Scenario/사랑을 했다|iKON|2018|kr||
LALISA|LISA|2021|kr||
MONEY|LISA|2021|kr|tiktok|
On The Ground|ROSÉ|2021|kr||
ELEVEN|IVE|2021|kr||
TOMBOY|(G)I-DLE|2022|kr||
FEARLESS|LE SSERAFIM|2022|kr||
Attention|NewJeans|2022|kr||
OMG|NewJeans|2023|kr||
FLOWER/꽃|JISOO|2023|kr||
Queencard/퀸카|(G)I-DLE|2023|kr|tiktok|
Drama|aespa|2023|kr|tiktok|
Magnetic|ILLIT|2024|kr|tiktok|
Whiplash|aespa|2024|kr|tiktok|
Small girl|李泳知、D.O.|2024|kr||
SPOT!|ZICO、JENNIE|2024|kr|rap|
Cupid|FIFTY FIFTY|2023|kr|tiktok|
Lovesick Girls|BLACKPINK|2020|kr||
Feel Special|TWICE|2019|kr||
Bad Boy|BIGBANG|2012|kr||
Winter Ahead|V、朴孝信|2025|kr||
Who|Jimin|2024|kr||
like JENNIE|JENNIE|2025|kr|tiktok|
JUMP|BLACKPINK|2025|kr||
Heartbreaker|G-DRAGON|2009|kr|rap|
Crayon/크레용|G-DRAGON|2012|kr|rap|
Loser|BIGBANG|2015|kr||
Still Life/봄여름가을겨울|BIGBANG|2022|kr||
Into the New World/다시 만난 세계|少女時代|2007|kr||
Shut Down|BLACKPINK|2022|kr|tiktok|
Playing with Fire/불장난|BLACKPINK|2016|kr||
SOLO|JENNIE|2018|kr||
Nxde|(G)I-DLE|2022|kr||
Spicy|aespa|2023|kr||
After LIKE|IVE|2022|kr||
Kitsch|IVE|2023|kr||
How Sweet|NewJeans|2024|kr|tiktok|
God of Music/음악의 신|SEVENTEEN|2023|kr||
Super/손오공|SEVENTEEN|2023|kr||
Rockstar|LISA|2024|kr||
Standing Next to You|Jung Kook|2023|kr||
Love wins all|IU|2024|kr||
Blueming/블루밍|IU|2019|kr||
Through the Night/밤편지|IU|2017|kr||
Beautiful|Crush|2017|kr|ost|韓劇:孤單又燦爛的神－鬼怪
Every Day, Every Moment/모든 날, 모든 순간|Paul Kim|2018|kr|ost|韓劇:機智牢房生活
Start Over/시작|Gaho|2020|kr|ost|韓劇:梨泰院Class
Bonamana/미인아|Super Junior|2010|kr||
Gashina/가시나|SUNMI|2017|kr||
Mirotic/주문|東方神起|2008|kr||
Because I'm Stupid/내 머리가 나빠서|SS501|2009|kr|ost|韓劇:花樣男子
Love Like This|SS501|2009|kr||
MIC Drop|BTS|2017|kr|rap|
Permission to Dance|BTS|2021|kr||
Blood Sweat & Tears/피 땀 눈물|BTS|2016|kr||
Life Goes On|BTS|2020|kr||
Any Song/아무노래|ZICO|2020|kr|rap|
You Were Beautiful/예뻤어|DAY6|2017|kr|rock|
Welcome to the Show|DAY6|2024|kr|rock|
Fire/불타오르네/Burning Up (FIRE)|BTS|2016|kr||
I NEED U|BTS|2015|kr||
Save ME|BTS|2016|kr||
Dope/쩔어|BTS|2015|kr||
Forever Young|BLACKPINK|2018|kr||
Pretty Savage|BLACKPINK|2020|kr||
You&I/너랑 나|IU|2011|kr|lang-x|
Twenty-three/스물셋|IU|2015|kr|lang-x|
Palette/팔레트|IU|2017|kr||
BBIBBI/삐삐|IU|2018|kr||
eight/에잇|IU|2020|kr||
LILAC/라일락|IU|2021|kr||
Like OOH-AHH/OOH-AHH하게|TWICE|2015|kr||
Knock Knock|TWICE|2017|kr|lang-x|
Likey|TWICE|2017|kr||
Dance The Night Away|TWICE|2018|kr|lang-x|
YES or YES|TWICE|2018|kr||
I CAN'T STOP ME|TWICE|2020|kr||
Alcohol-Free|TWICE|2021|kr||
The Feels|TWICE|2021|kr||
Talk that Talk|TWICE|2022|kr||
Strategy|TWICE|2024|kr||
Tonight|BIGBANG|2011|kr|lang-x|
Blue|BIGBANG|2012|kr||
Bae Bae|BIGBANG|2015|kr|lang-x|
Everytime|Chen、Punch|2016|kr|ost|韓劇:太陽的後裔
I Will Go to You Like the First Snow/첫눈처럼 너에게 가겠다|Ailee|2017|kr|ost|韓劇:孤單又燦爛的神－鬼怪
Sweet Night|V|2020|kr|ost|韓劇:梨泰院Class
Love, Maybe/사랑인가 봐|MeloMance|2022|kr|ost|韓劇:社內相親
Round and Round|Heize|2017|kr|ost|韓劇:孤單又燦爛的神－鬼怪
Once Again|Mad Clown、Kim Na Young|2016|kr|ost|韓劇:太陽的後裔
Love You With All My Heart|Crush|2024|kr|ost|韓劇:淚之女王
Sudden Shower/소나기|ECLIPSE|2024|kr|ost|韓劇:背著善宰跑吧
Perhaps Love|J、Howl|2006|kr|ost|韓劇:宮
MAMA|EXO|2012|kr||
Wolf/늑대와 미녀|EXO|2013|kr||
Miracles in December/12월의 기적|EXO|2013|kr||
Overdose/중독|EXO|2014|kr||
Love Me Right|EXO|2015|kr||
Sing For You|EXO|2015|kr|lang-x|
Lucky One|EXO|2016|kr|lang-x|
Monster|EXO|2016|kr||
Lotto|EXO|2016|kr|lang-x|
Ko Ko Bop|EXO|2017|kr||
The Eve/전야|EXO|2017|kr||
Power|EXO|2017|kr|lang-x|
Universe|EXO|2017|kr|lang-x|
Tempo|EXO|2018|kr||
Obsession|EXO|2019|kr||
Don't Fight the Feeling|EXO|2021|kr|lang-x|
Cream Soda|EXO|2023|kr||
Adore U/아낀다|SEVENTEEN|2015|kr|lang-x|
Mansae/만세|SEVENTEEN|2015|kr|lang-x|
Pretty U/예쁘다|SEVENTEEN|2016|kr|lang-x|
Don't Wanna Cry/울고 싶지 않아|SEVENTEEN|2017|kr||
Clap/박수|SEVENTEEN|2017|kr|lang-x|
Thanks/고맙다|SEVENTEEN|2018|kr|lang-x|
Oh My!/어쩌나|SEVENTEEN|2018|kr|lang-x|
Home|SEVENTEEN|2019|kr|lang-x|
Fear/독|SEVENTEEN|2019|kr|lang-x|
Hit|SEVENTEEN|2019|kr|lang-x|
Left & Right|SEVENTEEN|2020|kr||
HOME;RUN|SEVENTEEN|2020|kr|lang-x|
Ready to Love|SEVENTEEN|2021|kr|lang-x|
Rock with you|SEVENTEEN|2021|kr||
HOT|SEVENTEEN|2022|kr||
_WORLD/WORLD|SEVENTEEN|2022|kr||
F*ck My Life|SEVENTEEN|2023|kr|lang-x|
MAESTRO|SEVENTEEN|2024|kr||
LOVE, MONEY, FAME|SEVENTEEN|2024|kr|lang-x|
THUNDER|SEVENTEEN|2025|kr|lang-x|
Black Mamba|aespa|2020|kr||
Savage|aespa|2021|kr||
Dreams Come True|aespa|2021|kr|lang-x|
Girls|aespa|2022|kr|lang-x|
Illusion/도깨비불|aespa|2022|kr|lang-x|
Hold On Tight|aespa|2023|kr|lang-x,ost|電影:俄羅斯方塊
Thirsty|aespa|2023|kr|lang-x|
Better Things|aespa|2023|kr|lang-x|
Armageddon|aespa|2024|kr||
Dirty Work|aespa|2025|kr|lang-x|
Rich Man|aespa|2025|kr||
3D|Jung Kook|2023|kr||
Still With You|Jung Kook|2020|kr||
My You|Jung Kook|2022|kr|lang-x|
Stay Alive|Jung Kook|2022|kr|lang-x|
Never Let Go|Jung Kook|2024|kr|lang-x|
Left and Right|Charlie Puth、Jung Kook|2022|kr||
Come Back to Me/와줘|SE7EN|2003|kr||
Passion/열정|SE7EN|2004|kr|lang-x|
I Know/난 알아요|SE7EN|2006|kr|lang-x|
La La La|SE7EN|2006|kr|lang-x|
Better Together|SE7EN|2010|kr|lang-x|
I'm Going Crazy|SE7EN|2010|kr|lang-x|
When I Can't Sing/내가 노래를 못해도|SE7EN|2012|kr|lang-x|
God's Menu/神메뉴|Stray Kids|2020|kr||
Back Door|Stray Kids|2020|kr||
Thunderous/소리꾼|Stray Kids|2021|kr|lang-x|
MANIAC|Stray Kids|2022|kr||
CASE 143|Stray Kids|2022|kr|lang-x|
S-Class/특|Stray Kids|2023|kr||
LALALALA/락|Stray Kids|2023|kr||
Chk Chk Boom|Stray Kids|2024|kr||
Walkin On Water|Stray Kids|2024|kr|lang-x|
Do It|Stray Kids|2025|kr||
Given-Taken|ENHYPEN|2020|kr||
FEVER|ENHYPEN|2021|kr||
Drunk-Dazed|ENHYPEN|2021|kr||
Polaroid Love|ENHYPEN|2022|kr||
Bite Me|ENHYPEN|2023|kr||
Sweet Venom|ENHYPEN|2023|kr|lang-x|
XO (Only If You Say Yes)|ENHYPEN|2024|kr||
CROWN/어느날 머리에서 뿔이 자랐다|TOMORROW X TOGETHER|2019|kr||
Blue Hour/5시 53분의 하늘에서 발견한 너와 나|TOMORROW X TOGETHER|2020|kr||
0X1=LOVESONG (I Know I Love You)|TOMORROW X TOGETHER|2021|kr||
LO$ER=LO♡ER/Loser Lover|TOMORROW X TOGETHER|2021|kr|lang-x|
Sugar Rush Ride|TOMORROW X TOGETHER|2023|kr||
Deja Vu|TOMORROW X TOGETHER|2024|kr||
Kick It/영웅|NCT 127|2020|kr||
Sticker|NCT 127|2021|kr|lang-x|
Cherry Bomb|NCT 127|2017|kr||
Hot Sauce/맛|NCT DREAM|2021|kr||
Hello Future|NCT DREAM|2021|kr||
Candy|NCT DREAM|2022|kr||
BOOM|NCT DREAM|2019|kr||
Get A Guitar|RIIZE|2023|kr||
Love 119|RIIZE|2024|kr||
Boom Boom Bass|RIIZE|2024|kr||
Siren|RIIZE|2024|kr||
Wonderland|ATEEZ|2019|kr||
Answer|ATEEZ|2020|kr||
BOUNCY (K-HOT CHILLI PEPPERS)|ATEEZ|2023|kr||
Crazy Form/미친 폼|ATEEZ|2023|kr||
Hug/포옹|東方神起|2004|kr||
Dream Girl|SHINee|2013|kr||
View|SHINee|2015|kr||
Don't Call Me|SHINee|2021|kr||
The Chaser/추격자|INFINITE|2012|kr||
Be Mine/내꺼하자|INFINITE|2011|kr||
Missing You/그리워하다|BTOB|2017|kr||
Shine/빛나리|PENTAGON|2018|kr||
Really Really|WINNER|2017|kr||
WANNABE|ITZY|2020|kr||
DALLA DALLA/달라달라|ITZY|2019|kr||
ICY|ITZY|2019|kr|lang-x|
Not Shy|ITZY|2020|kr||
LOCO|ITZY|2021|kr||
UNTOUCHABLE|ITZY|2024|kr|lang-x|
Mr. Chu|Apink|2014|kr||
NoNoNo|Apink|2013|kr||
LUV|Apink|2014|kr|lang-x|
I'm so sick/1도 없어|Apink|2018|kr||
Me Gustas Tu/오늘부터 우리는|GFRIEND|2015|kr||
Rough/시간을 달려서|GFRIEND|2016|kr||
Navillera/너 그리고 나|GFRIEND|2016|kr||
MAGO|GFRIEND|2020|kr||
FIESTA|IZ*ONE|2020|kr||
La Vie en Rose/라비앙로즈|IZ*ONE|2018|kr||
Violeta/비올레타|IZ*ONE|2019|kr||
Stereotype/색안경|STAYC|2021|kr||
ASAP|STAYC|2021|kr||
RUN2U|STAYC|2022|kr||
Teddy Bear|STAYC|2023|kr||
O.O|NMIXX|2022|kr||
DICE|NMIXX|2022|kr|lang-x|
Love Me Like This|NMIXX|2023|kr||
DASH|NMIXX|2024|kr|lang-x|
Super Lady|(G)I-DLE|2024|kr||
Wife|(G)I-DLE|2024|kr||
Fate/나는 아픈 건 딱 질색이니까|(G)I-DLE|2024|kr||
HEYA/해야|IVE|2024|kr|lang-x|
Baddie|IVE|2023|kr|lang-x|
REBEL HEART|IVE|2025|kr||
ATTITUDE|IVE|2025|kr||
UNFORGIVEN|LE SSERAFIM|2023|kr||
Eve, Psyche & the Bluebeard's wife|LE SSERAFIM|2023|kr||
Perfect Night|LE SSERAFIM|2023|kr||
EASY|LE SSERAFIM|2024|kr||
CRAZY|LE SSERAFIM|2024|kr||
HOT|LE SSERAFIM|2025|kr||
Cherish (My Love)|ILLIT|2024|kr||
Lucky Girl Syndrome|ILLIT|2024|kr||
Tick-Tack|ILLIT|2024|kr||
ETA|NewJeans|2023|kr||
Cool With You|NewJeans|2023|kr|lang-x|
Bubble Gum|NewJeans|2024|kr||
Supernatural|NewJeans|2024|kr|lang-x|
Russian Roulette/러시안 룰렛|Red Velvet|2016|kr||
Dumb Dumb|Red Velvet|2015|kr|lang-x|
Peek-A-Boo/피카부|Red Velvet|2017|kr||
Bad Boy|Red Velvet|2018|kr||
Feel My Rhythm|Red Velvet|2022|kr||
Cosmic|Red Velvet|2024|kr|lang-x|
Oh!|少女時代|2010|kr||
The Boys|少女時代|2011|kr||
I Got a Boy|少女時代|2013|kr||
FOREVER 1|少女時代|2022|kr||
Step|KARA|2011|kr||
I Do I Do|KARA|2024|kr|lang-x|
SUGAR FREE|T-ara|2014|kr||
Lovey-Dovey|T-ara|2012|kr||
Touch My Body|SISTAR|2014|kr||
Alone/나혼자|SISTAR|2012|kr||
SHAKE IT|SISTAR|2015|kr||
Sticky|KISS OF LIFE|2024|kr||
Midas Touch|KISS OF LIFE|2024|kr||
SHEESH|BABYMONSTER|2024|kr||
DRIP|BABYMONSTER|2024|kr||
BILLIONAIRE|BABYMONSTER|2024|kr||
Replay/누난 너무 예뻐|SHINee|2008|kr||
Sherlock/셜록|SHINee|2012|kr||
XOXZ|IVE|2025|kr|lang-x|
LATATA|(G)I-DLE|2018|kr||
Uh-Oh|(G)I-DLE|2019|kr|lang-x|
Klaxon|(G)I-DLE|2024|kr||
CEREMONY|Stray Kids|2025|kr||
Holssi/홀씨|IU|2024|kr|lang-x|
Like Crazy|Jimin|2023|kr||
Mantra|JENNIE|2024|kr||
Untitled, 2014|G-DRAGON|2017|kr|sad|
POWER|G-DRAGON|2024|kr||
HOME SWEET HOME|G-DRAGON|2024|kr||
Gentleman|PSY|2013|kr|party|
Rollin'/롤린|Brave Girls|2017|kr|party|
Nonstop/살짝 설렜어|OH MY GIRL|2020|kr||
Time of Our Life/한 페이지가 될 수 있게|DAY6|2019|kr|grad,rock|
HAPPY|DAY6|2024|kr|rock|
Up & Down/위아래|EXID|2014|kr|party|
Very Very Very/너무너무너무|I.O.I|2016|kr||
Love Lee|AKMU|2023|kr||
How can I love the heartbreak, you're the one I love/어떻게 이별까지 사랑하겠어, 널 사랑하는 거지|AKMU|2019|kr|sad|
10 Minutes|Lee Hyori|2003|kr||
U-Go-Girl|Lee Hyori|2008|kr||
Way Back Home/웨이백홈|SHAUN|2018|kr||
I|Taeyeon|2015|kr||
Rain|Taeyeon|2016|kr|sad|
11:11|Taeyeon|2016|kr|sad|
Fine|Taeyeon|2017|kr|sad|
Four Seasons/사계|Taeyeon|2019|kr||
Weekend|Taeyeon|2021|kr||
INVU|Taeyeon|2022|kr||
Deja Vu|ATEEZ|2021|kr|lang-x|
Say My Name|ATEEZ|2019|kr|lang-x|
Guerrilla|ATEEZ|2022|kr|lang-x|
HALAZIA|ATEEZ|2022|kr|lang-x|
WORK|ATEEZ|2024|kr||
Ice on My Teeth|ATEEZ|2024|kr||
Lemon Drop|ATEEZ|2025|kr|lang-x|
Tamed-Dashed|ENHYPEN|2021|kr||
Future Perfect (Pass the MIC)|ENHYPEN|2022|kr|lang-x|
Sacrifice (Eat Me Up)|ENHYPEN|2023|kr|lang-x|
No Doubt|ENHYPEN|2024|kr||
Bad Desire (With or Without You)|ENHYPEN|2025|kr||
But I Like You/돌아버리겠다|BOYNEXTDOOR|2023|kr|lang-x|
Earth, Wind & Fire|BOYNEXTDOOR|2024|kr||
Nice Guy|BOYNEXTDOOR|2024|kr||
IF I SAY, I LOVE YOU/오늘만 I LOVE YOU|BOYNEXTDOOR|2025|kr||
I Feel Good|BOYNEXTDOOR|2025|kr||
Hollywood Action|BOYNEXTDOOR|2025|kr|lang-x|
The Chase|Hearts2Hearts|2025|kr||
STYLE|Hearts2Hearts|2025|kr||
FOCUS|Hearts2Hearts|2025|kr||
RUDE!|Hearts2Hearts|2026|kr||
Lemon Tang|Hearts2Hearts|2026|kr|lang-x|
I DO ME|KiiiKiii|2025|kr||
DANCING ALONE|KiiiKiii|2025|kr||
404 (New Era)|KiiiKiii|2026|kr||
INCEPTION|ATEEZ|2020|kr||
Fireworks (I'm The One)/불놀이야|ATEEZ|2021|kr||
Blessed-Cursed|ENHYPEN|2022|kr|lang-x|
Brought The Heat Back|ENHYPEN|2024|kr|lang-x|
One and Only|BOYNEXTDOOR|2023|kr|lang-x|
But Sometimes/뭣 같아|BOYNEXTDOOR|2023|kr|lang-x|
BTG|KiiiKiii|2025|kr|lang-x|
上を向いて歩こう|坂本九|1961|jp|cheer|
Plastic Love|竹内まりや|1984|jp||
紅|X JAPAN|1989|jp|rock|
ラブ・ストーリーは突然に|小田和正|1991|jp|ost|日劇:東京愛情故事
負けないで|ZARD|1993|jp|cheer,rock|
LOVE LOVE LOVE|DREAMS COME TRUE|1995|jp||
残酷な天使のテーゼ|高橋洋子|1995|jp|anime|動畫:新世紀福音戰士
チェリー|スピッツ|1996|jp|rock|
LA・LA・LA LOVE SONG|久保田利伸|1996|jp|ost|日劇:長假
CAN YOU CELEBRATE?/Can You Celebrate|安室奈美恵|1997|jp|ost,wed|日劇:バージンロード
長い間|Kiroro|1998|jp||
Automatic|宇多田ヒカル|1998|jp||
First Love|宇多田ヒカル|1999|jp|ost|日劇:魔女的條件
丸の内サディスティック/Marunouchi Sadistic|椎名林檎|1999|jp||
SEASONS|浜崎あゆみ|2000|jp||
涙そうそう|夏川りみ|2001|jp|ost|電影:淚光閃閃
雪の華|中島美嘉|2003|jp||
さくらんぼ|大塚愛|2003|jp||
瞳をとじて|平井堅|2004|jp|ost|電影:在世界的中心呼喊愛
Love so sweet|嵐|2007|jp|ost|日劇:花より男子2
Happiness|嵐|2007|jp||
キセキ|GReeeeN|2008|jp|ost|日劇:ROOKIES
ありがとう|いきものがかり|2010|jp|ost|日劇:ゲゲゲの女房
前前前世|RADWIMPS|2016|jp|anime,rock|動畫電影:你的名字。
Lemon|米津玄師|2018|jp|ost|日劇:Unnatural
マリーゴールド|あいみょん|2018|jp||
夜に駆ける|YOASOBI|2019|jp|tiktok|
紅蓮華|LiSA|2019|jp|anime,cheer|動畫:鬼滅之刃
Pretender|Official髭男dism|2019|jp|ost,rock|電影:信用詐欺師JP
白日|King Gnu|2019|jp|ost,rock|日劇:イノセンス 冤罪弁護士
炎|LiSA|2020|jp|anime|動畫電影:鬼滅之刃 無限列車篇
うっせぇわ|Ado|2020|jp||
ドライフラワー|優里|2020|jp||
死ぬのがいいわ|藤井風|2020|jp||
KICK BACK|米津玄師|2022|jp|anime|動畫:鏈鋸人
新時代|Ado|2022|jp|anime|動畫電影:航海王劇場版：紅髮歌姬
Subtitle|Official髭男dism|2022|jp|ost,rock|日劇:silent
残響散歌|Aimer|2022|jp|anime|動畫:鬼滅之刃 遊郭篇
アイドル/Idol|YOASOBI|2023|jp|anime,tiktok|動畫:我推的孩子
Bling-Bang-Bang-Born|Creepy Nuts|2024|jp|anime,rap,tiktok|動畫:肌肉魔法使
島唄|THE BOOM|1992|jp|lang-x,rock|
Tomorrow never knows|Mr.Children|1994|jp|ost,rock|日劇:若者のすべて
春よ、来い|松任谷由実|1994|jp|ost|日劇:春よ、来い
硝子の少年|KinKi Kids|1997|jp||
未来へ|Kiroro|1998|jp||
Butter-Fly|和田光司|1999|jp|anime|動畫:數碼寶貝
Everything|MISIA|2000|jp|ost|日劇:大和拜金女
TSUNAMI|サザンオールスターズ|2000|jp|rock|
天体観測|BUMP OF CHICKEN|2001|jp|rock|
ultra soul|B'z|2001|jp|cheer,rock|
世界に一つだけの花|SMAP|2003|jp|cheer,ost|日劇:僕の生きる道
栄光の架橋|ゆず|2004|jp|cheer|
粉雪|レミオロメン|2005|jp|ost,rock|日劇:一公升的眼淚
Story|AI|2005|jp||
HANABI|Mr.Children|2008|jp|ost,rock|日劇:Code Blue
紅蓮の弓矢|Linked Horizon|2013|jp|anime|動畫:進擊的巨人
unravel|TK from 凛として時雨|2014|jp|anime,rock|動畫:東京喰種
恋|星野源|2016|jp|ost|日劇:月薪嬌妻
打上花火|DAOKO、米津玄師|2017|jp|anime|動畫電影:煙花
青と夏|Mrs. GREEN APPLE|2018|jp|rock|
ただ君に晴れ|ヨルシカ|2018|jp||
群青|YOASOBI|2020|jp|cheer|
怪物|YOASOBI|2021|jp|anime|動畫:BEASTARS
Habit|SEKAI NO OWARI|2022|jp|rock|
ミックスナッツ|Official髭男dism|2022|jp|anime,rock|動畫:SPY×FAMILY 間諜家家酒
唱|Ado|2023|jp||
晩餐歌|tuki.|2023|jp||
ケセラセラ|Mrs. GREEN APPLE|2023|jp|rock|
ライラック|Mrs. GREEN APPLE|2024|jp|anime,rock|動畫:忘卻Battery
青のすみか|キタニタツヤ|2023|jp|anime|動畫:咒術迴戰
SPECIALZ|King Gnu|2023|jp|anime,rock|動畫:咒術迴戰
なんでもないや|RADWIMPS|2016|jp|anime,rock|動畫電影:你的名字。
すずめ|RADWIMPS、十明|2022|jp|anime,rock|動畫電影:鈴芽之旅
勇者|YOASOBI|2023|jp|anime|動畫:葬送的芙莉蓮
宿命|Official髭男dism|2019|jp|rock|
I LOVE...|Official髭男dism|2020|jp|rock|
カメレオン|King Gnu|2022|jp|lang-x,ost,rock|日劇:ミステリと言う勿れ
飛行艇|King Gnu|2019|jp|lang-x,rock|
怪獣の花唄|Vaundy|2020|jp||
猫|DISH//|2017|jp||
カタオモイ|Aimer|2016|jp||
小さな恋のうた|MONGOL800|2001|jp|rock|
世界が終るまでは…/世界が終るまでは|WANDS|1994|jp|anime,rock|動畫:灌籃高手
君が好きだと叫びたい|BAAD|1993|jp|anime,rock|動畫:灌籃高手
CHA-LA HEAD-CHA-LA|影山ヒロノブ|1989|jp|anime|動畫:七龍珠Z
ウィーアー!/ウィーアー|きただにひろし|1999|jp|anime|動畫:航海王
ブルーバード|いきものがかり|2008|jp|anime|動畫:火影忍者疾風傳
God knows...|平野綾|2006|jp|anime|動畫:涼宮春日的憂鬱
ひまわりの約束|秦基博|2014|jp||
糸|中島みゆき|1992|jp|wed|
時代|中島みゆき|1975|jp||
川の流れのように|美空ひばり|1989|jp||
北国の春|千昌夫|1977|jp||
昴|谷村新司|1980|jp||
津軽海峡・冬景色|石川さゆり|1977|jp||
恋するフォーチュンクッキー|AKB48|2013|jp||
ヘビーローテーション|AKB48|2010|jp||
さよーならまたいつか!|米津玄師|2024|jp||
366日|HY|2008|jp||
ハナミズキ|一青窈|2004|jp||
桜坂|福山雅治|2000|jp||
桜|コブクロ|2005|jp||
さくら(独唱)/さくら|森山直太朗|2003|jp||
Time goes by|Every Little Thing|1998|jp|ost|日劇:甘い結婚
世界中の誰よりきっと|中山美穂、WANDS|1992|jp|rock|
夜空ノムコウ|SMAP|1998|jp||
らいおんハート|SMAP|2000|jp||
さんぽ|井上あずみ|1988|jp|anime|動畫電影:龍貓
となりのトトロ|井上あずみ|1988|jp|anime|動畫電影:龍貓
君をのせて|井上あずみ|1986|jp|anime|動畫電影:天空之城
いつも何度でも|木村弓|2001|jp|anime|動畫電影:神隱少女
運命のルーレット廻して|ZARD|1998|jp|anime,rock|動畫:名偵探柯南
心臓を捧げよ!|Linked Horizon|2017|jp|anime|動畫:進擊的巨人
again|YUI|2009|jp|anime|動畫:鋼之鍊金術師 FULLMETAL ALCHEMIST
メリッサ|ポルノグラフィティ|2003|jp|anime|動畫:鋼之鍊金術師
めざせポケモンマスター|松本梨香|1997|jp|anime|動畫:精靈寶可夢
喜劇|星野源|2022|jp|anime,lang-x|動畫:SPY×FAMILY 間諜家家酒
魂のルフラン|高橋洋子|1997|jp|anime|動畫電影:新世紀福音戰士劇場版
崖の上のポニョ|藤岡藤巻と大橋のぞみ|2007|jp|anime|動畫電影:崖上的波妞
カントリー・ロード|本名陽子|1995|jp|anime|動畫電影:心之谷
もののけ姫|米良美一|1997|jp|anime|動畫電影:魔法公主
ルージュの伝言|荒井由実|1975|jp|anime|動畫電影:魔女宅急便
やさしさに包まれたなら|荒井由実|1974|jp|anime|動畫電影:魔女宅急便
絆ノ奇跡|MAN WITH A MISSION、milet|2023|jp|anime|動畫:鬼滅之刃 刀匠村篇
花になって|緑黄色社会|2023|jp|anime|動畫:藥師少女的獨語
crossing field|LiSA|2012|jp|anime|動畫:刀劍神域
change the world|V6|2000|jp|anime|動畫:犬夜叉
ピースサイン|米津玄師|2017|jp|anime|動畫:我的英雄學院
SAY YES|CHAGE and ASKA|1991|jp|ost|日劇:101次求婚
Can You Keep A Secret?|宇多田ヒカル|2001|jp|lang-x,ost|日劇:HERO
Prisoner Of Love|宇多田ヒカル|2008|jp|ost|日劇:Last Friends
自由の翼|Linked Horizon|2013|jp|anime,lang-x|動畫:進擊的巨人
リライト|ASIAN KUNG-FU GENERATION|2004|jp|anime|動畫:鋼之鍊金術師
Ready Steady Go|L'Arc~en~Ciel|2004|jp|anime|動畫:鋼之鍊金術師
ペガサス幻想|MAKE-UP|1986|jp|anime|動畫:聖鬥士星矢
Get Wild|TM NETWORK|1987|jp|anime|動畫:城市獵人
微笑みの爆弾|馬渡松子|1992|jp|anime|動畫:幽遊白書
光|宇多田ヒカル|2002|jp|game|遊戲:王國之心
secret base ~君がくれたもの~|ZONE|2001|jp||
TRAIN-TRAIN|THE BLUE HEARTS|1988|jp|lang-x,rock|
リンダリンダ|THE BLUE HEARTS|1987|jp|rock|
たぶん|YOASOBI|2020|jp||
アイネクライネ|米津玄師|2014|jp||
感電|米津玄師|2020|jp|ost|日劇:MIU404
地球儀|米津玄師|2023|jp|anime|動畫電影:蒼鷺與少年
怪獣|サカナクション|2025|jp|anime,rock|動畫:地。－關於地球的運動－
新宝島|サカナクション|2015|jp|ost,rock|電影:爆漫王。
踊り子|Vaundy|2021|jp||
幾億光年|Omoinotake|2024|jp|ost|日劇:Eye Love You
One more time, One more chance|山崎まさよし|1997|jp|anime|動畫電影:秒速五公分
馬と鹿|米津玄師|2019|jp|lang-x,ost|日劇:No Side Game
IRIS OUT|米津玄師|2025|jp|anime|動畫電影:鏈鋸人 蕾潔篇
裸の心|あいみょん|2020|jp||
きらり|藤井風|2021|jp||
One Last Kiss|宇多田ヒカル|2021|jp|anime|動畫電影:新世紀福音戰士新劇場版：終
ロビンソン|スピッツ|1995|jp|rock|
Choo Choo TRAIN|EXILE|2003|jp||
ハルジオン/Halzion|YOASOBI|2020|jp|lang-x|
三原色/Sangenshoku|YOASOBI|2021|jp||
優しい彗星/Comet|YOASOBI|2021|jp|anime,lang-x|動畫:BEASTARS
あの夢をなぞって/Ano Yume wo Nazotte|YOASOBI|2020|jp||
UNDEAD|YOASOBI|2024|jp|anime,lang-x|
半斤八兩|許冠傑|1976|yue||
浪子心聲|許冠傑|1976|yue||
小李飛刀|羅文|1978|yue|ost|港劇:小李飛刀
獅子山下|羅文|1979|yue|cheer,ost|港劇:獅子山下
上海灘|葉麗儀|1980|yue|ost|港劇:上海灘
風繼續吹|張國榮|1983|yue||
偏偏喜歡你|陳百強|1983|yue||
Monica|張國榮|1984|yue||
愛在深秋|譚詠麟|1984|yue||
霧之戀|譚詠麟|1984|yue||
今宵多珍重|陳百強|1984|yue||
順流逆流|徐小鳳|1985|yue||
遙遠的她|張學友|1985|yue||
情已逝|張學友|1985|yue||
似水流年|梅艷芳|1985|yue|ost|電影:似水流年
壞女孩|梅艷芳|1985|yue||
誰能明白我|林子祥|1985|yue||
當年情|張國榮|1986|yue|ost|電影:英雄本色
共同渡過|張國榮|1987|yue|lang-x|
倩女幽魂|張國榮|1987|yue|ost|電影:倩女幽魂
胭脂扣|梅艷芳|1987|yue|ost|電影:胭脂扣
敢愛敢做|林子祥|1987|yue||
沉默是金|張國榮、許冠傑|1988|yue||
喜歡你|Beyond|1988|yue|rock|
冷雨夜|Beyond|1988|yue|rock|
大地|Beyond|1988|yue|rock|
水中花|譚詠麟|1988|yue||
飄雪|陳慧嫻|1988|yue||
真的愛你|Beyond|1989|yue|rock|
千千闕歌|陳慧嫻|1989|yue||
夕陽之歌|梅艷芳|1989|yue||
一生何求|陳百強|1989|yue|ost|港劇:義不容情
光輝歲月|Beyond|1990|yue|cheer,ktv,ktv100,rock|
灰色軌跡|Beyond|1990|yue|rock|
李香蘭|張學友|1990|yue||
失戀|草蜢|1990|yue||
焚心以火|葉蒨文|1990|yue||
一生中最愛|譚詠麟|1991|yue||
追|張國榮|1995|yue|ost|電影:金枝玉葉
不再猶豫|Beyond|1991|yue|rock|
一起走過的日子|劉德華|1991|yue||
男兒當自強|林子祥|1991|yue|cheer,ost|電影:黃飛鴻
難得有情人|關淑怡|1991|yue||
分手總要在雨天|張學友|1992|yue||
真我的風采|劉德華|1992|yue||
長夜多浪漫|劉德華|1992|yue||
我來自北京|黎明|1992|yue||
我的親愛|黎明|1992|yue||
容易受傷的女人|王菲|1992|yue||
最愛|周慧敏|1992|yue||
海闊天空|Beyond|1993|yue|cheer,ktv,ktv100,rock|
情人|Beyond|1993|yue|rock|
情深說話未曾講|黎明|1993|yue||
夢中人|王菲|1993|yue||
講不出再見|譚詠麟|1994|yue|ktv,ktv100|
有心人|張國榮|1996|yue||
再見二丁目|楊千嬅|1997|yue||
約定|王菲|1997|yue||
暗湧|王菲|1997|yue||
眉飛色舞|鄭秀文|2000|zh||
謝謝你的愛1999|謝霆鋒|1999|yue||
我|張國榮|2000|yue||
少女的祈禱|楊千嬅|2000|yue||
花花宇宙|陳慧琳|2000|yue||
活著VIVA|謝霆鋒|2000|yue||
短髮|梁詠琪|1997|zh||
單車|陳奕迅|2001|yue||
Shall We Talk|陳奕迅|2001|yue||
終身美麗|鄭秀文|2001|yue||
人來人往|陳奕迅|2002|yue||
戀愛大過天|Twins|2002|yue||
野孩子|楊千嬅|2002|yue||
明年今日|陳奕迅|2003|yue||
歲月如歌|陳奕迅|2003|yue||
下一站天后|Twins|2003|yue||
我的驕傲|容祖兒|2003|yue||
無賴|鄭中基|2004|yue|tiktok|
浮誇|陳奕迅|2005|yue|ktv,ktv100|
葡萄成熟時|陳奕迅|2005|yue||
好人|側田|2005|yue||
富士山下|陳奕迅|2006|yue|ktv,ktv100|
最佳損友|陳奕迅|2006|yue||
小小|容祖兒|2007|yue||
櫻花樹下|張敬軒|2008|yue||
陀飛輪|陳奕迅|2009|yue||
苦瓜|陳奕迅|2011|yue||
好心分手|盧巧音|2002|yue||
囍帖街/喜帖街|謝安琪|2008|yue|ktv,ktv100|
七友|梁漢文|2002|yue||
你瞞我瞞|陳柏宇|2009|yue|tiktok|
一人有一個夢想|黎瑞恩|1993|yue||
誰明浪子心|王傑|1989|yue||
每天愛你多一些|張學友|1991|yue||
鐵血丹心|羅文、甄妮|1983|yue|ost|港劇:射鵰英雄傳
萬水千山總是情|汪明荃|1982|yue|ost|港劇:萬水千山總是情
天蠶變|關正傑|1979|yue|ost|港劇:天蠶變
楚留香|鄭少秋|1979|yue|ost|港劇:楚留香
一生所愛|盧冠廷|1995|yue|ost|電影:大話西遊
記事本|陳慧琳|1998|zh||
必殺技|古巨基|2004|yue||
相依為命|陳小春|2003|yue||
處處吻|楊千嬅|2004|yue|tiktok|
餓狼傳說|張學友|1994|yue||
相思風雨中|張學友、湯寶如|1993|yue||
暗裡著迷|劉德華|1994|yue||
漫步人生路|鄧麗君|1983|yue||
為你鍾情|張國榮|1985|yue||
有誰共鳴|張國榮|1986|yue||
無心睡眠|張國榮|1987|yue|lang-x|
拒絕再玩|張國榮|1987|yue||
風再起時|張國榮|1989|yue||
歲月無聲|Beyond|1989|yue|lang-x,rock|
誰伴我闖蕩|Beyond|1990|yue|rock|
Amani|Beyond|1991|yue|rock|
長城|Beyond|1992|yue|lang-x,rock|
滄海一聲笑|許冠傑|1990|yue|ost|電影:笑傲江湖
萬里長城永不倒|葉振棠|1981|yue|ost|港劇:大俠霍元甲
黎明不要來|葉蒨文|1987|yue|ost|電影:倩女幽魂
無間道|劉德華、梁朝偉|2002|yue|ost|電影:無間道
友情歲月|鄭伊健|1996|yue|ost|電影:古惑仔之人在江湖
兩忘煙水裡|關正傑|1982|yue|ost|港劇:天龍八部
大地恩情|關正傑|1980|yue|ost|港劇:大地恩情
天若有情|袁鳳瑛|1990|yue|ost|電影:天若有情
不如不見|陳奕迅|2006|yue||
夕陽無限好|陳奕迅|2005|yue||
落花流水|陳奕迅|2006|yue||
只想一生跟你走/祇想一生跟你走/袛想一生跟你走|張學友|1993|yue||
夏日傾情|黎明|1993|yue||
小城大事|楊千嬅|2004|yue||
愛與誠|古巨基|2004|yue||
鍾無艷|謝安琪|2007|yue||
年度之歌|謝安琪|2009|yue||
命硬|側田|2005|yue||
奇洛李維斯回信|薛凱琪|2004|yue||
就算世界無童話|衛蘭|2008|yue||
愛不疚|林峯|2008|yue|ost|港劇:家好月圓
吳哥窟|吳雨霏|2011|yue||
好心好報|方力申|2003|yue||
紅綠燈|鄭融|2006|yue||
我的宣言|周柏豪|2013|yue|wed|
現代愛情故事|張智霖、許秋怡|1991|yue||
女神|鄭欣宜|2016|yue||
酷愛|張敬軒|2007|yue||
無盡|Supper Moment|2013|yue||
哪裡只得我共你|Dear Jane|2016|yue||
到底發生過什麼事|Dear Jane|2022|yue||
下一位前度|林家謙|2019|yue||
一人之境|林家謙|2020|yue||
蒙著嘴說愛你|姜濤|2020|yue||
Warrior|MIRROR|2021|yue||
A.I.N.Y./AINY|鄧紫棋|2009|zh||
記憶棉|張天賦|2021|yue|sad|
老派約會之必要|張天賦|2022|yue||
世一|張天賦|2023|yue||
抽|張天賦|2023|yue|lang-x|
失憶蝴蝶|陳奕迅|2013|yue|ktv,lang-x,sad|
沙龍|陳奕迅|2009|yue|ktv|
今日|陳奕迅|1999|yue|ktv|
一絲不掛|陳奕迅|2010|yue|ktv,sad|
十指緊扣|張智霖|2000|yue|ktv|
春夏秋冬|張國榮|1999|yue|ktv|
祝福|葉蒨文|1988|yue|ktv|
晚風|葉蒨文|1987|yue|ktv|
無條件|陳奕迅|2015|yue||
友共情|古巨基|1998|yue||
傻女|陳慧嫻|1988|yue|sad|
漣漪|陳百強|1985|yue||
可惜我是水瓶座|楊千嬅|2002|yue|sad|
笑看風雲|鄭少秋|1994|yue|ost|港劇:笑看風雲
愛情陷阱|譚詠麟|1985|yue||
餘震|張敬軒|2006|yue|lang-x,sad|
披星戴月|張敬軒|2009|yue|lang-x|
春秋|張敬軒|2010|yue||
隱形遊樂場|張敬軒|2023|yue||
青春常駐|張敬軒|2014|yue||
俏郎君|張敬軒|2021|yue||
La Vie en Rose|Édith Piaf|1947|ot||
La Bamba|Ritchie Valens|1958|ot||
Non, je ne regrette rien|Édith Piaf|1960|ot||
Les Champs-Élysées|Joe Dassin|1969|ot||
Moskau|Dschinghis Khan|1979|ot||
99 Luftballons|Nena|1983|ot||
Bamboléo|Gipsy Kings|1987|ot||
Lambada|Kaoma|1989|ot||
Macarena|Los del Río|1995|ot||
Con te partirò|Andrea Bocelli|1995|ot||
Pour que tu m'aimes encore|Céline Dion|1995|ot||
Ameno|Era|1996|ot||
Du hast|Rammstein|1997|ot||
Şımarık|Tarkan|1997|ot||
Tunak Tunak Tun|Daler Mehndi|1998|ot||
La Copa de la Vida|Ricky Martin|1998|ot|cheer|
Aserejé|Las Ketchup|2002|ot||
Dragostea Din Tei|O-Zone|2004|ot||
Gasolina|Daddy Yankee|2004|ot||
La Camisa Negra|Juanes|2004|ot||
La Tortura|Shakira|2005|ot||
Jai Ho|A. R. Rahman|2008|ot||
Alors on danse|Stromae|2010|ot||
Danza Kuduro|Don Omar|2010|ot||
Ai Se Eu Te Pego|Michel Teló|2011|ot||
Papaoutai|Stromae|2013|ot||
Dernière danse|Indila|2013|ot||
Bailando|Enrique Iglesias|2014|ot||
Despacito|Luis Fonsi、Daddy Yankee|2017|ot||
Mi Gente|J Balvin、Willy William|2017|ot||
Mas Que Nada|Sérgio Mendes|1966|ot||
學著愛|周興哲|2014|zh|lang-x|
Let It Go|周興哲|2016|zh|lang-x|
想回到那一天|周興哲|2016|zh|lang-x,ost|陸劇:奇妙的時光之旅
至少我還記得|周興哲|2019|zh|lang-x|
終於了解自由|周興哲|2019|zh||
想念你想我|周興哲|2024|zh||
不完整的人|周興哲|2024|zh||
摯友|周興哲|2023|zh||
不喜歡沒有你的地方|周興哲|2023|zh|ktv|
一光年|5566|2002|zh|lang-x|
無所謂|5566|2002|zh|ost|偶像劇:MVP情人
挑撥|5566|2002|zh|lang-x,ost|偶像劇:MVP情人
怎樣|5566|2002|zh|lang-x,ost|偶像劇:MVP情人
摯愛/Boyfriend|5566|2004|zh||
守候|5566|2004|zh||
好久不見|5566|2005|zh||
讓我想一想|陳綺貞|1998|zh||
小步舞曲|陳綺貞|2002|zh|lang-x|
躺在你的衣櫃|陳綺貞|2002|zh||
吉他手|陳綺貞|2002|zh|lang-x|
華麗的冒險|陳綺貞|2005|zh|lang-x|
太多|陳綺貞|2005|zh||
太陽|陳綺貞|2009|zh||
失敗者的飛翔|陳綺貞|2008|zh||
下個星期去英國|陳綺貞|2009|zh|lang-x|
台北某個地方|陳綺貞|2018|zh|lang-x|
殘缺的彩虹|陳綺貞|2018|zh|lang-x|
離開我的依賴|王艷薇|2020|zh|ktv|
甲乙丙丁/甲乙丙丁Strangers|李佳薇|2026|zh||
海嶼你|馬也_Crabbit、Cole先生|2022|zh|ktv|
跳樓機|LBI利比|2025|zh|tiktok,ktv|
愛你但說不出口|Karencici|2024|zh||
一夜一夜一夜|盧廣仲|2025|zh||
像晴天像雨天|汪蘇瀧|2025|zh|ost,tiktok,ktv|陸劇:難哄
不愛就不愛|艾薇|2024|zh|ktv|
看著我的眼睛說|張遠|2025|zh|tiktok,ktv|
在加納共和國離婚|菲道爾、DIOR 大穎|2023|zh|tiktok,ktv|
推開世界的門|楊乃文|2016|zh||
蘇州河|薛凱琪|2009|zh||
匿名的好友|楊丞琳|2009|zh||
原來|林俊傑|2006|zh||
是我不夠好|李毓芬|2016|zh||
寂寞沙洲冷|周傳雄|2005|zh||
水星記|郭頂|2016|zh||
你的眼睛|熊天平、許茹芸|1997|zh||
手心的薔薇|林俊傑、鄧紫棋|2014|zh||
世界贈予我的|王菲|2025|zh|tiktok|
願與愁|林俊傑|2023|zh||
夢一場|那英|1999|zh||
如果的事|范瑋琪、張韶涵|2005|zh||
當時的月亮|王菲|1999|zh||
愛情怎麼了嗎|盧廣仲|2019|zh||
嫉妒|陳綺貞|1998|zh||
聲音的隱喻|徐佳瑩|2026|zh||
有些|顏人中|2019|zh||
繁華攏是夢|陳美鳳|1997|tw||
茫茫到深更|施文彬|1995|tw||
雪中紅|張秀卿、王建傑|1990|tw||
台灣製造|伍佰|2005|tw|rock|
風真透|陳雷|1993|tw||
台北今夜冷清清|洪榮宏|1985|tw||
無言花|江蕙|1994|tw||
墓仔埔也敢去|伍佰|1995|tw|rock|
殘酷遊戲|衛蘭|2009|yue||
花火|梁詠琪|2000|yue||
16號愛人|容祖兒|2004|yue||
人非草木|吳雨霏|2012|yue||
離家出走|衛蘭|2006|yue||
失樂園|草蜢|1997|yue||
習慣失戀|容祖兒|2003|yue||
羅生門|麥浚龍、謝安琪|2015|yue||
蜚蜚|陳僖儀|2012|yue||
緣份/緣分|張國榮、梅艷芳|1984|yue|ost|電影:緣份
你的名字我的姓氏|張學友|1996|yue||
銀河修理員|Dear Jane|2020|yue||
小玩意|彭羚|1995|yue||
半點心|草蜢|1990|yue||
綿綿|陳奕迅|2000|yue||
黑玻璃|洪嘉豪|2024|yue||
Beauty and a Beat|Justin Bieber、Nicki Minaj|2012|en|rap|
DAISIES|Justin Bieber|2025|en||
Opalite|Taylor Swift|2025|en||
Zoo|Shakira|2025|en|anime|動畫電影:動物方城市2
Man I Need|Olivia Dean|2025|en||
So Easy (To Fall In Love)|Olivia Dean|2025|en||
I Just Might|Bruno Mars|2026|en||
Lush Life|Zara Larsson|2015|en||
WILDFLOWER|Billie Eilish|2024|en||
WHERE IS MY HUSBAND!|RAYE|2025|en||
Stateside|PinkPantheress、Zara Larsson|2025|en||
toxic till the end|ROSÉ|2024|en||
What It Sounds Like|HUNTR/X|2025|en|anime|動畫電影:KPop 獵魔女團
Just Dance|Lady Gaga、Colby O'Donis|2008|en||
With or Without You|U2|1987|en||
Breaking the Habit|Linkin Park|2003|en|rock|
Good Goodbye|HWASA|2025|kr||
SWIM|BTS|2026|kr||
REDRED|CORTIS|2026|kr||
LEMONADE|aespa|2026|kr||
SPAGHETTI|LE SSERAFIM、j-hope|2025|kr||
BANG BANG|IVE|2026|kr||
NOT CUTE ANYMORE|ILLIT|2025|kr||
GO!|CORTIS|2025|kr||
THIS IS FOR|TWICE|2025|kr||
earthquake|JISOO|2025|kr||
TOO BAD|G-DRAGON、Anderson .Paak|2025|kr||
Soranji|Mrs. GREEN APPLE|2022|jp|rock|
君はロックを聴かない/Kimi Wa Rock Wo Kikanai|あいみょん|2017|jp||
ノーダウト/No Doubt|Official髭男dism|2018|jp|rock|
初恋|宇多田ヒカル|2018|jp||
RAIN|SEKAI NO OWARI|2017|jp|anime,rock|動畫電影:瑪麗與魔女之花
Hope|安室奈美恵|2017|jp|anime|動畫:航海王
ハッピーエンド/Happy End|back number|2016|jp||
花/Hana|藤井風|2023|jp|ost|日劇:最喜歡的花
ダンスホール/Dance Hall|Mrs. GREEN APPLE|2022|jp|rock|
愛唄/Aiuta|GReeeeN|2007|jp||
DtMF|Bad Bunny|2025|ot||
BAILE INoLVIDABLE|Bad Bunny|2025|ot||
Tití Me Preguntó|Bad Bunny|2022|ot||
La Bicicleta|Carlos Vives、Shakira|2016|ot||
Si Antes Te Hubiera Conocido|KAROL G|2024|ot||
Naatu Naatu|Rahul Sipligunj、Kaala Bhairava、M.M. Keeravani|2021|ot|ost|電影:RRR
Sarà perché ti amo/Sara Perche Ti Amo|Ricchi & Poveri|1981|ot||
有一種遺憾叫我們|于冬然|2025|zh|new,tiktok,ktv|
這是你期盼的長大嗎|ZQS|2023|zh|new|
我走後|en|2023|zh|new|
可能是風太大了吧|GooGoo|2023|zh|new|
數到十|曾沛慈|2025|zh|new,ktv|
過了幾天|郭家瑋、DIOR 大穎|2024|zh|new,ktv|
愚人節快樂|盧廣仲|2025|zh|new|
透明傘|鼓鼓 呂思緯|2026|zh|new|
某種可能|A-Lin|2025|zh|new,ost|陸劇:狙擊蝴蝶
悼念愛情|潘瑋柏|2025|zh|new|
穿越星海|李佳薇|2025|zh|new,ost|陸劇:勿擾飛升
沒有翅膀的人|八三夭|2025|zh|new,rock|
非凡|劉德華|2025|zh|new|
覓光|張韶涵|2025|zh|new|
街角的晚風|陳小春|2025|zh|new|
眼淚打動不了不愛你的人|古巨基|2025|zh|new|
我們什麼都不是|馬天佑|2025|yue|new|
# ---- 12/18 補充：2000–2026 華語流行（含從延伸曲目移上來的熱門歌） ----
你把我灌醉|鄧紫棋|2015|zh|sad|
勇敢|五月天|2003|zh||
淚了|曹格|2007|zh|sad|
愛呢|潘瑋柏|2003|zh|crush|
最美的期待|周筆暢|2017|zh||
我們的歌|王力宏|2007|zh||
我們都一樣|張杰|2011|zh||
麻雀|李榮浩|2019|zh||
光亮|周深|2020|zh|ost|
你是我心內的一首歌|王力宏、Selina|2008|zh||
一眼瞬間|張韶涵|2008|zh|ost|
新不了情|蕭敬騰|2008|zh||
獅子座|曾軼可|2009|zh||
飛得更高|汪峰|2004|zh|cheer|
春天裡|汪峰|2009|zh||
存在|汪峰|2011|zh||
不分手的戀愛|汪蘇瀧|2013|zh|crush|
有點甜|汪蘇瀧、BY2|2012|zh|crush|
一直很安靜|阿桑|2005|zh|ost,sad|
寂寞在唱歌|阿桑|2005|zh||
消愁|毛不易|2017|zh|tiktok|
像我這樣的人|毛不易|2017|zh||
借|毛不易|2018|zh||
飛雲之下|韓紅、林俊傑|2018|zh|tiktok|
病變|Cubi、Fickle|2017|zh|rap|
你一定要幸福|何潔|2008|zh||
重來|黃小琥|2006|zh||
愛上你是一個錯|楊培安|2005|zh||
你啊你啊|魏如萱|2015|zh||
極光|蔡健雅|2011|zh||
說到愛|蔡健雅|2015|zh||
野子|蘇運瑩|2015|zh||
南山南|馬頔|2014|zh||
成都|趙雷|2016|zh||
董小姐|宋冬野|2013|zh||
傳奇|李健|2003|zh||
父親寫的散文詩|許飛|2014|zh||
最美的太陽|張杰|2014|zh||
借口|周杰倫|2004|zh||
白色風車|周杰倫|2006|zh||
超人不會飛|周杰倫|2010|zh||
手語|周杰倫|2012|zh||
哪裡都是你|周杰倫|2014|zh||
前世情人|周杰倫|2016|zh||
煙火裡的塵埃|華晨宇|2014|zh||
喜歡你|鄧紫棋|2014|yue||
OAOA (現在就是永遠)|五月天|2011|zh|rock|
當你老了|莫文蔚|2015|zh||
三寸天堂|嚴藝丹|2011|zh|ost|古裝劇:步步驚心
大魚|周深|2016|zh|ost,tiktok|動畫電影:大魚海棠
東區東區|八三夭|2012|zh|rock|
大人中|盧廣仲|2014|zh||
親愛的路人|劉若英|2013|zh||
愛情廢柴|周杰倫|2017|zh||
不染|毛不易|2018|zh|ost|古裝劇:香蜜沉沉燼如霜
追光者|岑寧兒|2017|zh|grad|
愛的主打歌|蕭亞軒|2002|zh||
桃花諾|鄧紫棋|2017|zh|ost|古裝劇:上古情歌
意外|薛之謙|2013|zh||
我們的紀念日|范瑋琪|2006|zh||
# ---- 12/18 你的 Spotify 歌單裡有、原本放在延伸曲目的歌 ----
Roses|The Chainsmokers|2015|en|edm|
再遇見|蘇打綠|2010|zh|rock|
山海|草東沒有派對|2016|zh|indie,rock|
你看不到的天空|蔡旻佑|2009|zh||
轉眼|五月天|2016|zh|rock|
最好的結局|八三夭|2012|zh|rock|
渴了|八三夭|2012|zh|rock|
熱血巴士|八三夭|2012|zh|rock|
最後的831|八三夭|2012|zh|rock|
初愛|楊宗緯|2013|zh||
衝動|蕭亞軒|2008|zh||
你是我心中一句驚嘆|蕭亞軒|2003|zh||
今天情人節|梁靜茹|2007|zh||
現在我很幸福|A-Lin|2009|zh||
走樣|張宇|1993|zh||
兄妹|陳奕迅|2003|zh||
喜歡寂寞|蘇打綠|2011|zh|rock|
寂寞,好了|蔡旻佑|2009|zh||
當你|林俊傑|2010|zh||
That's What I Like|Bruno Mars|2017|en||
天外來物|薛之謙|2020|zh|tiktok|
# ---- 12/18 玖壹壹 從冷門池移到主歌單 ----
Oh My God|黃明志、玖壹壹|2016|zh|rap|
9453|玖壹壹|2015|zh|rap|
當我沒愛過|玖壹壹|2024|zh|rap|
南北二路|玖壹壹|2024|tw|rap|
做你的格|玖壹壹|2024|tw|rap|
安娜比|玖壹壹|2024|zh|rap|
世界都看見|玖壹壹|2022|zh|rap|
都是我的錯|玖壹壹|2017|zh|rap|
# ---- 12/18 抖音熱門補充 ----
你笑起來真好看|李昕融、樊桐舟、李凱稠|2019|zh|tiktok|
可不可以|張紫豪|2018|zh|tiktok,sad|
不僅僅是喜歡|蕭全、孫語賽|2018|zh|tiktok|
生僻字|陳柯宇|2018|zh|tiktok|
往後餘生|馬良|2018|zh|tiktok,sad|
酒醉的蝴蝶|崔偉立|2018|zh|tiktok|
囂張|en|2019|zh|tiktok,sad,ktv|
情人|蔡徐坤|2021|zh|tiktok|
一百萬個可能|Christine Welch|2015|zh|tiktok|
會不會（你閉上眼睛）/會不會|劉大壯|2020|zh|tiktok,sad|
在你的身邊|盛哲|2022|zh|tiktok,sad|
字字句句|盧盧快閉嘴|2023|zh|tiktok,sad,ktv|
晚安|顏人中|2019|zh|tiktok|
大田後生仔|林啟得|2019|zh|tiktok|
Gnarly|KATSEYE|2025|en|tiktok|
Gabriela|KATSEYE|2025|en|tiktok|
Mood|24kGoldn、iann dior|2020|en|tiktok|
abcdefu|GAYLE|2021|en|tiktok|
Savage Love|Jason Derulo、Jawsh 685|2020|en|tiktok|
Unholy|Sam Smith、Kim Petras|2022|en|tiktok|
Smart|LE SSERAFIM|2024|kr|tiktok|
# ---- 12/18 台語補充 ----
多情兄|新寶島康樂隊|1993|tw|ktv|
虧欠|龍千玉|1999|tw|ktv|
秋風夜雨|伍佰、China Blue|1998|tw||
酒矸倘賣嘸|蘇芮|1983|tw|ost|
# ---- 12/19 使用者指定台語歌 ----
我甘願重新愛過|洋蔥、狗柏|2026|tw||
綿綿無絕期|黃奇斌|2026|tw||
講袂出喙的情話|許富凱|2026|tw||
有你有我|春風、王識賢|2026|tw||
鹹酸苦汫|麋先生聖皓、王識賢|2026|tw||
咱到遮就為止|黃奇斌|2026|tw||
伊的身邊已經有別人2023/伊的身邊已經有別人 2023|許富凱、血肉果汁機|2023|tw||
刺到整身軀|春風、潤少、970|2023|tw||
寫一條歌，寫你我爾爾|蕭煌奇、茄子蛋|2021|tw||
別人的|徐若瑄|2020|tw||
# ---- 12/19 拍謝少年全專輯、滅火器熱門歌 ----
噪音公寓|拍謝少年|2024|tw|indie,rock|
佇驚惶中騎車|拍謝少年|2024|tw|indie,rock|
共身軀完全放予去|拍謝少年|2024|tw|indie,rock|
踅神夢|拍謝少年|2024|tw|indie,rock|
袂赴啊|拍謝少年|2024|tw|indie,rock|
我閣有偌濟時間|拍謝少年|2024|tw|indie,rock|
愛是啥貨|拍謝少年|2024|tw|indie,rock|
世界第一戇|拍謝少年|2024|tw|indie,rock|
時代看顧正義的人|拍謝少年|2021|tw|indie,rock|
出巡|拍謝少年|2021|tw|indie,rock|
望時間會留|拍謝少年|2021|tw|indie,rock|
兄弟沒夢不應該|拍謝少年|2017|tw|indie,rock|
北海老英雄|拍謝少年|2017|tw|indie,rock|
佮你的灶跤|拍謝少年|2017|tw|indie,rock|
契囝|拍謝少年|2017|tw|indie,rock|
輸贏囥一邊|拍謝少年|2017|tw|indie,rock|
朋友啊|拍謝少年|2017|tw|indie,rock|
我們苦難的蘋果班|拍謝少年|2012|tw|indie,rock|
貳伍這冬|拍謝少年|2012|tw|indie,rock|
海馬迴|拍謝少年|2012|tw|indie,rock|
新迪爵戀曲|拍謝少年|2012|tw|indie,rock|
夢中見|拍謝少年|2012|tw|indie,rock|
湯姆熊|拍謝少年|2012|tw|indie,rock|
南國的風|滅火器/Fire EX.|2009|tw|rock|
黃昏公路|滅火器/Fire EX.|2009|tw|rock|
欲走無路|滅火器/Fire EX.|2013|tw|rock|
憂愁戀歌|滅火器/Fire EX.|2013|tw|rock|
頂樓天光|滅火器/Fire EX.|2013|tw|rock|
人生|滅火器/Fire EX.|2013|tw|rock|
站在這裡|滅火器/Fire EX.|2013|zh|rock|
今天的我|滅火器/Fire EX.|2015|zh|rock|電影:冠軍之路
無名英雄|滅火器/Fire EX.|2020|tw|rock|
海島冒險王|滅火器/Fire EX.|2016|zh|rock|
# ---- 12/19 使用者加歌 ----
假性愛|薇薇||zh||
崴孟三百天禮物|崴崴孟孟||zh||
# ---- 12/19 YouTube 破億華語 MV 補漏（維基百科列表比對） ----
是什麼讓我遇見這樣的你|白安|2012|zh|ktv|
剛好遇見你|李玉剛|2016|zh||
愛你|陳芳語|2012|zh||
想你的夜|關喆|2013|zh|sad|
沒有你陪伴真的好孤單|夢然|2018|zh|tiktok,sad|
過客|阿涵|2019|zh|tiktok,sad|
# ---- 12/23 從 Excel 移進來
第一個想到你/第一個想到你 - 電視劇 《後菜鳥的燦爛時代》片尾曲|韋禮安/WeiBird|2016|zh||
還你自由|品冠/Victor Wong|2014|zh||
我把我的青春給你|好樂團/Good Band|2016|zh||
致姍姍來遲的你|阿肆/A Si|2016|zh||
預謀邂逅|阿肆/A Si|2013|zh||
不該結束|南拳媽媽/Nan Quan Mama|2007|zh||
愛你,離開你|南拳媽媽/Nan Quan Mama|2013|zh||
河流,午後,我經過|南拳媽媽/Nan Quan Mama|2013|zh||
我以為|品冠/Victor Wong|2006|zh||
無可救藥|品冠/Victor Wong|2006|zh||
那些女孩教我的事|品冠/Victor Wong|2008|zh||
年少時代|品冠/Victor Wong|2015|zh||
哄我入睡|品冠/Victor Wong|2006|zh||
一顆心交給誰|品冠/Victor Wong|2006|zh||
朋友變情人再變朋友|品冠/Victor Wong|2006|zh||
遠遠|林宇中|2008|zh||
讓我取暖|彭羚/Cass Phang|1999|zh||
越愛越難過|吳克群/Kenji Wu|2008|zh||
我不管|吳克群/Kenji Wu|2008|zh||
不屑紀念|吳克群/Kenji Wu|2005|zh||
說分手之後|小宇/Xiao Yu|2009|zh||
唯一的唯一|小宇/Xiao Yu|2007|zh||
幻聽|小宇/Xiao Yu|2012|zh||
舊朋友|小宇/Xiao Yu|2012|zh||
這幾天|小宇/Xiao Yu|2012|zh||
一個光年的距離|小宇/Xiao Yu|2012|zh||
可不可以你也剛好喜歡我/可不可以你也刚好喜欢我|Fuying & Sam/FS (Fuying & Sam)|2014|zh||
愛一個人不一定要在一起|Fuying & Sam/FS (Fuying & Sam)|2014|zh||
憑什麼|Fuying & Sam/FS (Fuying & Sam)|2014|zh||
莉莉安|宋冬野|2013|zh||
勢在必行|陳勢安/Andrew Tan|2011|zh||
有沒有|韋禮安/WeiBird|2010|zh||
信愛成癮|Ella/Ella Chen|2015|zh||
慢慢等/慢慢等（全新編曲）|韋禮安/WeiBird|2010|zh||
還是愛著你|韋禮安/WeiBird|2012|zh||
孤獨是會上癮的|吳克群/Kenji Wu|2016|zh||
等不到你|汪蘇瀧/Silence Wang|2016|zh||
冬五環|傻子與白痴/傻子與白痴 Fool And Idiot|2019|zh||
象牙舟|傻子與白痴/傻子與白痴 Fool And Idiot|2019|zh||
5:10a.m.|傻子與白痴/傻子與白痴 Fool And Idiot|2019|zh||
HoydeA|傻子與白痴/傻子與白痴 Fool And Idiot|2019|zh||
流離的時間與流離的你|傻子與白痴/傻子與白痴 Fool And Idiot|2019|zh||
不值得不適合/不值得不适合|承桓|2023|zh||
我怎麼能猜透你/我怎么能猜透你|承桓|2024|zh||
心跳密語/心跳密语|承桓|2023|zh||
婚紗/婚纱|承桓|2023|zh||
請你原諒/请你原谅|承桓|2022|zh||
眷戀|飛兒樂團/F.I.R.|2006|zh||
我會等/我会等|承桓|2022|zh|tiktok,sad|
滯留鋒|理想混蛋|2020|zh||
夜長夢少|傻子與白痴|2019|zh||
行星|理想混蛋|2018|zh||
大概也只能是思念|理想混蛋|2026|zh||
貧民百萬歌星|熱狗|2012|zh|rap|
嗨嗨人生|熱狗|2012|zh|rap|
想你的習慣|小宇|2008|zh|ost|偶像劇:蜂蜜幸運草
再見小時候|南拳媽媽|2008|zh|grad|
想你的形影|草屯囝仔|2022|tw|rap|
愛我你會死2018|草屯囝仔|2018|tw|rap|
放蕩不羈|草屯囝仔|2017|tw|rap|
# ---- 12/23 Excel 新增
妳不愛我|玖壹壹|2014|zh
愛的總舖師|玖壹壹|2014|tw
我的路|玖壹壹|2015|zh
明天再擱來|玖壹壹|2015|zh
加樂福尼亞|玖壹壹|2017|zh
男子漢的浪漫|玖壹壹|2018|zh
今天喝酒了|滅火器|2016|zh
家和萬事興|滅火器|2023|tw
百年好合|徐佳瑩|2026|zh
細粒的目睭|美秀集團|2017|tw
這幾年|美秀集團|2018|tw
米兒|美秀集團|2018|zh
小老婆|美秀集團|2018|zh
擋一根|美秀集團|2018|zh
罪愛1995|美秀集團|2021|zh
懲罰|美秀集團|2021|zh
心悶|美秀集團|2021|tw
高速公路|美秀集團|2024|zh
手機錢包鑰匙菸|美秀集團|2024|zh
# ---- 12/25 補進熱門歌（比對後題庫還沒有的）
聖誕星|周杰倫|2023|zh
愛情白皮書|周杰倫|2000|zh
世界末日|周杰倫|2001|zh
魔術先生|周杰倫|2008|zh
愛的飛行日記|周杰倫、楊瑞代|2011|zh
錯過的煙火|周杰倫|2022|zh
粉色海洋|周杰倫|2022|zh
就是我|林俊傑|2008|zh
只要有你的地方|林俊傑||zh
愛不單行|羅志祥|2006|zh
掉了|張惠妹|2015|zh
真的好想你|周冰倩|1993|zh
江南Style|PSY|2012|kr
作曲家|李榮浩|2014|zh
戀人|李榮浩|2020|zh
不夠|動力火車|2000|zh
默|楊乃文|1999|zh
如果當時|許嵩|2008|zh
清明雨上|許嵩|2009|zh
素顏|許嵩、何曼婷|2010|zh
睡在我上鋪的兄弟|老狼|1995|zh
心如止水|Ice Paper|2019|zh
一起去跑步|宇宙人|2011|zh
台灣Song|大支|2004|zh
吃一顆藥|老王樂隊|2016|zh
最難的是相遇|吳青峰|2019|zh
夜車|陳零九|2019|zh
玻璃心|黃明志、陳芳語|2018|zh
撕夜|阿杜|2002|zh
Fresh 頑童|頑童MJ116|2015|zh
情歌|草東沒有派對|2016|zh
# ---- 12/26 KTV 熱門點播補歌
當時的我|江蕙||tw|ktv
田園|江蕙||tw|ktv
愛的路上我和你|江蕙||tw|ktv
若是我回來|洪榮宏||tw|ktv
寂寞的人傷心的歌|龍千玉|2003|tw|ktv
什麼樂|蔡秋鳳||tw|ktv
風神125|陳雷||tw|ktv
英雄淚|王識賢||tw|ktv
一個紅蛋|謝金燕||tw|ktv
口是心非|張雨生|1997|zh|ktv
如果我變成回憶|Tank||zh|ktv
第三者|梁靜茹|2002|zh|ktv
我的麥克風|潘瑋柏|2006|zh|ktv
我想更懂你|潘瑋柏|2005|zh|ktv
逆戰|張杰|2012|zh|ktv
天下|張杰|2011|zh|ktv
好難得|丁噹||zh|ktv
跟你借的幸福|鄧紫棋||zh|ktv
她的睫毛|周杰倫|2005|zh|ktv
慢慢|張學友|1996|zh|ktv
受了點傷|阿桑|2005|zh|ktv
等一分鐘|徐譽滕|2006|zh|ktv
# ---- 12/26 KTV 點播排行（使用者的 Spotify 歌單）
對等關係|李榮浩、張惠妹|||ktv
我是真的愛上你|王傑|||ktv
家家酒|家家|||ktv
玻璃|Gareth.T|||ktv
現在那邊是幾點|黃小琥|||ktv
間距|en|||ktv
毒藥|蕭秉治|||ktv
從前說|小阿七|||ktv
以後|盧廣仲|||ktv
520|蕭秉治|||ktv
能不能和我留在台北|冰球樂團|||ktv
總會有人|向思思|||ktv
天黑請閉眼|陳零九、邱鋒澤|||ktv
不刪|井朧|||ktv
我們都傷|陳勢安|||ktv
不在一起就不會分開|洪佩瑜|||ktv
沒有第三者的分手|徐佳瑩|||ktv
淚橋|伍佰|2003|zh|rock,ktv|
嘉賓|張遠|2020|zh|sad,tiktok,ktv|
愛 請問怎麼走/愛請問怎麼走|A-Lin|2007|zh|ktv|
一念之間|告五人|2023|zh|indie,rock,ktv|
她已不再是那個女孩|DIOR 大穎|||ktv
最後一個謊|理想混蛋|||ktv
在這裡等你|告五人|||ktv
像煙火愛過|單依純|||ktv
# ---- 12/26 2026 華語熱門（KKBOX 華語年度單曲累積榜 2026-12-25）
I Do|周杰倫|2026|zh
愛琴海|周杰倫|2026|zh
太陽之子|周杰倫|2026|zh
西西里|周杰倫|2026|zh
七月的極光|周杰倫|2026|zh
女兒殿下|周杰倫|2026|zh
淘金小鎮|周杰倫|2026|zh
湘女多情|周杰倫|2026|zh
聖徒|周杰倫|2026|zh
你沒等我去的舊金山|派偉俊、陳華|2026|zh
單程票|派偉俊|2026|zh
別戀|派偉俊|2026|zh
陪你到這|陳華|2026|zh
減傷|陳華|2026|zh
如果我很平庸|陳華|2026|zh
第八大洋|陳華|2026|zh
愛人啊|言承旭、阿信|2026|zh
恆星不忘 Forever Forever|周杰倫、言承旭、吳建豪、周渝民、阿信|2026|zh
放手一搏 Always be My Bro|言承旭、吳建豪、周渝民、阿信|2026|zh
誰給我的勇氣|周渝民|2026|zh
你就是我無可替代|八三夭|2026|zh
你壞壞 我愛愛|八三夭、瘦子E.SO|2026|zh
All For You|周興哲|2026|zh
繞路|A-Lin|2026|zh
一個人|A-Lin|2026|zh
人的這一生|DIOR 大穎|2026|zh
靠關係|DIOR 大穎|2026|zh
最痛的遺憾|丁噹|2026|zh
曾經如今|丁噹|2026|zh
反鎖|韋禮安|2026|zh
很久很久|韋禮安|2026|zh
我受夠了|艾薇、吳霏|2026|zh
沒人喜歡你 那又怎樣|艾薇|2026|zh
飛蛾與蝴蝶|C.Y、ZORN|2026|zh
牡羊座的浪漫|C.Y|2026|zh
念念|吳克群、戴佩妮|2026|zh
西岸小法咒|Bu$Y|2026|zh
想要保護的|Bii、徐暐翔|2026|zh
半途中|Bii|2026|zh
不想再讓你哭|周祖安|2026|zh
我的存在就是愛你|張惠妹|2026|zh
I Still Love You|陳忻玥|2026|zh
入圍者|柏霖PoLin、陳忻玥|2026|zh
天空下|W.M.L、陳忻玥、王艷薇|2026|zh
愛過的樣子|王艷薇|2026|zh
3721|AuZTIN|2026|zh
可惜不可以|蔡旻佑|2026|zh
I Need You|動力火車|2026|zh
恆星|蕭秉治|2026|zh
Rewind|高爾宣|2026|zh
要去什麼地方|田馥甄|2026|zh
大船|田馥甄|2026|zh
對我祝福|許富凱|2026|tw
Alive|王嘉爾、阿信|2026|zh
我也我也|郭家瑋|2026|zh
你算個老幾|郭家瑋|2026|zh
一直下|陳宇祥|2026|zh
我墜落你自由|陳勢安|2026|zh
給我一槍|陳勢安|2026|zh
麻吉Go|U:NUS|2026|zh
飛瀑而下|孫燕姿|2026|zh
都不難過了，好嗎？|林佳辰|2026|zh
我喜歡你就是你|仙杜貝拉|2026|zh
總有一顆屬於你的星球|Solar、告五人|2026|zh
got.to.believe|Miss Ko|2026|zh
黏踢踢|黃文廷|2026|tw
原諒我離開|GBOYSWAG|2026|zh
# ---- 12/26 KKBOX 年度新歌榜 2018–2026 補齊
明仔載|盧廣仲|2018|tw|
咱結婚好嗎?|蕭煌奇|2017|tw|
幸福的滋味|向蕙玲|2018|tw|
用性命愛我|喬幼|2018|tw|
無卡紙|孫淑媚|2017|tw|
討債情歌|玖壹壹|2018|tw|
思念的情淚|林良歡|2018|tw|
媽祖|草屯囝仔|2018|tw|
沒我你沒娶|張秀卿|2018|tw|
愛你若性命|陳隨意|2018|tw|
嗆到抓不住|臭屁嬰仔|2018|tw|
石頭心|阿吉仔|2018|tw|
陪阮到老|龍千玉|2017|tw|
堅持愛到底|喬幼|2018|tw|
愛你的心祙老|唐儷|2018|tw|
思念到何時|陳隨意|2018|tw|
鬥陣|喬幼|2018|tw|
一桌菜|宇宙人|2019|tw|
一人一半|旺福|2019|tw|
愛的太超過|李千娜|2018|tw|
招弟|喬幼|2018|tw|
巴豆痛|黃路梓茵|2019|tw|
小姐請你給我愛|梁文音|2019|tw|
思念來借過|朱海君|2018|tw|
出外的囝仔|陳零九|2019|tw|
嘟嘟好|李千娜|2018|tw|
舊衫櫥|李千娜|2018|tw|
曖昧林檎|李千娜|2018|tw|
快樂的甘蔗人|Leo王|2018|tw|
少年ㄟ安啦|DJ MR.GIN|2019|tw|
純情花|謝宜君|2019|tw|
時代的女人|向蕙玲|2018|tw|
你我之間|陳淑萍|2019|tw|
那A安呢|李千娜|2018|tw|
自信勇敢咱的名|滅火器|2019|tw|
我不是空笑夢|黃鴻升|2020|tw|
過來我家坐|玖壹壹|2020|tw|
水哥 ft. 蛋堡|李英宏|2020|tw|
放風吹|許富凱|2020|tw|
同款的月娘|翁立友|2020|tw|
問月娘|楊哲|2020|tw|
眼中淚|翁立友|2020|tw|
愛講白賊的查某人|賴慈泓|2020|tw|
自作多情|向蕙玲|2019|tw|
雨傘情|許富凱|2020|tw|
憨孫仔 feat. 流氓阿德|Theseus 忒修斯|2020|tw|
人生一轉眼|陳淑萍|2020|tw|
堅強是我的名|喬幼|2019|tw|
因為愛你|董育君|2020|tw|
心若下車|蘇宥蓉|2020|tw|
蚵仔麵線|琳誼 Ring|2021|tw|
渡鳥|潘信維|2021|tw|
莎喲娜拉|旺福|2021|tw|
錄音帶|琳誼 Ring|2021|tw|
倔強的孤單|蕭煌奇|2021|tw|
愛的伴侶|翁立友|2021|tw|
愈愛愈殘忍|草屯囝仔|2021|tw|
放阮一個人|許富凱|2020|tw|
難渡情關|詹雅雯|2020|tw|
玲瑯踅|蔡昌憲|2021|tw|
青春咱的夢|淺堤|2021|tw|
陀螺|許富凱|2020|tw|
恰查某|陳布朗 MrBrown|2021|tw|
香菜|琳誼 Ring|2022|tw|
好野|宇宙人|2022|tw|
覺 Ft. 大支|草屯囝仔、大支|2022|tw|
請你珍惜我|張秀卿|2022|tw|
九月玫瑰|龍千玉|2022|tw|
憂悶酒|黃浩庭|2022|tw|
愛情回來過|陳淑萍|2022|tw|
三歲小孩|臭屁嬰仔|2022|tw|
花開花謝|郭婷筠|2022|tw|
尪仔某|龍千玉|2022|tw|
愛情的高手|翁立友|2022|tw|
寒窯曲|黃妃|2021|tw|
千愁醉萬年|楊靜|2022|tw|
這攤我處理|臭屁嬰仔|2021|tw|
夢會醒酒會退|張秀卿|2022|tw|
無閂|黃妃|2021|tw|
情話三碗公|謝宜君|2022|tw|
路尾|魏暉倪|2022|tw|
哈爾濱之戀|陳隨意|2022|tw|
望夫石|廖婉君|2022|tw|
男人的性命|陳隨意|2022|tw|
問天|張秀卿|2022|tw|
草螟仔弄春風|鄔兆邦|2022|tw|
拉拉吾雅|劉信明|2022|tw|
真心不換|林良歡|2022|tw|
粉紅超跑|林姍|2023|tw|
尪某緣|翁立友|2023|tw|
夫唱婦隨|蔡秋鳳|2022|tw|
眼淚一斤重|楊哲|2022|tw|
卡水的夢|林姍|2023|tw|
大城市小希望|草屯囝仔|2023|tw|
舊情再相逢|陳隨意|2023|tw|
南風|許富凱|2023|tw|
望你來|黃妃|2022|tw|
千金淚|楊哲|2022|tw|
斷腸淚|陳思安|2022|tw|
憂愁 ver.X|小安|2023|tw|
我擱想起|尼娜Nina|2023|tw|
時也運也命也|楊哲|2023|tw|
十三號水門|曹雅雯|2022|tw|
龍鳳鏡|謝宜君|2023|tw|
向天借一劃|翁立友|2023|tw|
無語問蒼天|林琇琪|2023|tw|
飲未乾的酒|草爺|2023|tw|
春嬌愛隨意|謝宜君|2023|tw|
鴛鴦情話|林良歡|2023|tw|
眼睛的雨|朱海君|2023|tw|
人生的車班|楊哲|2022|tw|
無夢無望|王識賢|2024|tw|
我這款欸|影子計劃 Shadow Project|2023|tw|
陷眠|阿跨面|2024|tw|
天對我惜|翁立友|2024|tw|
愛了傷過份|阿跨面|2024|tw|
不是我想做兄弟|王識賢|2024|tw|
後世人|曾瑋中|2024|tw|
你尚珍貴|翁立友|2024|tw|
紀念品|曾心梅、莊振凱、林俊吉、郭之儀|2024|tw|
愛你到底為啥物|郭婷筠|2024|tw|
贏一口氣|張秀卿|2024|tw|
十一號碼頭|龍千玉|2023|tw|
愛無罪|謝宜君|2024|tw|
心|阿跨面|2024|tw|
月亮情緣|陳淑萍|2024|tw|
無心的情字|翁立友|2024|tw|
愛我你甘敢|林琇琪|2024|tw|
查埔人一首歌|潘信維|2024|tw|
乾杯乾杯|許富凱|2023|tw|
我若放袂記|陳隨意|2024|tw|
命為你活|翁立友|2024|tw|
愛的故事|蕭玉芬|2023|tw|
牽手啊|江志豐|2024|tw|
人生夢|楊哲|2024|tw|
寄天的記憶|林姍|2024|tw|
十八般武藝|黃妃|2023|tw|
飲勝|黃明志|2025|tw|
足芳足芳|李竺芯|2024|tw|
天后駕到|林姍|2025|tw|
拌拌咧|李竺芯|2024|tw|
兄弟人生|王識賢|2025|tw|
夢啊望|王識賢|2025|tw|
白娘子|翁立友|2025|tw|
無法度按捺|李千娜|2025|tw|
水|李竺芯|2024|tw|
真心換絕情|李千娜|2025|tw|
酒澆地板|歐吉虎|2025|tw|
鼓仔燈|林頤原|2025|tw|
心愛嘸倘哮|陳隨意|2025|tw|
我毋驚|林頤原|2025|tw|
追分車站|林姍|2025|tw|
輝煌旅行社|蕭煌奇|2025|tw|
尚水的愛|龍千玉|2025|tw|
天公仔|廣土主任|2025|tw|
拜六禮拜|孫淑媚|2025|tw|
來生作伴|葉諾帆|2025|tw|
疼惜女人花|陳淑萍|2024|tw|
我愛你一句話|蕭秉治|2026|tw|
愛你敢有望|許富凱|2026|tw|
揣無自己彼單純的心|黃奇斌|2026|tw|
虛華的夢想是一支刀|黃奇斌|2026|tw|
寫予未來的情歌|張語噥|2026|tw|
若是當初無選擇愛你|賴慧如|2026|tw|
憨膽|琳誼 Ring|2026|tw|
愛著這款酸甘甜|琳誼 Ring|2026|tw|
心相逢|龍千玉|2026|tw|
失去控制|黃奇斌|2026|tw|
按呢敢閣有意義|草屯囝仔|2026|tw|
情深意重|向蕙玲|2026|tw|
輕重|黃奇斌|2026|tw|
天光以前|草屯囝仔|2026|tw|
思念成雙|向蕙玲|2026|tw|
舊傷|許富凱|2026|tw|
外家|吳申梅|2025|tw|
馬到成功|楊哲|2026|tw|
SPOTLIGHT|頑童MJ116|2017|zh|
Will You Remember Me|李玖哲|2017|zh|
讓我為你唱情歌|蕭敬騰|2018|zh|
戒菸|李榮浩|2017|zh|
SOUTH SIDE|頑童MJ116|2017|zh|
愛過你有多久就有多痛|蕭秉治|2018|zh|
2030|頑童MJ116|2017|zh|
星火|飛兒樂團|2018|zh|
少年董|頑童MJ116|2019|zh|
Despacito 緩緩|Luis Fonsi|2018|zh|
我好想好想你|蕭秉治|2018|zh|
什麼歌|五月天|2018|zh|
終於愛情|陳嘉樺|2018|zh|
和平分手|梁文音|2018|zh|
十七|S.H.E|2018|zh|
有去無回|陳零九|2018|zh|
我的事不關你的事|賴慈泓|2018|zh|
黏黏|周興哲|2017|zh|
全是愛|蕭敬騰|2018|zh|
走跳|頑童MJ116|2019|zh|
自然凋謝|孫盛希|2018|zh|
小瓶子|林俊傑|2017|zh|
最暖的憂傷|田馥甄|2018|zh|
不需要知道|韋禮安|2017|zh|
地痞|頑童MJ116|2019|zh|
Why You Gonna Lie?|高爾宣|2019|zh|
最後一次|高爾宣|2019|zh|
真的傻|徐佳瑩|2019|zh|
腦公|蔡依林|2018|zh|
消極掰|蔡依林|2018|zh|
我好嗎|梁靜茹|2019|zh|
Runaway|高爾宣|2019|zh|
Be Alright|高爾宣|2018|zh|
走了嗎|張若凡|2019|zh|
怨偶 feat. 艾怡良 Eve Ai|熱狗|2019|zh|
我要給世界最悠長的濕吻|蔡健雅|2018|zh|
讓我逃離平庸的生活|白安|2018|zh|
終於勇敢了|袁詠琳|2019|zh|
如果我沒有傷口|蔡依林|2018|zh|
R&B Girl|頑童MJ116|2019|zh|
你也有今天|蔡依林|2018|zh|
你懂我說的嗎|呂薔|2018|zh|
自由之歌|飛兒樂團|2019|zh|
愛上現在的我|閻奕格|2020|zh|
她沒在看我|瘦子E.SO|2020|zh|
小時候的我們|周興哲|2020|zh|
COLORFUL|婁峻碩|2020|zh|
別勉強|鄧紫棋|2019|zh|
炙愛|陳忻玥|2020|zh|
溫柔 #MaydayBlue20th|五月天|2019|zh|
No Name|高爾宣|2019|zh|
WAIT|瘦子E.SO|2020|zh|
當你和心跳一起出現|蕭亞軒|2019|zh|
全世界的朋友都讓我失望|吳卓源|2019|zh|
扛得住|黃鴻升|2020|zh|
So Bad|高爾宣|2020|zh|
彼個所在|魏如萱|2019|zh|
稱讚她的美|瘦子E.SO|2020|zh|
好想好想你|鄧紫棋|2019|zh|
Something I Don't Need|瘦子E.SO|2020|zh|
猴籠|蕭敬騰|2020|zh|
再也不要 feat. 韋禮安|陳零九|2019|zh|
I Wish I Was There|瘦子E.SO|2020|zh|
馬子狗|八三夭|2019|zh|
伯父|瘦子E.SO|2020|zh|
輸情歌|J.Sheon|2019|zh|
飄洋過海來看你|梁靜茹、艾怡良|2020|zh|
看見妳的聲音|陳零九|2019|zh|
七十億分之一加一|吳卓源|2020|zh|
依然睡公主|鄧紫棋|2019|zh|
少了一件牛仔褲|閻奕格|2020|zh|
Don't Worry About Me|瘦子E.SO|2020|zh|
如果能幸福|周興哲|2020|zh|
緩緩|張惠妹|2020|zh|
愛我的時候|周興哲|2021|zh|
醜人多作怪|告五人|2020|zh|
我不需要每一個人都愛我|八三夭|2021|zh|
最美的風景|Marz23|2021|zh|
離開你以後|周興哲|2021|zh|
不完美的我|蕭敬騰|2021|zh|
平凡天使|鄧紫棋|2021|zh|
Sweet Baby|頑童MJ116|2021|zh|
平行世界|鄧紫棋|2021|zh|
過|Jackson Wang|2020|zh|
青空未來|五月天 阿信|2021|zh|
想啊,想著你|吳汶芳|2021|zh|
Till My Ride Comes|高爾宣|2021|zh|
繞|江美琪|2021|zh|
HAVE A NICE DAY|魏如萱|2021|zh|
薩哈星球|蕭敬騰|2020|zh|
超能力|鄧紫棋|2021|zh|
better off without you|吳卓源|2021|zh|
白色|白安|2021|zh|
藍色天空|九九|2021|zh|
規則就是用來打破的|八三夭|2021|zh|
餘額|孫燕姿|2021|zh|
終究還是因為愛|TRASH|2021|zh|
FatBoyGang|大淵MUTA|2021|zh|
笑著回家|黃明志|2021|zh|
Fall in Love|Sophie Chen、陳忻玥|2021|zh|
兜轉|陳勢安|2021|zh|
500天|九九|2022|zh|
我不想你想你了|八三夭|2021|zh|
長成什麼樣子算愛情|麋先生|2021|zh|
妹妹|瘦子E.SO|2022|zh|
倒流時間|鄧紫棋|2021|zh|
不要讓我太喜歡你|蔡恩雨|2022|zh|
閉上眼睛會想起的人|家家|2021|zh|
癢癢|八三夭|2021|zh|
沒有人寫歌給你過吧|白安|2022|zh|
Way Up|瘦子E.SO|2021|zh|
你夠了|陳忻玥|2022|zh|
我以為你不會出現|告五人|2022|zh|
我的癮|瘦子E.SO|2022|zh|
浪費時間|Marz23 x Jutes|2021|zh|
怎麼忘記了你|小宇 宋念宇|2021|zh|
跑馬燈 DEATH TRIP|ØZI|2021|zh|
不想聽見的歌|戴愛玲|2022|zh|
藍色眼睛|魏嘉瑩|2022|zh|
​你是心動的理由|丁噹|2022|zh|
HELL|鄧紫棋|2022|zh|
你不懂|蔡恩雨|2022|zh|
願你快樂與我有關|張語噥|2022|zh|
以年為單位的愛情|楊丞琳|2021|zh|
祖先 ft. HowZ|瘦子E.SO|2022|zh|
天空沒有極限|鄧紫棋|2022|zh|
剛好|白安|2022|zh|
脫胎換骨|李榮浩|2022|zh|
Drowning|高爾宣|2022|zh|
慷慨|曾沛慈|2022|zh|
夢裡的女孩-電影|陳零九|2022|zh|
為你寫下這首情歌|五月天|2022|zh|
外人|蕭秉治|2022|zh|
Unicorn|Ozone|2022|zh|
U & US|U:NUS|2023|zh|
情勒|Marz23|2023|zh|
親害的|柏霖PoLin|2022|zh|
帶你飛|告五人|2023|zh|
等待被理解的人|張若凡|2022|zh|
火花|Ozone|2022|zh|
腦袋都是你|陳勢安|2023|zh|
無名賊|MAX|2023|zh|
想跟你就這樣靠得越來越近|Ozone|2022|zh|
別離開好嗎|許書豪|2023|zh|
大人|梁靜茹|2023|zh|
下一次哭|承桓|2023|zh|
痛苦擁抱|Ozone、張若凡RuoFan|2023|zh|
謝幕|林俊傑|2023|zh|
沒有開口|九澤CP|2023|zh|
當我變成我們|鼓鼓 呂思緯|2023|zh|
More Than Friends|陳勢安|2023|zh|
寂寞的另一端|炎亞綸|2023|zh|
我不是神 , 我只是平凡卻直拗愛著你的⼈|林宥嘉|2023|zh|
你所到之處|告五人|2023|zh|
我們之間|動力火車|2023|zh|
愛不愛我|邱軍|2024|zh|
分合|Energy|2024|zh|
走心的歌|陳勢安|2024|zh|
趁少年 feat. 玖壹壹|動力火車|2024|zh|
Hold On|高爾宣|2024|zh|
這麼多年|陳華|2024|zh|
我不該哭 feat. 告五人|動力火車|2024|zh|
最好不要再遇見你|丁噹|2024|zh|
能遇見，就很不錯了|菲道爾|2024|zh|
認愛|GX|2024|zh|
愛了愛了|八三夭|2024|zh|
俯衝的靈魂|動力火車|2024|zh|
如果這就是愛情|en王翊恩|2024|zh|
沒事的|蕭煌奇|2024|zh|
謝謝你的愛2024|邱軍|2023|zh|
我愛你對不起 謝謝你沒關係|韋禮安|2024|zh|
致遠道而來的我們|丁噹|2024|zh|
芬蘭距離|蔡健雅|2024|zh|
左邊的人|陳華|2024|zh|
最特別的人|畢書盡|2024|zh|
里昂|AuZTIN|2024|zh|
21|陳佩賢|2023|zh|
Here I Am|Energy|2024|zh|
從未見過的海|告五人|2024|zh|
哈尼|U:NUS|2024|zh|
男人啊|李聖傑|2024|zh|
Hey Girl|小男孩樂團|2024|zh|
寂寞而已|蕭煌奇|2024|zh|
就好了|邱軍|2024|zh|
我快樂嗎|陳忻玥|2024|zh|
Jumping Machine|LBI利比|2025|zh|
將錯就對|告五人|2025|zh|
多個朋友|Energy|2025|zh|
兄弟們要進城|頑童MJ116|2025|zh|
Six Degrees|派偉俊|2025|zh|
想悄悄住進你的靈魂|蕭秉治|2025|zh|
黑夜狂奔|告五人|2025|zh|
OGS|頑童MJ116|2025|zh|
有太多不能講|告五人|2025|zh|
你給我的|家家|2025|zh|
NONO|頑童MJ116|2025|zh|
卡農 in Love|Ariel Tsai|2025|zh|
無袂煞|頑童MJ116|2025|zh|
微笑先生|Energy|2025|zh|
馬上去|Energy|2025|zh|
偶像|麋先生|2025|zh|
最好的朋友|韋禮安|2025|zh|
你呢|家家|2025|zh|
路邊野餐|白安|2025|zh|
DIY|蔡依林|2025|zh|
偷心賊|C.Y蔡承祐、高胥崴|2025|zh|
日落|孫燕姿|2025|zh|
計算浪漫|艾薇|2025|zh|
慶記|五堅情WOLF|2024|zh|
想和你看五月的晚霞：夏日續章|陳華|2025|zh|
我要把眼淚當汽水|魏嘉瑩|2025|zh|
再見的時候-電影〈陽光女子合唱團〉主題曲-再見版|洪佩瑜|2025|zh|
# ---- 原「我的歌單」「近期新增」併入主要題庫（12/30）
說實話|李千娜/Nana Lee|2016|zh||
矜持|王菲/Faye Wong|1994|zh||
눈,코,입/눈,코,입(Eyes, Noes, Lips)|太陽/TAEYANG|2014|kr||
道聽途說|林芯儀/Lin Hsin Yi|2016|zh||
被你遺忘的森林|原子邦妮/Astro Bunny|2015|zh||
Bang Bang|Jessie J|2014|en||
屬於你和我之間的事|吳建豪/Van Ness Wu|2016|zh||
翅膀|王心凌/Cyndi Wang|2005|zh||
紅豆|方大同/Khalil Fong|2009|zh||
輕輕|嚴爵/Yen-J|2015|zh||
Always Be Yours|Nathaniel|2015|en||
愛都是對的|胡夏/Hu Xia|2010|zh||
替我照顧她|胡夏/Hu Xia|2014|zh||
都是你害的/都是你害的 - 華劇「我的極品男友」片尾曲|畢書盡/Bii|2016|zh||
以後以後|林芯儀/Lin Hsin Yi|2016|zh||
Something|嚴爵/Yen-J|2015|zh||
暫時的男朋友|嚴爵/Yen-J|2012|zh||
看清|輕鬆玩樂團|2005|zh||
蝕月|櫻桃幫|2006|zh||
有何不可|許嵩|2009|zh||
我想牽著你的手/我想牵着你的手|許嵩|2009|zh||
愛不在焉|星弟|2015|zh||
愛到底|庾澄慶/Harlem Yu|2001|zh||
值得|鄭秀文/Sammi Cheng|1996|zh||
你的承諾|泳兒/Vincy Chan|2009|yue||
愛多深痛多久|東來東往/Dong Lai Dong Wang|2014|zh||
你快不快樂|蘇有朋|2000|zh||
粉色信箋/粉色信箋 (Pink Letter)|許嵩|2011|zh||
做個好情人|言承旭/Jerry Yan|2004|zh||
三心兩意/三心兩意 (feat. 曾昱嘉)|黃文星|2009|zh||
秋鄉|魏如昀/Queen Wei|2016|zh||
不忘/不忘 三立偶像劇[料理高校生]插曲|Rosie Yang|2015|zh||
Finally Found You|Enrique Iglesias|2012|en||
Everything|小男孩樂團|2015|zh||
心中的圖畫|小男孩樂團|2015|zh||
我的親愛小孩|小男孩樂團|2015|zh||
別再撐了|安心亞/Xinya An|2016|zh||
Drenched|曲婉婷/Wanting|2011|en||
何必打擾|古巨基/Leo Ku|2014|zh||
大志若魚|宇宙人/Cosmos People|2012|zh||
不枉|Tracy Wang|2014|zh||
蝴蝶|陶喆/David Tao|2002|zh||
你的歌|陶喆/David Tao|2009|zh||
假男友|蔡旻佑/Evan Yo|2015|zh||
誰知道|蔡旻佑/Evan Yo|2012|zh||
情瓜|蔡旻佑/Evan Yo|2012|zh||
華麗進行曲|潘瑋柏/Will Pan|2012|zh||
不想醒來|潘瑋柏/Will Pan|2012|zh||
無重力|潘瑋柏/Will Pan|2009|zh||
謝謝|潘瑋柏/Will Pan|2006|zh||
我讓你走了|潘瑋柏/Will Pan|2004|zh||
站在你這邊|潘瑋柏/Will Pan|2002|zh||
說你愛我|潘瑋柏/Will Pan|2007|zh||
圓心|潘瑋柏/Will Pan|2004|zh||
Nothing's gonna change my love for you|方大同/Khalil Fong|2009|en||
自以為/自以為 (feat. 徐佳瑩)|方大同/Khalil Fong|2011|zh||
關於愛的定義|方大同/Khalil Fong|2012|zh||
吾在場證明|嚴爵/Yen-J|2012|zh||
好的情人|嚴爵/Yen-J|2013|zh||
垃圾桶|嚴爵/Yen-J|2015|zh||
至少我有我|嚴爵/Yen-J|2013|zh||
謝謝你的靈感|嚴爵/Yen-J|2011|zh||
又不是這樣就不孤獨|嚴爵/Yen-J|2011|zh||
沒有你怎麼辦|嚴爵/Yen-J|2011|zh||
謝謝你的美好|嚴爵/Yen-J|2010|zh||
追尋|嚴爵/Yen-J|2010|zh||
那你呢|宇宙人/Cosmos People|2015|zh||
往前|宇宙人/Cosmos People|2015|zh||
兩人雨天|宇宙人/Cosmos People|2015|zh||
接下來如何|Hello Nico|2015|zh||
在我愛你之前|艾怡良/Eve Ai|2012|zh||
大齡女子|彭佳慧/Julia Peng|2015|zh||
曾經瘋狂|滅火器/Fire EX.|2016|zh||
夜空中最亮的星|鄧紫棋/G.E.M.|2016|zh||
拋物線|蔡健雅/Tanya Chua|2009|zh||
親愛的|潘瑋柏/Will Pan|2009|zh||
疼愛|蕭敬騰/Jam Hsiao|2008|zh||
不搭|李榮浩/Ronghao Li|2014|zh||
哎呀|李榮浩/Ronghao Li|2014|zh||
失憶|梁靜茹/Fish Leong|2006|zh||
別再驚動愛情|張棟樑/Nicholas Teo張棟樑|2011|zh||
低調/低调|張棟樑/Nicholas Teo張棟樑|2009|zh||
空鞦韆/空秋千|林宇中|2007|zh||
案發現場|林宇中|2009|zh||
蒼蠅的淚滴|林宇中|2007|zh||
餘興節目|林宇中|2007|zh||
春雨裡洗過的太陽|王力宏/Leehom Wang|2008|zh||
永遠的第一天|王力宏/Leehom Wang|2006|zh||
當我想你的時候|汪峰/Wang Feng|2009|zh||
你的愛是什麼形狀/你的愛是什麼形狀 - 電視劇《飛魚高校生》插曲|蔣卓嘉/GJ|2016|zh||
填空|家家/Jia Jia|2012|zh||
幸福就好/幸福就好 - <我租了一個情人>片尾曲|蘇盈之/Soo Wincci|2012|zh||
過得去/過得去 - <我租了一個情人>插曲|蘇盈之/Soo Wincci|2012|zh||
不能不想她|唐禹哲|2008|zh||
愚人節|陳乃榮|2009|zh||
內傷/内伤|Eric Lin|2012|zh||
我瘋你|Wu Jia Hui|2021|zh||
爆炸的沉默|郭采潔/Amber Kuo|2012|zh||
花一開就相愛吧|林依晨|2009|zh||
美好的旅行|林依晨|2009|zh||
原來你就在我身邊|蕭閎仁/Hsiao Hung-Jen|2008|zh||
王寶釧苦守寒窯十八年|蕭閎仁/Hsiao Hung-Jen|2008|zh||
血腥愛情故事|張惠妹/A-Mei Chang|2015|zh||
穿越時空愛上你|自由發揮|2013|zh||
寶萊情緣|自由發揮|2011|zh||
低迴|楊宗緯/Aska Yang|2013|zh||
分手說愛你|陳芳語/Kimberley Chen|2013|zh||
戀愛演習|柯有綸/Alan Kuo|2005|zh||
不知道|強辯|2007|zh||
我還是愛著你|MP魔幻力量/Magic Power|2014|zh||
我無法不愛你/我無法不愛你 電視劇「重返20歲」插曲 - 電視劇「重返20歲」插曲|MP魔幻力量/Magic Power|2016|zh||
你是我最親愛的|MP魔幻力量/Magic Power|2011|zh||
苦茶/苦茶 (feat. 黑澀會美眉)|Lollipop F|2007|zh||
怎麼還不愛/怎麼還不愛(雀躍狂愛版) 三立偶像劇[料理高校生]片尾曲 (with 余楓)|Rosie Yang|2015|zh||
Cake By The Ocean|DNCE|2015|en||
心型圈|蔡依林/JOLIN|2006|zh||
情歌沒有告訴你|梁靜茹/Fish Leong|2010|zh||
愛情之所以為愛情|梁靜茹/Fish Leong|2009|zh||
還是好朋友|古巨基/Leo Ku|2008|zh||
愛太遙遠/愛太遙遠(OT:Nuh Ae Gae Nan Na Ae Gae Nun)|范逸臣/Fan Yi Chen|2004|zh||
Love Story|范逸臣/Fan Yi Chen|2006|zh||
你一直在心中|吳莫愁|2015|zh||
請比我愛她|柯震東/Kai Ko|2011|zh||
請讓我繼續喜歡你|柯震東/Kai Ko|2011|zh||
愛你戒不掉|柯震東/Kai Ko|2011|zh||
一千零一夜|蜜雪薇琪|2006|zh||
靠近|元衛覺醒|2004|zh||
鬥魚|元衛覺醒|2004|zh||
分手禮|元衛覺醒|2006|zh||
像個小孩|元衛覺醒|2006|zh||
記得愛|阿沁|2007|zh||
我不懂|阿沁|2007|zh||
吻雨|Stella Huang|2004|zh||
曖昧|侯湘婷|2001|zh||
就這樣嗎|BY2|2013|zh||
一萬小時|宇宙人/Cosmos People|2015|zh||
不哭|王心凌/Cyndi Wang|2011|zh||
PILLOWTALK|ZAYN|2016|en||
復刻回憶|薛凱琪/Fiona Sit|2008|yue||
那年下雪的時候|BY2|2015|zh||
斷/斷(Duan)|太妃堂toffee|2012|zh||
Special Person|方大同/Khalil Fong|2014|zh||
Fool|林宥嘉/Yoga Lin|2012|zh||
心雨|周杰倫/Jay Chou|2006|zh||
You Better Not Think About Me|田馥甄/Hebe Tien|2013|zh||
Unrequited|林宥嘉/Yoga Lin|2012|zh||
自然醒|林宥嘉/Yoga Lin||zh||
愛就是咖哩|嚴爵/Yen-J|2010|zh||
相愛後動物感傷|徐佳瑩/LaLa Hsu|2016|zh||
The Middle|Jimmy Eat World|2001|en||
簡簡單單|林俊傑/JJ Lin|2005|zh||
不簡單|宇宙人/Cosmos People|2016|zh||
拔河|梁漢文/Edmond Leung|2015|yue||
How Deep Is Your Love|the bird and the bee|2007|en||
聽說聽說|藍又時/Shadya Lan|2016|zh||
太傻了|藍又時/Shadya Lan|2016|zh||
芥末可樂|蕭閎仁/Hsiao Hung-Jen|2010|zh||
Take Your Time|Sam Hunt|2014|en||
直接|劉若英/Rene Liu|2010|zh||
小女孩|張芸京|2012|zh||
於是呢|邱振哲/Pika Chiu|2016|zh||
太陽|邱振哲/Pika Chiu|2016|zh|tiktok|
陪妳過假日|Leo王|2016|zh||
感謝你曾來過/感谢你曾来过|阿涵|2019|zh||
再見只是陌生人|莊心妍/Ada Zhuang|2019|zh||
一直想著他/一直想着他|莊心妍/Ada Zhuang|2019|zh||
等一個人到老|陳彥允|2015|zh||
嗜愛動物|Mixer|2020|zh||
麋途|Mixer|2015|zh||
你的情歌/你的情歌 (電影《你的情歌》主題曲)|TANK/TANK 呂建忠|2019|zh||
Who|Seth Power|2017|en||
廢廢|Mixer|2020|zh||
夏日漱石/夏日漱石（Summer Cozy Rock）|橘子海/Orange Ocean|2019|zh||
Wrong Love|madyson boehm|2023|en||
You were.|胡恂舞/Sabrina 胡恂舞|2022|zh||
祝你餘生皆荒涼/祝你余生皆荒凉/祝你余生皆荒凉（无人爱你一场）|司雨非|2016|zh||
would you be mine?|Tyson Yoshi|2024|en||
Child's Heart|ame_no_parade|2020|jp||
圍牆花園/围墙花园|陳默之/陈默之|2022|zh||
幻想|黃霄雲|2023|zh||
你比日落更浪漫|陸傑awr/陆杰awr|2023|zh||
Turn The Page|Sam Lin|2023|en||
用情|GAI周延|2023|zh||
小孩|羅森濤/罗森涛|2024|zh||
三個字/三个字|阿冗|2021|zh||
未發送/未发送|阿冗|2021|zh||
與我無關|阿冗|2020|zh|ktv|
也曾想走進你的心底|陳零九/Nine Chen|2024|zh||
摺疊過的思念/折叠过的思念|杜宣達/杜宣达|2023|zh||
無法想像|嚴爵/Yen-J|2011|zh||
Tenderly|Brigt|2019|en||
就是我愛你|彭于晏|2010|zh||
drunk text|Henry Moodie|2022|en||
浪人的…|張震嶽/Zhang Zhen Yue|2025|zh||
綠色/绿色|陳雪凝/陈雪凝|2019|zh|tiktok,sad|
你的答案|阿冗|2019|zh|tiktok,cheer|
星辰大海|黃霄雲/黄霄雲|2021|zh|tiktok|
四季予你|程響/程响|2021|zh|tiktok|
他只是經過/他只是经过|h3R3|2020|zh|tiktok|
熱愛105°C的你/热爱105°C的你|阿肆|2019|zh|tiktok,crush|
飛鳥和蟬/飞鸟和蝉|任然|2020|zh|tiktok,ktv|
我們不一樣/我们不一样|大壯/大壮|2017|zh|tiktok|
刪了吧/删了吧|煙(許佳豪)/烟(许佳豪)|2020|zh|tiktok,sad|
午夜夢迴|TRASH|2016|zh||
兩顆星星|李權哲|2017|zh||
神探|丁世光|2017|zh||
不用大腦|宇宙人|2017|zh||
如果我們還在一起|宇宙人|2017|zh||
你的行李|謝震廷|2015|zh||
很想很想你|謝震廷|2015|zh||
酒店關門之後|鄭宜農|2017|zh||
Hide & Seek/Hide & Seek (feat. 熊仔Poetek)|李權哲|2017|zh||
你不會說|李權哲|2017|zh||
夜貓組|夜貓組|2016|zh||
I Gave Up|Barefoot McCoy|2016|en||
別問很可怕|J.Sheon|2017|zh||
Hotel Ceiling|Rixton|2014|en||
掰掰女孩|李洛洋|2017|zh||
菸癮|胡凱兒|2018|zh||
愚人|Theseus 忒修斯|2018|zh||
夜行性動物/夜行性動物 (徐珮芬詩集同名主題曲)|法蘭|2019|zh||
醉難寫的歌|Mary See the Future 先知瑪莉|2013|zh||
Thank Me Later|Anna of the North|2019|en||
Never Not|LAUV|2018|en||
Normal|Sasha Alex Sloan|2018|en||
Falling|Harry Styles|2019|en||
還想要|我走指南路|2020|zh||
Fallin' All in You|Shawn Mendes|2018|en||
3: 00 Am|Finding Hope|2017|en||
別再想見我|許光漢|2020|zh||
對不起我做不到答應了你的事|康士坦的變化球|2020|zh||
更迭|康士坦的變化球|2020|zh||
骨力走傱|拍謝少年|2017|tw||
Room 335|LINION|2018|en||
無題|拍謝少年|2012|tw||
台十七|拍謝少年|2012|tw||
深海的你|拍謝少年|2012|tw||
你愛咱的無仝款|拍謝少年|2021|tw||
歹勢中年|拍謝少年|2021|tw||
百百人生/百百人生 (feat. the Huiting 陳惠婷)|拍謝少年|2021|tw||
山盟|拍謝少年|2021|tw||
走建國路回家但後座少ㄌ泥|多多 x 以捷|2021|zh||
生活袂曉過|美秀集團|2018|tw||
Aim High|9m88|2019|en||
FaceTime|Karencici|2018|en||
我毋是刁故意|青虫 aoi|2020|tw||
皆可|田馥甄|2020|zh||
成為一個厲害的普通人/成為一個厲害的普通人 (feat. 呂士軒)|陳珊妮|2019|zh||
諷刺的情書|田馥甄|2020|zh||
太空人|吳青峰|2019|zh||
破吉他|張震嶽|2013|zh||
藍色的你/藍色的你 (《比悲傷更悲傷的故事》影集版 插曲)|宇宙人|2021|zh||
我還繞著你在旋轉|宇宙人|2022|zh||
摔碎/摔碎 (《華燈初上》插曲) [feat. 鳳小岳]|法蘭|2022|zh||
做夢的人/做夢的人 (Bonus Track)|美秀集團|2021|zh||
想不起你的名字|LINION|2020|zh||
花園裡的流星雨|Karencici|2021|zh||
一天/一天 (電視劇《想見你》插曲)|YELLOW黃宣|2019|zh||
白鯨|美秀集團|2021|zh||
SUNSHINE|雲端司機 CLOUDRIVER|2021|zh||
繼續向前行|滅火器|2016|tw||
Really Slo|Kyl Aries|2019|en||
nervous|lullaboy|2018|en||
過分浪漫|ERIKA & WANMEI|2022|zh||
同個世界/同個世界 (bilibili & Disney《正義的算法》片尾曲)|J.Sheon|2022|zh||
隔壁/隔壁 (feat. 狗柏)|張伍|2021|zh||
我要你愛|美秀集團|2021|zh||
Dancing with my phone|HYBS|2021|en||
後照鏡|怕胖團|2019|zh||
角色留給你|法蘭|2022|zh||
PRINCESS|The Crane|2022|en||
憂愁|小安|2003|zh||
拉麵公子|The Crane|2022|zh||
敦化南路|Gummy B|2023|zh||
信號無法傳送|Theseus 忒修斯|2023|zh||
房間|鐵擊|2022|zh||
知道你過得不太好我就放心了/知道你過得不太好我就放心了 (feat. Teezy)|Marz23|2021|zh||
乘著無人光影的遠行|田馥甄|2023|zh||
說不出口/說不出口 (feat. 伍佰)|楊乃文|2023|zh||
風光少年兄|阿跨面|2023|tw||
流出海口的河|康士坦的變化球|2023|zh||
UMAMI|SIRUP, The Crane & whoosh|2023|en||
你不會一輩子的愛上我|Tyson Yoshi|2023|zh||
Nothing to You|ZUHAIR & Josiah Saav|2020|en||
決定不想你|9m88|2023|zh||
深深地|鄭宜農|2019|zh||
Forever Young|艾怡良|2018|zh||
Ladies and gentlemen we are floating in space|Spiritualized|1997|en||
愛情懸崖|周杰倫|2003|zh||
天涯過客|周杰倫|2014|zh||
我們到底算什麼|徐暐翔|2023|zh||
走走|李榮浩|2024|zh||
偷偷想念你/偷偷想念你 (feat. 方晨)|斑恩|2024|zh||
你聽得到|周杰倫|2003|zh||
好久不見|周杰倫|2010|zh||
伊斯坦堡|周杰倫|2000|zh||
聽見下雨的聲音|周杰倫|2014|zh||
最後的戰役|周杰倫|2002|zh||
預感|陳奕迅|1997|zh||
Goodbyes/Goodbyes (feat. Young Thug)|Post Malone|2019|en||
分裂|周杰倫|2002|zh||
我落涙 . 情緒零碎|周杰倫|2010|zh||
倒影|周杰倫|2022|zh||
我想要擁有你/我想要擁有你 (Netflix影集《影后》插曲)|小男孩樂團|2024|zh||
蘇麗珍|方大同|2006|zh||
入夢|wannasleep|2021|zh||
才子|熊仔|2022|zh||
床母記號|美秀集團|2024|tw||
關於小熊|蛋堡|2009|zh||
I Want You|蛋堡|2010|zh||
一二三|田馥甄|2025|zh||
blue|Keshi|2019|en||
名字|李榮浩|2024|zh||
雙重人格|王ADEN|2024|zh||
搬家|張震嶽|2025|zh||
感情勒索|張震嶽|2025|zh||
不曾寧靜的夜|宇宙人|2025|zh||
死結|李玖哲|2008|zh||
春風吹|方大同|2005|zh||
節約用愛|DIOR 大穎|2025|zh||
想和你看五月的晚霞:夏日續章|陳華|2025|zh||
大霧|詹宇琦|2013|zh||
可有可無|佛跳牆|2019|zh||
跟悲傷結了帳|Gareth.T & 攬佬SKAI ISYOURGOD|2025|zh||
紙花/紙花 (音樂劇《釧兒》宣傳曲) [feat. 張芳瑜]|美秀集團|2025|tw||
別說再見|Juice Boy & Tyson Yoshi|2025|zh||
不在乎|icyball 冰球樂團|2025|zh||
無慣例的早晨|洪佩瑜|2022|zh||
只能到這裡|魚翔Yu Xiang|2025|zh||
無窮|吳汶芳|2017|zh||
Have You Ever|mindfreakk!|2021|en||
一萬公里外的你|Juice Boy|2025|zh||
可是你知道嗎|Jocelyn 9.4.0|2025|zh||
一半一半|Top Barry & INDEcompany|2026|zh||
BLAME ON ME|Gummy B|2025|zh||
誰稀罕|周杰倫|2026|zh||
鄉間的路|周杰倫|2026|zh||
第七封信|陳默之|2023|zh||
黑白畫映|張學友|2004|zh||
比昨天更想念你|李宜柏PAULYBLEE|2025|zh||
安全感|王力宏|2001|zh||
冷水澡|黃立行|2000|zh||
無神論/無神論 (中文版)|黃立行|2006|zh||
續集|劉德華|2002|zh||
你身邊|黃立行|2000|zh||
比我對你更好的人|汪佩蓉|2005|zh||
夏天|李玖哲|2010|zh||
五月十一彼下埔|沈文程|2024|tw||
放手|汪佩蓉|2001|zh||
紫外線 2.0|Dizzy Dizzo 蔡詩芸|2026|zh||
意外|小宇 宋念宇|2026|zh||
老朋友|黃奇斌|2026|tw||
欲落未落|DIOR 大穎|2026|zh||
那片海灘|郭家瑋|2026|zh||
The Man Who Can't Be Moved|The Script|2008|en||
魚|李宜柏PAULYBLEE|2026|zh||
無路用的人/無路用的人 (feat. 滅火器 & 阿跨面)|馬克SAVAGE.M|2024|tw||
等無|美秀集團|2026|tw||
書籤|美秀集團|2026|zh||
大火車|美秀集團|2026|tw||
大樹公|青虫 aoi|2020|tw||
一遍兩遍|8lak 張鈞 & INHON|2026|zh||
大展鴻圖|攬佬SKAI ISYOURGOD|2025|zh|tiktok,rap|
求佛|誓言|2006|zh|tiktok,sad|
你的酒館對我打了烊|陳雪凝|2019|zh|tiktok,sad|
小星星|汪蘇瀧|2010|zh|ktv,crush|
凍結|林俊傑|2003|zh|ktv,sad|
西界|林俊傑|2007|zh|ktv,sad|
我的秘密|鄧紫棋|2010|zh|ktv,crush|
牽心萬苦|謝和弦|2011|zh|ktv,sad|
LOCAL|玖壹壹|2020|tw|party,ktv|
終於說出口|小宇|2008|zh
還簡單的多|小宇|2008|zh
練愛|小宇|2009|zh
慣性取暖|小宇|2017|zh
座位|承桓|2025|zh
我真的會哭|承桓|2023|zh
平衡木|理想混蛋|2019|zh
路過晴朗|汪蘇瀧|2026|zh
愛的可能|葉蒨文|2003|zh
心．洞|陳勢安|2011|zh
不習慣喊痛|陳勢安|2011|zh
再痛也沒關係|陳勢安|2013|zh
連輸入法都記得你|陳勢安|2024|zh
失重前幸福|艾薇|2020|zh
癡心無名氏|艾薇|2023|zh
`;

/* ===== 4. 延伸曲目（較冷門，只有選「全部歌曲」才會出） ===== */
window.MORE_SONGS = `
美人計|蔡依林|2009|zh||
水手怕水|周杰倫|2011|zh||
騎士精神|蔡依林|2003|zh||
忍者|周杰倫|2001|zh|rap|
半獸人|周杰倫|2003|zh|rap|
亂舞春秋|周杰倫|2004|zh|rap|
你們要快樂|李聖傑|2004|zh||
我懂了她|李聖傑|2004|zh||
你走了|李聖傑|2004|zh||
遠走高飛|李聖傑|2004|zh||
眼底星空|李聖傑|2006|zh||
很想說|李聖傑|2006|zh||
關於妳的歌/關於你的歌|李聖傑|2006|zh||
Angel|李聖傑|2006|zh||
記得嗎|李聖傑|2006|zh||
重來|李聖傑|2006|zh||
靠近|李聖傑|2008|zh||
光年|李聖傑|2008|zh||
不完美|李聖傑|2008|zh||
原諒我沒有說|李聖傑|2009|zh||
最痛的感受|李聖傑|2009|zh||
偷幸福|李聖傑|2009|zh||
幸福移動|李聖傑|2009|zh||
眼淚成詩|孫燕姿|2004|zh||
第一天|孫燕姿|2004|zh||
完美的一天|孫燕姿|2005|zh||
當冬夜漸暖|孫燕姿|2002|zh||
隱形人|孫燕姿|2003|zh||
是時候|孫燕姿|2011|zh||
絲路|梁靜茹|2005|zh||
美麗人生|梁靜茹|2004|zh||
龍的傳人|王力宏|2000|zh||
蓋世英雄|王力宏|2005|zh||
在梅邊|王力宏|2005|zh||
竹林深處|王力宏|2004|zh||
不可能錯過你|王力宏|1998|zh||
再見|鄧紫棋|2015|zh||
新的心跳|鄧紫棋|2015|zh||
差不多姑娘|鄧紫棋|2019|zh||
Walk on Water|鄧紫棋|2019|zh||
摩天動物園|鄧紫棋|2019|zh||
岩石裡的花|鄧紫棋|2018|zh||
單行的軌道|鄧紫棋|2015|zh||
瞬間|鄧紫棋|2015|zh||
盲點|鄧紫棋|2015|zh||
一路逆風|鄧紫棋|2015|zh||
於是|鄧紫棋|2015|zh||
多美麗|鄧紫棋|2019|zh||
你不是第一個離開的人|鄧紫棋|2022|zh||
GLORIA|鄧紫棋|2022|zh||
夜的盡頭|鄧紫棋|2022|zh||
冰河時代|鄧紫棋|2022|zh||
方圓幾里|薛之謙|2013|zh||
其實|薛之謙|2013|zh||
有沒有|薛之謙|2013|zh||
一半|薛之謙|2016|zh||
初學者|薛之謙|2016|zh||
我好像在哪見過你|薛之謙|2016|zh||
下雨了|薛之謙|2016|zh||
動物世界|薛之謙|2017|zh||
違背的青春|薛之謙|2018|zh||
怪咖|薛之謙|2018|zh||
木偶人|薛之謙|2019|zh||
慢半拍|薛之謙|2019|zh||
這麼久沒見|薛之謙|2019|zh||
耗盡|薛之謙|2020|zh||
愛相隨|周華健|1990|zh||
怕黑|周華健|1993|zh||
我是真的付出我的愛|周華健|1988|zh||
忘憂草|周華健|1999|zh||
難念的經|周華健|1997|zh|ost|古裝劇:天龍八部
傷心的歌|周華健|1991|zh||
心的方向|周華健|1986|zh||
最真的夢|周華健|1996|zh||
Ring Ring Ring|S.H.E|2003|zh||
Remember|S.H.E|2003|zh||
天灰|S.H.E|2002|zh||
ENCORE|S.H.E|2004|zh||
我愛你|S.H.E|2005|zh||
SHERO|S.H.E|2010|zh||
痛快|S.H.E|2003|zh||
二十二|陶喆|2002|zh||
討厭紅樓夢|陶喆|1997|zh||
心亂飛|陶喆|1999|zh||
Angel|陶喆|1997|zh||
王八蛋|陶喆|2002|zh||
樂之路|陶喆|2003|zh||
但願人長久|王菲|1995|zh||
天空|王菲|1994|zh||
胡思亂想|王菲|1994|zh||
原鄉人|鄧麗君|1980|zh||
小村之戀|鄧麗君|1978|zh||
外婆|周杰倫|2004|zh||
哭不出來|張惠妹|1997|zh||
不顧一切|張惠妹|2000|zh||
真實|張惠妹|2001|zh||
發燒|張惠妹|2001|zh||
也許明天|張惠妹|2004|zh||
一眼瞬間|張惠妹|2006|zh||
偷故事的人|張惠妹|2015|zh||
To Hebe|田馥甄|2010|zh||
LOVE!|田馥甄|2010|zh||
我想我不會愛你|田馥甄|2010|zh||
離島|田馥甄|2010|zh||
你太猖狂|田馥甄|2010|zh||
超級瑪麗|田馥甄|2010|zh||
沒有管理員的公寓|田馥甄|2010|zh||
My Love|田馥甄|2011|zh||
懸日|田馥甄|2020|zh||
人間煙火|田馥甄|2020|zh||
請你給我好一點的情敵|田馥甄|2016|zh||
理想情人|楊丞琳|2005|zh|ost|偶像劇:惡魔在身邊
只想愛你|楊丞琳|2005|zh||
單眼皮|楊丞琳|2005|zh||
不見|楊丞琳|2005|zh||
乖不乖|楊丞琳|2005|zh||
慶祝|楊丞琳|2006|zh||
過敏|楊丞琳|2006|zh||
任意門|楊丞琳|2007|zh||
In Your Eyes|楊丞琳、羅志祥|2009|zh|ost|偶像劇:海派甜心
青春鬥|楊丞琳|2010|zh|ost|偶像劇:海派甜心
想幸福的人|楊丞琳|2011|zh||
點水|楊丞琳|2014|zh||
我想愛|楊丞琳|2014|zh||
眼色|林宥嘉|2008|zh||
伯樂|林宥嘉|2008|zh||
心酸|林宥嘉|2009|zh||
勉強幸福|林宥嘉|2012|zh||
火焰小溪|林宥嘉|2018|zh||
別讓我走遠|林宥嘉|2019|zh|ost|台劇:我們與惡的距離
誰不想|林宥嘉|2024|zh||
少女|林宥嘉|2024|zh||
代客求婚|林宥嘉|2024|zh||
一家人相親相愛|林宥嘉|2024|zh||
愛情的盡頭|伍佰|1996|zh|rock|
牽掛|伍佰|1996|zh|rock|
控制狂|蘇打綠|2009|zh|rock|
他夏了夏天|蘇打綠|2009|zh|rock|
空氣中的視聽與幻覺|蘇打綠|2004|zh|rock|
雙手插口袋|頑童MJ116|2014|zh|rap|
壞鄰居|頑童MJ116|2014|zh|rap|
偷客兄|頑童MJ116|2014|zh|rap|
How We Roll|頑童MJ116|2008|zh|rap|
辣台妹|頑童MJ116|2017|zh|rap|
Life's a Struggle|宋岳庭|2002|zh|rap|
超大行李|兄弟本色|2016|zh|rap|
免費教學錄影帶|周杰倫|2003|zh|rap|
雙刀|周杰倫|2003|zh|rap|
將軍|周杰倫|2004|zh|rap|
四面楚歌|周杰倫|2005|zh|rap|
Fly Out|兄弟本色|2016|zh|rap|
當我們混在一起|兄弟本色|2016|zh|rap|
Jungle|頑童MJ116|2014|zh|rap|
敞篷車|頑童MJ116|2014|zh|rap|
Just Believe|頑童MJ116|2014|zh|rap|
Super Duper|頑童MJ116|2014|zh|rap|
水喔水喔|大支|2002|zh|rap|
我不是饒舌歌手|Marz23|2019|zh|rap|
天的創作|瘦子E.SO|2019|zh|rap|
Journey|張韶涵|2003|zh|ost|偶像劇:海豚灣戀人
暴風雨|Toro|2004|zh|ost|偶像劇:雪天使
忘了愛|Toro|2004|zh|ost|偶像劇:雪天使
風雲變色|K ONE、5566|2004|zh|ost|偶像劇:紫禁之巔
聽見|方雅賢|2005|zh|ost|偶像劇:惡作劇之吻
勇敢的幸福|Sweety|2005|zh|ost|偶像劇:綠光森林
孤單心事|藍又時|2005|zh|ost|偶像劇:終極一班
完美情人|183 Club|2006|zh|ost|偶像劇:愛情魔髮師
黃昏曉|王心凌|2006|zh|ost|偶像劇:微笑Pasta
曾經太年輕|藍又時|2006|zh|ost|台劇:白色巨塔
Goodbye My Love|何俊明|2007|zh|ost|偶像劇:放羊的星星
出神入化|飛輪海|2007|zh|ost|偶像劇:終極一家
我的快樂|錦繡二重唱|2008|zh|ost|偶像劇:命中注定我愛你
沿海地帶|弦子|2008|zh|ost|偶像劇:天堂來的孩子
我們都傻|楊丞琳|2011|zh|ost|偶像劇:醉後決定愛上你
野玫瑰|范逸臣、中孝介|2008|zh|ost|電影:海角七號
不說|李榮浩|2016|zh|ost|電影:誰的青春不迷茫
送你一朵小紅花|趙英俊|2020|zh|ost|電影:送你一朵小紅花
逍遙嘆|胡歌|2005|zh|ost|古裝劇:仙劍奇俠傳
此生不換|青鳥飛魚|2009|zh|ost|古裝劇:仙劍奇俠傳三
菩薩蠻|姚貝娜|2011|zh|ost|古裝劇:甄嬛傳
紅顏劫|姚貝娜|2011|zh|ost|古裝劇:甄嬛傳
劍心|張杰|2014|zh|ost|古裝劇:古劍奇譚
不可說|霍建華、趙麗穎|2015|zh|ost|古裝劇:花千骨
三生三世|張杰|2017|zh|ost|古裝劇:三生三世十里桃花
雪落下的聲音|陸虎|2018|zh|ost|古裝劇:延禧攻略
無羈|肖戰、王一博|2019|zh|ost|古裝劇:陳情令
左手指月|薩頂頂|2018|zh|ost|古裝劇:香蜜沉沉燼如霜
上海一九四三|周杰倫|2001|zh||
米蘭的小鐵匠|周杰倫|2002|zh||
麥芽糖|周杰倫|2004|zh||
學貓叫|小潘潘、小峰峰|2018|zh|party,tiktok|
野狼disco|寶石Gem|2019|zh|party,tiktok|
少年|夢然|2019|zh|grad,tiktok|
瘦瘦的|梁靜茹|2005|zh||
Fly Away|梁靜茹|2003|zh||
黑夜問白天|林俊傑|2017|zh||
藉口|周杰倫|2004|zh||
浪漫手機|周杰倫|2005|zh||
藍色風暴|周杰倫|2005|zh||
龍戰騎士|周杰倫|2002|zh||
啟程|范瑋琪|2002|zh|grad|
沿海公路的出口|S.H.E|2004|zh||
愛我的資格|S.H.E|2002|zh||
喜歡你沒道理|張韶涵|2006|zh|crush|
他不懂|張杰|2013|zh|sad|
從沒去過巴塞隆納|告五人|2019|zh|indie,rock|
你不屬於我|周興哲|2021|zh|sad|
受夠|周興哲|2020|zh|sad|
分飛|徐懷鈺|2000|zh|sad|
失戀萬歲|蘇慧倫|1994|zh|sad|
愛的天國|王心凌|2004|zh|ost|偶像劇:天國的嫁衣
愛情加油|王心凌|2004|zh|ost|偶像劇:天國的嫁衣
我和你|劉歡、Sarah Brightman|2008|zh|sport|
捉泥鰍|包美聖|1978|zh|folk|
歡顏|齊豫|1979|zh|folk|
微風往事|鄭怡|1981|zh|folk|
廟會|王夢麟|1980|zh|folk|
小雨中的回憶|劉藍溪|1977|zh|folk|
抉擇|蔡琴|1980|zh|folk|
拜訪春天|施孝榮|1980|zh|folk|
你那好冷的小手|銀霞|1978|zh|folk|
偶然|陳秋霞|1976|zh|folk|
My Jinji|落日飛車|2016|en|indie|
海浪|deca joins|2018|zh|indie|
爛泥|草東沒有派對|2016|zh|indie,rock|
他們說我是沒有用的年輕人|好樂團|2014|zh|indie|
美好的事可不可以發生在我身上|康士坦的變化球|2020|zh|indie|
我們會更好的|A-Lin|2011|zh||
以前，以後/以前以後/以前 以後|A-Lin|2009|zh||
P.S. 我愛你/PS我愛你/P.S.我愛你|A-Lin|2008|zh||
今晚你想念的人是不是我|A-Lin|2008|zh||
分手需要練習的|A-Lin|2009|zh||
罪惡感|A-Lin|2014|zh||
難得孤寂|A-Lin|2014|zh||
我心已打烊|A-Lin|2014|zh||
我都記得|A-Lin|2015|zh||
天若有情|A-Lin|2016|zh|ost|陸劇:錦繡未央
未單身|A-Lin|2017|zh||
你點的歌救了我|A-Lin|2017|zh||
一直走|A-Lin|2017|zh||
最佳男主角|A-Lin|2017|zh||
恰好|A-Lin|2018|zh|ost|電影:功夫聯盟
千尋|A-Lin|2021|zh|ost|陸劇:千古玦塵
天亮之前|A-Lin|2023|zh|ost|台劇:八尺門的辯護人
撲火|A-Lin|2023|zh||
我和我追逐的夢|劉德華|1991|zh||
回憶的沙漏|鄧紫棋|2008|zh||
灰姑娘的眼淚|王心凌|2003|zh||
On My Way|王心凌|2003|zh||
Baby Baby Tell Me|王心凌|2003|zh||
戀愛節奏|王心凌|2004|zh||
木馬屠城記|王心凌|2005|zh||
翹翹板|王心凌|2005|zh||
打起精神來|王心凌|2005|zh||
愛情城堡|王心凌|2005|zh||
愛的滑翔翼|王心凌|2005|zh||
Woosa Woosa|王心凌|2006|zh||
想和你|王心凌|2006|zh||
飄飄|王心凌|2007|zh||
愛上了就不得了|王心凌|2007|zh||
因為是你|王心凌|2008|zh||
失戀歌迷黨|王心凌|2008|zh||
黏黏黏黏|王心凌|2011|zh||
任性情人|王心凌|2012|zh||
愛不愛|王心凌|2012|zh||
劈你的雷正在路上|王心凌|2020|zh||
拯救世界|八三夭|2008|zh|rock|
來去夏威夷|八三夭|2008|zh|rock|
不是男人|八三夭|2012|zh|rock|
本色|八三夭|2012|zh|rock|
夜貓|八三夭|2012|zh|rock|
瘋子|八三夭|2012|zh|rock|
鋼鐵人|八三夭|2014|zh|rock|
大逃殺|八三夭|2014|zh|rock|
無誠勿愛|八三夭|2014|zh|rock|
我怎麼哭了|八三夭|2014|zh|rock|
搖勒搖勒|八三夭|2014|zh|rock|
怪物|八三夭|2014|zh|rock|
超級偶像|八三夭|2014|zh|rock|
水星逆行|八三夭|2014|zh|rock|
老教室|八三夭|2014|zh|rock|
認真就輸了|八三夭|2015|zh|rock|
玩滑板的孩子不會變壞|八三夭|2016|zh|rock|
翻白眼|八三夭|2016|zh|rock|
不關你的事|八三夭|2016|zh|rock|
我不想改變世界 我只想不被世界改變|八三夭|2016|zh|rock|
老媽最常說的十句話|八三夭|2016|zh|rock|
飢餓遊戲|八三夭|2016|zh|rock|
世界上最危險的東西就是希望|八三夭|2016|zh|rock|
小心肝|八三夭|2016|zh|rock|
廢話語錄|八三夭|2016|zh|rock|
末日鬧鐘|八三夭|2017|zh|rock|
一事無成的偉大|八三夭|2018|zh|rock|
致青春|八三夭|2018|zh|rock|
蠢蛋|八三夭|2019|zh|rock|
外婆的告別式|八三夭|2019|zh|rock|
淵明|盧廣仲|2006|zh||
啊!! 大岩壁|盧廣仲|2007|zh||
寂寞考|盧廣仲|2008|zh||
Que te pasa 你在幹嘛?|盧廣仲|2008|zh||
無敵鐵金剛|盧廣仲|2008|zh||
破氣球|盧廣仲|2008|zh||
好想要揮霍|盧廣仲|2008|zh||
別殺我|盧廣仲|2008|zh||
校園美女2008|盧廣仲|2008|zh||
最寂寞的時候|盧廣仲|2009|zh||
OH YEAH!!!|盧廣仲|2009|zh||
聽見了嗎?|盧廣仲|2009|zh||
七天|盧廣仲|2009|zh||
再見勾勾|盧廣仲|2009|zh||
I No|盧廣仲|2009|zh||
開心餐廳|盧廣仲|2009|zh||
愛情習作|盧廣仲|2009|zh||
風雨|盧廣仲|2009|zh||
吉米寶貝|盧廣仲|2009|zh||
Nice to Meet You|盧廣仲|2010|zh||
蚊子|盧廣仲|2010|zh||
慢靈魂|盧廣仲|2011|zh||
不想去遠方|盧廣仲|2011|zh||
藍寶|盧廣仲|2011|zh||
After Dinner|盧廣仲|2011|zh||
就像白癡一樣|盧廣仲|2011|zh||
別在我睡著的時候打電話給我|盧廣仲|2011|zh||
梅西好朋友|盧廣仲|2011|zh||
再見了, 阿法迪斯|盧廣仲|2011|zh||
壞掉了|盧廣仲|2011|zh||
只有夜來香|盧廣仲|2012|zh||
清晨巴士|盧廣仲|2012|zh||
校園歌手|盧廣仲|2012|zh||
飛魚|蘇打綠|2004|zh|rock|
頻率|蘇打綠|2005|zh|rock|
是我的海|蘇打綠|2005|zh|rock|
你喔!|蘇打綠|2005|zh|rock|
被雨困住的城市|蘇打綠|2006|zh|rock|
暫時失控|蘇打綠|2006|zh|rock|
背著你|蘇打綠|2006|zh|rock|
符號|蘇打綠|2006|zh|rock|
這天|蘇打綠|2007|zh|rock|
相信|蘇打綠|2007|zh|rock|
愛人動物|蘇打綠|2008|zh|rock|
日光|蘇打綠|2009|zh|rock|
近未來|蘇打綠|2009|zh|rock|
早點回家|蘇打綠|2009|zh|rock|
狂熱|蘇打綠|2009|zh|rock|
交響夢|蘇打綠|2009|zh|rock|
融雪之前|蘇打綠|2009|zh|rock|
蟬想|蘇打綠|2009|zh|rock|
十年一刻|蘇打綠|2010|zh|rock|
當我們一起走過|蘇打綠|2011|zh|rock|
燕窩|蘇打綠|2011|zh|rock|
如果凝結就是愛|蘇打綠|2011|zh|rock|
小時候|蘇打綠|2013|zh|rock|
天邊|張韶涵|2004|zh||
我的最愛|張韶涵|2004|zh||
真愛冒險|張韶涵|2004|zh||
吶喊|張韶涵|2004|zh||
都只因為你|張韶涵|2004|zh||
明明愛你|張韶涵|2004|zh||
聽見月光|張韶涵|2004|zh||
手心的太陽|張韶涵|2004|zh||
猜不透|張韶涵|2004|zh||
復活節|張韶涵|2004|zh||
靜不下來|張韶涵|2004|zh||
潘朵拉|張韶涵|2006|zh||
真的|張韶涵|2006|zh||
愛情旅程|張韶涵|2006|zh||
香水百合|張韶涵|2006|zh||
驚天動地|張韶涵|2006|zh||
永晝|張韶涵|2006|zh||
其實很愛你|張韶涵|2006|zh||
C大調|張韶涵|2007|zh||
不痛|張韶涵|2007|zh||
幻想愛|張韶涵|2007|zh||
樣子|張韶涵|2007|zh||
你要不要吃哈密瓜|告五人|2017|zh|indie,rock|
獨角獸|告五人|2017|zh|indie,rock|
迷霧之子|告五人|2017|zh|indie,rock|
愛在夏天|告五人|2018|zh|indie,rock|
鹿|告五人|2019|zh|indie,rock|
法蘭西多士|告五人|2019|zh|indie,rock|
紅|告五人|2019|zh|indie,rock|
夜裡無星|告五人|2019|zh|indie,rock|
不具名的花|告五人|2019|zh|indie,rock|
果然你還是|告五人|2019|zh|indie,rock|
跳海|告五人|2019|zh|indie,rock|
簡答題|告五人|2019|zh|indie,rock|
驕傲的鯨魚|告五人|2019|zh|indie,rock|
運氣來得若有似無|告五人|2020|zh|indie,rock|
同樣一個你|告五人|2020|zh|indie,rock|
又到天黑|告五人|2023|zh|indie,rock|
我無法克制自己|告五人|2023|zh|indie,rock|
遠距離戀愛|告五人|2023|zh|indie,rock|
你所到之處 (就下雨)|告五人|2023|zh|indie,rock|
愛你我沒問題|告五人|2023|zh|indie,rock|
小丫頭|蕭煌奇|2002|zh||
偶然的那一天|蕭煌奇|2002|zh||
逆風|蕭煌奇|2002|zh||
逆風飛翔|蕭煌奇|2006|zh||
他的風箏|蕭煌奇|2006|zh||
相信我是真的|蕭煌奇|2006|zh||
紅色太陽|蕭煌奇|2006|zh||
只能勇敢|蕭煌奇|2011|zh||
好運的男人|蕭煌奇|2011|zh||
孤獨的和弦|蕭煌奇|2011|zh||
另眼相看|蕭煌奇|2011|zh||
不傷人|蕭煌奇|2011|zh||
好好先生|蕭煌奇|2013|zh||
簡單的快樂|蕭煌奇|2013|zh||
蓮子心|蕭煌奇|2013|zh||
男人有淚|蕭煌奇|2013|zh||
讓|蕭煌奇|2015|zh||
死心了沒有|蕭煌奇|2016|zh||
晚安|蕭煌奇|2018|zh||
候鳥|蕭煌奇|2019|zh||
天亮就分手|蕭煌奇|2019|zh||
暫停時光|蕭煌奇|2019|zh||
給親愛的你|蕭煌奇|2019|zh||
說故事的歌|蕭煌奇|2022|zh||
內傷|蕭煌奇|2022|zh||
一直被愛著|蕭煌奇|2024|zh||
回憶引力|蕭煌奇|2024|zh||
全世界失眠|陳奕迅|2001|zh||
不如這樣|陳奕迅|2001|zh||
愛是懷疑|陳奕迅|2001|zh||
謝謝儂|陳奕迅|2002|zh||
沒有手機的日子|陳奕迅|2002|zh||
聖誕結|陳奕迅|2003|zh||
Last Order|陳奕迅|2003|zh||
寂寞讓你更快樂|陳奕迅|2003|zh||
我們都寂寞|陳奕迅|2003|zh||
煙味|陳奕迅|2007|zh||
愛是一本書|陳奕迅|2007|zh||
倒帶人生|陳奕迅|2008|zh||
心的距離|陳奕迅|2009|zh||
Baby Song|陳奕迅|2011|zh||
陰天快樂|陳奕迅|2014|zh||
可以了|陳奕迅|2014|zh||
娛樂天空|陳奕迅|2014|zh||
披風|陳奕迅|2017|zh||
誰來剪月光|陳奕迅|2017|zh||
床上的黑洞|陳奕迅|2017|zh||
I Do|陳奕迅|2016|zh||
胡同裡有隻貓|溫嵐|1999|zh||
第六感|溫嵐|1999|zh||
不告而別|溫嵐|1999|zh||
荒唐|溫嵐|1999|zh||
你越壞我越愛|溫嵐|1999|zh||
北斗星|溫嵐|2001|zh||
眼淚知道|溫嵐|2001|zh||
Can U Feel It|溫嵐|2001|zh||
蒲公英|溫嵐|2001|zh||
仰望天空|溫嵐|2001|zh||
藍色雨|溫嵐|2002|zh||
走|溫嵐|2002|zh||
冰河|溫嵐|2002|zh||
地獄天使|溫嵐|2002|zh||
不吵不鬧|溫嵐|2002|zh||
祝我生日快樂|溫嵐|2004|zh||
海灘|溫嵐|2004|zh||
人來瘋|溫嵐|2004|zh||
主動|溫嵐|2001|zh||
離不開他|溫嵐|2005|zh||
愛回溫|溫嵐|2005|zh||
滿月|溫嵐|2005|zh||
同手同腳|溫嵐|2007|zh||
熱浪|溫嵐|2007|zh||
傻瓜|溫嵐|2007|zh||
口袋|溫嵐|2007|zh||
刺蝟|溫嵐|2009|zh||
我全都相信|溫嵐|2009|zh||
忍不住原諒|溫嵐|2012|zh||
手印|溫嵐|2012|zh||
一個人生活|溫嵐|2012|zh||
道歉信|溫嵐|2013|zh||
倆倆相忘|辛曉琪|1994|zh||
別問舊傷口|辛曉琪|1994|zh||
深情難了|辛曉琪|1994|zh||
忘川|辛曉琪|1994|zh||
當我身旁有你在|辛曉琪|1994|zh||
走過|辛曉琪|1994|zh||
戒痕|辛曉琪|1994|zh||
說謊的女人|辛曉琪|1994|zh||
風中的花|辛曉琪|1994|zh||
愛過以後|辛曉琪|1994|zh||
遺忘|辛曉琪|1995|zh||
懸崖|辛曉琪|1995|zh||
荒唐|辛曉琪|1995|zh||
沸點|辛曉琪|1995|zh||
這一次|辛曉琪|1995|zh||
愛上他不只是我的錯|辛曉琪|1996|zh||
忐忑|辛曉琪|1996|zh||
女人何苦為難女人|辛曉琪|1997|zh||
愛情餘味|辛曉琪|1997|zh||
承認|辛曉琪|1998|zh||
執著|辛曉琪|1998|zh||
每個女人|辛曉琪|1998|zh||
在你背影守候|辛曉琪|1989|zh||
無聲雨|辛曉琪|1999|zh||
讓你去飛|辛曉琪|1999|zh||
永遠|辛曉琪|2001|zh||
童話|辛曉琪|2001|zh||
幸福背後|辛曉琪|2001|zh||
我也會愛上別人的|辛曉琪|2004|zh||
愛的回答|辛曉琪|2007|zh||
你還記得愛情嗎|辛曉琪|2007|zh||
明白|辛曉琪|2016|zh||
忘了時間的鐘|古巨基|1997|zh||
小指|古巨基|1997|zh||
從前情人好嗎|古巨基|1997|zh||
換日線|古巨基|1997|zh||
回憶公路|古巨基|1997|zh||
喜歡|古巨基|1999|zh||
心裡有數|古巨基|1999|zh||
破吉他|古巨基|1999|zh||
夜空的精靈|古巨基|2000|zh||
尋寶|古巨基|2000|zh||
好想好想|古巨基|2001|zh||
煙雨濛濛|古巨基|2001|zh||
小甜蜜|古巨基|2008|zh||
還是一個人|古巨基|2008|zh||
我們的彩虹|古巨基|2008|zh||
我還是你的|古巨基|2008|zh||
相信相依|張信哲|1989|zh||
難以抗拒你容顏|張信哲|1992|zh||
有一點動心|張信哲、劉嘉玲|1994|zh||
不要對他說|張信哲|1995|zh||
忘情忘愛|張信哲|1995|zh||
只有你|張信哲|1995|zh||
假裝有你|張信哲|1995|zh||
我是真的愛你|張信哲|1995|zh||
我們愛這個錯|張信哲|1995|zh||
難道|張信哲|1994|zh||
曾經愛過|張信哲|1995|zh||
知道|張信哲|1995|zh||
太想愛你|張信哲|1996|zh||
我是真的|張信哲|1996|zh||
用情|張信哲|1997|zh||
受罪|張信哲|1997|zh||
直覺|張信哲|1997|zh||
回來|張信哲|1999|zh||
兩個人的森林|張信哲|1999|zh||
愛不留|張信哲|2000|zh||
我能相信|張信哲|2000|zh||
有個人想我就好|張信哲|2001|zh||
下一個永遠|張信哲|2004|zh||
習慣寂寞|張信哲|2004|zh||
做你的男人|張信哲|2006|zh||
說謊|張信哲|2006|zh||
我最愛的女人|張信哲|2014|zh||
空出來的時間剛好拿來寂寞|張信哲|2012|zh||
愛你的宿命|張信哲|2014|zh||
還愛還愛|張信哲|2014|zh||
愛你沒錯|張信哲|2014|zh||
時間都去哪兒了|張信哲|2017|zh||
幾個永遠都不夠|張信哲|2017|zh||
沒資格難過|張信哲|2019|zh||
突然想起你|蕭亞軒|1999|zh||
Cappuccino|蕭亞軒|1999|zh||
沒有人|蕭亞軒|1999|zh||
甩啦甩啦|蕭亞軒|1999|zh||
愛是個壞東西|蕭亞軒|1999|zh||
多愛自己一下|蕭亞軒|1999|zh||
你來 你走|蕭亞軒|1999|zh||
窗外的天氣|蕭亞軒|2000|zh||
薔薇|蕭亞軒|2000|zh||
夜|蕭亞軒|2000|zh||
雨季中|蕭亞軒|2000|zh||
給我重新愛你的機會|蕭亞軒|2000|zh||
我愛你那麼多|蕭亞軒|2001|zh||
下一次戀愛|蕭亞軒|2001|zh||
明天|蕭亞軒|2001|zh||
天使暫時離開|蕭亞軒|2001|zh||
秘密|蕭亞軒|2001|zh||
因為你|蕭亞軒|2002|zh||
插曲|蕭亞軒|2002|zh||
我們的寂寞|蕭亞軒|2002|zh||
問自己|蕭亞軒|2002|zh||
我喜歡你快樂|蕭亞軒|2002|zh||
笑著愛你|蕭亞軒|2002|zh||
他和她的故事|蕭亞軒|2002|zh||
吻|蕭亞軒|2002|zh||
穿越時空遇見你|蕭亞軒|2002|zh||
想念聖誕節|蕭亞軒|2002|zh||
開始飛吧|蕭亞軒|2002|zh||
離境|蕭亞軒|2002|zh||
地下鐵|蕭亞軒|2003|zh||
愛情通關密語|蕭亞軒|2003|zh||
幸福的地圖|蕭亞軒|2003|zh||
一輩子做你的女孩|蕭亞軒|2003|zh||
進行式|蕭亞軒|2003|zh||
想到你|蕭亞軒|2003|zh||
愛上愛|蕭亞軒|2003|zh||
不配|蕭亞軒|2003|zh||
表白|蕭亞軒|2006|zh||
Honey Honey Honey|蕭亞軒|2006|zh||
後來的我們|蕭亞軒|2006|zh||
我要的世界|蕭亞軒|2006|zh||
兩個人的寂寞|蕭亞軒|2008|zh||
你看不見的地方|蕭亞軒|2008|zh||
閃閃惹人愛|蕭亞軒|2009|zh||
坦白|蕭亞軒|2009|zh||
鑽石糖|蕭亞軒|2009|zh||
倒數|蕭亞軒|2009|zh||
我們多久沒牽手|蕭亞軒|2009|zh||
錯的人|蕭亞軒|2010|zh||
瀟灑小姐|蕭亞軒|2010|zh||
讓愛飛起來|蕭亞軒|2010|zh||
愛不離手|蕭亞軒|2011|zh||
逞強|蕭亞軒|2011|zh||
遺失的心跳|蕭亞軒|2012|zh||
有愛到就好|蕭亞軒|2012|zh||
不解釋親吻|蕭亞軒|2014|zh||
浪漫來襲|蕭亞軒|2014|zh||
愛面前誰都17歲|蕭亞軒|2014|zh||
不如先慶祝能在一起|蕭亞軒|2020|zh||
往日情|李玟|1996|zh||
愛我久一點|李玟|1996|zh||
每一次想你|李玟|1997|zh||
等愛降落|李玟|1997|zh||
愛你是我的自由|李玟|1997|zh||
我的翅膀|李玟|1997|zh||
伊甸園|李玟|1997|zh||
過完冬季|李玟|1998|zh||
真想見到你|李玟|1998|zh||
暗示|李玟|1998|zh||
Sunny Day|李玟|1998|zh||
好心情|李玟|1998|zh||
答案|李玟|1998|zh||
默默愛你|李玟|1998|zh||
你是我的 Super Man|李玟|1998|zh||
亮亮的承諾|李玟|1998|zh||
不愛你了|李玟|1998|zh||
錯覺|李玟|1998|zh||
美麗笨女人|李玟|1998|zh||
寵物|李玟|1998|zh||
訊息|李玟|1998|zh||
都是流行歌曲的錯|李玟|1998|zh||
再見一面|李玟|1999|zh||
完整|李玟|1999|zh||
你是愛我的|李玟|1999|zh||
魔鏡|李玟|1999|zh||
美男子|李玟|1999|zh||
我依然是你的情人|李玟|1994|zh||
愛你在每一天|李玟|2000|zh||
真情人|李玟|2000|zh||
愛你愛到|李玟|2000|zh||
撒野|李玟|2000|zh||
誰的香水味|李玟|2000|zh||
我的快樂不為誰|李玟|2000|zh||
當愛成碎片|李玟|2000|zh||
你問|李玟|2000|zh||
不變的諾言|李玟|2001|zh||
I'm Still In Love|李玟|2001|zh||
Baby對不起|李玟|2001|zh||
So Crazy|李玟|2001|zh||
藍天|李玟|2001|zh||
愛琴海|李玟|2002|zh||
有你就夠了|李玟|2002|zh||
寵物男孩|李玟|2002|zh||
第九夜|李玟|2006|zh||
愛在85°C|李玟|2006|zh||
要定你|李玟|2006|zh||
危險情人|李玟|2006|zh||
冥想愛|李玟|2008|zh||
我愛看電影|李玟|2009|zh||
流轉|李玟|2009|zh||
愛要現在|李玟|2009|zh||
美麗的主題曲|李玟|2009|zh||
能不能|李玟|2013|zh||
叩叩|李玟|2013|zh||
斷了|李玟|2019|zh||
就是喜歡你|張震嶽|1993|zh|rock|
想你的心情|張震嶽|1993|zh|rock|
討厭夏天|張震嶽|1993|zh|rock|
花開了沒有|張震嶽|1994|zh|rock|
怎麼辦|張震嶽|1997|zh|rock|
你會等我嗎|張震嶽|1997|zh|rock|
喝酒|張震嶽|1997|zh|rock|
改變|張震嶽|1997|zh|rock|
分手的人|張震嶽|1997|zh|rock|
不要再談戀愛|張震嶽|1997|zh|rock|
這個下午很無聊|張震嶽|1997|zh|rock|
分手吧|張震嶽|1998|zh|rock|
勇氣|張震嶽|1998|zh|rock|
自由|張震嶽|1998|zh|rock|
乾妹妹|張震嶽|1998|zh|rock|
愛不要停擺|張震嶽|1998|zh|rock|
愛情你我他|張震嶽|1998|zh|rock|
原諒|張震嶽|1998|zh|rock|
在凌晨|張震嶽|2000|zh|rock|
一開始就沒退路|張震嶽|2000|zh|rock|
想太多|張震嶽|2000|zh|rock|
離開|張震嶽|2000|zh|rock|
只是朋友|張震嶽|2002|zh|rock|
等我有一天|張震嶽|2002|zh|rock|
我給的愛|張震嶽|2004|zh|rock|
我會想念妳|張震嶽|2004|zh|rock|
捨不得|張震嶽|2004|zh|rock|
失去|張震嶽|2004|zh|rock|
關於我們之間的事|張震嶽|2004|zh|rock|
山上的女孩|張震嶽|2005|zh|rock|
小宇|張震嶽|2007|zh|rock|
路口|張震嶽|2007|zh|rock|
很難|張震嶽|2007|zh|rock|
就讓這首歌|張震嶽|2007|zh|rock|
小星星|張震嶽|2007|zh|rock|
有一天|張震嶽|2011|zh|rock|
兩手空空|張震嶽|2011|zh|rock|
我想要的感覺|張震嶽|2011|zh|rock|
無名的情歌|張震嶽|2013|zh|rock|
抱著你|張震嶽|2013|zh|rock|
走慢一點點|張震嶽|2013|zh|rock|
我家門前有大海|張震嶽|2013|zh|rock|
別哭小女孩|張震嶽|2013|zh|rock|
遠走高飛|張震嶽|2019|zh|rock|
跟著感覺走|張震嶽|2025|zh|rock|
梅雨季|張震嶽|2025|zh|rock|
四季天|戴佩妮|2000|zh||
習慣這樣|戴佩妮|2000|zh||
不想|戴佩妮|2000|zh||
透氣|戴佩妮|2000|zh||
猜不透|戴佩妮|2000|zh||
非賣品|戴佩妮|2000|zh||
忽然|戴佩妮|2001|zh||
日期|戴佩妮|2001|zh||
簡單|戴佩妮|2001|zh||
愛過|戴佩妮|2002|zh||
一九九九|戴佩妮|2002|zh||
時間快轉|戴佩妮|2002|zh||
等你回來|戴佩妮|2002|zh||
我還是很愛你|戴佩妮|2002|zh||
水中央|戴佩妮|2003|zh||
防空洞|戴佩妮|2004|zh||
辛德瑞拉|戴佩妮|2004|zh||
黑眼圈|戴佩妮|2004|zh||
愛瘋了|戴佩妮|2005|zh||
往前飛|戴佩妮|2005|zh||
試探|戴佩妮|2005|zh||
遊樂園|戴佩妮|2005|zh||
好想|戴佩妮|2005|zh||
小小|戴佩妮|2006|zh||
單身潛逃|戴佩妮|2006|zh||
淡水河邊|戴佩妮|2006|zh||
一個人的行李|戴佩妮|2006|zh||
窗外|戴佩妮|2006|zh||
原諒我就是這樣的女生|戴佩妮|2009|zh||
兩難|戴佩妮|2009|zh||
吹嗶嗶|戴佩妮|2009|zh||
回家路上|戴佩妮|2011|zh||
愛在被愛之前|戴佩妮|2011|zh||
你怎麼可以安心的睡著|戴佩妮|2013|zh||
純屬意外|戴佩妮|2013|zh||
鋼琴鍵|戴佩妮|2016|zh||
賊|戴佩妮|2016|zh||
被動的觀眾|戴佩妮|2022|zh||
我嚮往|戴佩妮|2022|zh||
雙生火焰|戴佩妮|2024|zh||
別再想見我|戴佩妮|2024|zh||
你會不會變|江美琪|1999|zh||
別哭|江美琪|1999|zh||
迷魂陣|江美琪|1999|zh||
有個男生為我哭|江美琪|1999|zh||
鏡子聯想曲|江美琪|1999|zh||
我多麼羨慕你|江美琪|1999|zh||
你那邊是晴天|江美琪|1999|zh||
第二眼美女|江美琪|1999|zh||
維他命|江美琪|1999|zh||
雙手的溫柔|江美琪|2000|zh||
上帝的幫助|江美琪|2000|zh||
我又想起你|江美琪|2000|zh||
如影隨形|江美琪|2000|zh||
悄悄話|江美琪|2000|zh||
照片|江美琪|2000|zh||
想起|江美琪|2001|zh||
凝望|江美琪|2001|zh||
寂寞飛行|江美琪|2001|zh||
在我身邊|江美琪|2001|zh||
我知道我會哭|江美琪|2001|zh||
天使的愛情|江美琪|2001|zh||
夜的詩人|江美琪|2002|zh||
東京鐵塔的幸福|江美琪|2002|zh||
對你而言|江美琪|2002|zh||
揮霍愛人的耐性|江美琪|2002|zh||
別在我離開你之前離開我|江美琪|2002|zh||
緩慢的愛|江美琪|2002|zh||
朋友的朋友|江美琪|2003|zh||
你不公平|江美琪|2003|zh||
只有這麼一輩子|江美琪|2003|zh||
不會太久|江美琪|2004|zh||
我愛夏卡爾|江美琪|2005|zh||
是否這就是愛情|江美琪|2005|zh||
房間|江美琪|2012|zh||
愛情的重量|江美琪|2012|zh||
面具|江美琪|2014|zh||
我們都是有歌的人|江美琪|2018|zh||
關於失去|江美琪|2024|zh||
我喜歡|周蕙|1999|zh||
預言|周蕙|1999|zh||
思念的翅膀|周蕙|1999|zh||
空白|周蕙|1999|zh||
我看|周蕙|1999|zh||
討厭自己|周蕙|1999|zh||
相遇太早|周蕙|2000|zh||
替身|周蕙|2000|zh||
話題|周蕙|2000|zh||
換季|周蕙|2000|zh||
事到如今|周蕙|2000|zh||
愛過不傷心|周蕙|2000|zh||
不哭|周蕙|2000|zh||
溫度|周蕙|2000|zh||
寂寞城市|周蕙|2002|zh||
別對我太好|周蕙|2002|zh||
瞬間|周蕙|2002|zh||
隱形|周蕙|2002|zh||
只能做朋友|周蕙|2002|zh||
終點|周蕙|2002|zh||
我很快樂|周蕙|2002|zh||
愛情無關是非|周蕙|2003|zh||
流域|周蕙|2003|zh||
收藏|周蕙|2003|zh||
該忘了你對不對|周蕙|2007|zh||
等待花季|周蕙|2007|zh||
發現|周蕙|2007|zh||
守約|周蕙|2009|zh||
老地方|周蕙|2009|zh||
不愛了也是一種愛|周蕙|2011|zh||
我不是你的唯一|周蕙|2011|zh||
幸福的可能|周蕙|2011|zh||
我看見的世界|周蕙|2013|zh||
我們還會相遇|周蕙|2013|zh||
多餘的寂寞|周蕙|2013|zh||
哪兒|周蕙|2020|zh||
千千萬萬個你|周蕙|2020|zh||
我一個人唱歌|周蕙|2025|zh||
愛要怎麼說|伍思凱|1988|zh||
離開我|伍思凱|1988|zh||
最好不要再想我|伍思凱|1988|zh||
等著你愛著你|伍思凱|1989|zh||
整個世界的寂寞|伍思凱|1989|zh||
愛我不要太多|伍思凱|1989|zh||
當我開始愛你|伍思凱|1989|zh||
青鳥|伍思凱|1989|zh||
這條路你陪我走|伍思凱|1989|zh||
我最愛的朋友|伍思凱|1990|zh||
生日快樂|伍思凱|1989|zh||
我真的很不錯|伍思凱|1990|zh||
寂寞公路|伍思凱|1990|zh||
相知|伍思凱|1990|zh||
一顆心交給誰|伍思凱|1991|zh||
住在我的心裡|伍思凱|1991|zh||
最愛是你|伍思凱|1993|zh||
一半|伍思凱|1993|zh||
愛情釀的酒|伍思凱|1993|zh||
且行且珍惜|伍思凱|1993|zh||
思念原來是一杯醇酒|伍思凱|1993|zh||
愛與愁|伍思凱|1994|zh||
愛全給了你|伍思凱|1994|zh||
風的獨白|伍思凱|1993|zh||
你愛誰|伍思凱|1996|zh||
記得|伍思凱|1996|zh||
舞月光|伍思凱|1997|zh||
突然的寂寞|伍思凱|1997|zh||
怎麼做朋友|伍思凱|1999|zh||
愛上每一個你|伍思凱|1999|zh||
不准寂寞|伍思凱|1999|zh||
愛的鋼琴手|伍思凱|2002|zh||
美麗的錯誤|伍思凱|2002|zh||
學會快樂|伍思凱|2003|zh||
收集|伍思凱|2007|zh||
秋天別來|伍思凱|2007|zh||
故事的第一行|伍思凱|2009|zh||
淺藍深藍|伍思凱|2009|zh||
九號球|五月天|2003|zh|rock|
生活|五月天|1999|zh|rock|
愛情的模樣|五月天|1999|zh|rock|
嘿!我要走了|五月天|1999|zh|rock|
透露|五月天|1999|zh|rock|
終結孤單|五月天|2000|zh|rock|
明白|五月天|2000|zh|rock|
羅密歐與茱麗葉|五月天|2000|zh|rock|
反而|五月天|2000|zh|rock|
一顆蘋果|五月天|2001|zh|rock|
能不能不要說|五月天|2001|zh|rock|
相信|五月天|2001|zh|rock|
彩虹|五月天|2001|zh|rock|
純真|五月天|2001|zh|rock|
輕功|五月天|2003|zh|rock|
恆星的恆心|五月天|2003|zh|rock|
雌雄同體|五月天|2003|zh|rock|
阿姆斯壯|五月天|2003|zh|rock|
而我知道|五月天|2003|zh|rock|
賭神|五月天|2003|zh|rock|
別惹我|五月天|2003|zh|rock|
武裝|五月天|2003|zh|rock|
時光機|五月天|2003|zh|rock|
我們 (時時刻刻)|五月天|2003|zh|rock|
在這一秒|五月天|2003|zh|rock|
生命有一種絕對|五月天|2003|zh|rock|
小時候|五月天|2003|zh|rock|
小護士|五月天|2004|zh|rock|
讓我照顧你|五月天|2004|zh|rock|
約翰藍儂|五月天|2004|zh|rock|
回來吧|五月天|2004|zh|rock|
錯錯錯|五月天|2004|zh|rock|
晚安 地球人|五月天|2004|zh|rock|
超人|五月天|2004|zh|rock|
聖誕夜驚魂|五月天|2004|zh|rock|
牙關|五月天|2005|zh|rock|
亂世浮生|五月天|2005|zh|rock|
聽不到|五月天|2005|zh|rock|
為愛而生|五月天|2006|zh|rock|
我又初戀了|五月天|2006|zh|rock|
香水|五月天|2006|zh|rock|
摩托車日記|五月天|2006|zh|rock|
快樂很偉大|五月天|2006|zh|rock|
忘詞|五月天|2006|zh|rock|
寵上天|五月天|2006|zh|rock|
米老鼠|五月天|2006|zh|rock|
一千個世紀|五月天|2006|zh|rock|
抓狂|五月天|2007|zh|rock|
爆肝|五月天|2008|zh|rock|
噢買尬|五月天|2008|zh|rock|
我心中尚未崩壞的地方|五月天|2008|zh|rock|
春天的吶喊|五月天|2008|zh|rock|
夜訪吸血鬼|五月天|2008|zh|rock|
後青春期的詩|五月天|2008|zh|rock|
有些事現在不做 一輩子都不會做了|五月天|2011|zh|rock|
洗衣機|五月天|2011|zh|rock|
三個傻瓜|五月天|2011|zh|rock|
歪腰|五月天|2011|zh|rock|
倉頡|五月天|2011|zh|rock|
2012|五月天|2011|zh|rock|
成名在望|五月天|2016|zh|rock|
兄弟|五月天|2016|zh|rock|
人生有限公司|五月天|2016|zh|rock|
最好的一天|五月天|2016|zh|rock|
少年他的奇幻漂流|五月天|2016|zh|rock|
終於結束的起點|五月天|2016|zh|rock|
你說那C和弦就是...|五月天|2016|zh|rock|
因為你 所以我|五月天|2020|zh|rock|
如果你愛他|李聖傑|2002|zh||
不安|李聖傑|2002|zh||
想太多|李聖傑|2002|zh||
擁抱|李聖傑|2002|zh||
看見|李聖傑、蕭煌奇|2002|zh||
Now & Forever|李聖傑|2002|zh||
灰色地帶|李聖傑|2002|zh||
求你|李聖傑|2002|zh||
抓!愛情的兇手|李聖傑|2004|zh||
親愛妹妹的眼睛|李聖傑|2004|zh||
不顧一切的愛|李聖傑|2004|zh||
不是對手|李聖傑|2004|zh||
位置|李聖傑|2004|zh||
我以為|李聖傑|2006|zh||
就是現在|李聖傑|2006|zh||
聽,我愛妳|李聖傑|2006|zh||
收放自如|李聖傑|2008|zh||
關於情歌|李聖傑|2008|zh||
我可以|李聖傑|2008|zh||
萬人迷|李聖傑|2008|zh||
好想他|李聖傑|2008|zh||
親愛的|李聖傑|2008|zh||
古老的大鐘|李聖傑|2009|zh||
切歌|李聖傑|2009|zh||
抱歉|李聖傑|2009|zh||
花花世界|李聖傑|2009|zh||
明白|李聖傑|2009|zh||
祝你幸福|李聖傑|2014|zh||
過客|李聖傑|2014|zh||
我們相愛吧|李聖傑|2014|zh||
愛PP的秀|李聖傑|2014|zh||
FACE|李聖傑|2022|zh||
時尚大叔|李聖傑|2022|zh||
最美的遺憾|李聖傑|2022|zh||
塔圖|李聖傑|2022|zh||
複製貼上|李聖傑|2025|zh||
AI|李聖傑|2025|zh||
不勇敢|李聖傑|2025|zh||
我看見的未來|李聖傑|2025|zh||
晚成|李聖傑|2025|zh||
車位|李聖傑|2026|zh||
趁早|張宇|2005|zh|ktv|
替身|張宇|2001|zh||
男人的好|張宇|1997|zh||
愛都愛了|張宇|1995|zh||
猜心|張宇|1992|zh||
消息|張宇|1996|zh||
圓謊|張宇|1993|zh||
愛過境遷|張宇|1997|zh||
永遠的戀人|張宇|1998|zh||
離開|張宇|2003|zh||
面具|張宇|1995|zh||
我站在屋頂吹風|張宇|1997|zh||
長長久久|張宇|2001|zh||
荒廢|張宇|2003|zh||
大女人|張宇|1999|zh||
合影留念|張宇|1999|zh||
你的現在|張宇|1999|zh||
囚鳥|張宇|1997|zh||
一個人的天荒地老|張宇|1997|zh||
回心轉意|張宇|1997|zh||
只想遇到一個人|張宇|1997|zh||
陪你到天亮|張宇|1997|zh||
沙漠海|張宇|1997|zh||
我被情傷|張宇|1997|zh||
小小的太陽|張宇|1998|zh||
單戀一枝花|張宇|1998|zh||
一個人萬歲|張宇|1998|zh||
愛一個人好可怕|張宇|1998|zh||
愛是真的|張宇|1998|zh||
千金難買|張宇|1997|zh||
不過少個人來愛|張宇|1997|zh||
整個八月|張宇|1997|zh||
情歌難寫|張宇|1997|zh||
末路愛情|張宇|1997|zh||
大丈夫|張宇|2003|zh||
寂寞聖賢|張宇|2003|zh||
情有獨鍾|張宇|2000|zh||
桂花釀|張宇|2000|zh||
愛要讓全世界知道|張宇|1995|zh||
傘下|張宇|2008|zh||
心術|張宇|2012|zh||
我等你|劉若英|2000|zh||
人之初|劉若英|2000|zh||
四月天|劉若英|2000|zh||
坦白|劉若英|2000|zh||
我曾愛過一個男孩|劉若英|2001|zh||
年華|劉若英|2001|zh||
遺忘的城市|劉若英|2001|zh||
點亮橘子樹|劉若英|2001|zh||
她的溫柔|劉若英|2002|zh||
如果我有一雙翅膀|劉若英|2002|zh||
繼續 - 給15歲的自己|劉若英|2010|zh||
我不想念|劉若英|2010|zh||
風和日麗|劉若英|2010|zh||
花季未了|劉若英|1998|zh||
透明|劉若英|1998|zh||
最初的地方|劉若英|1998|zh||
幸福不是情歌|劉若英|2013|zh||
我在想你的時候睡著了/我在想你的时候睡着了|劉若英|2013|zh||
彼得潘|劉若英|2013|zh||
我很好|劉若英|2008|zh||
梔子花|劉若英|2008|zh||
我敢在你懷裡孤獨|劉若英|2015|zh||
相看兩不厭|劉若英|2015|zh||
各自安好|劉若英|2021|zh||
飛行日|劉若英|2021|zh||
不營業的日常|劉若英|2020|zh||
不要愛我|莫文蔚|1999|zh||
雙城故事|莫文蔚|1999|zh||
我想愛|莫文蔚|1999|zh||
天下大同|莫文蔚|2006|zh||
手|莫文蔚|2006|zh||
一個人睡|莫文蔚|2006|zh||
甜美生活|莫文蔚|2006|zh||
想一個男生|莫文蔚|1997|zh||
拆信|莫文蔚|1997|zh||
真的嗎|莫文蔚|1998|zh||
沒時間|莫文蔚|1998|zh||
懶得管|莫文蔚|2000|zh||
寂寞的戀人啊|莫文蔚|2000|zh||
兩個女孩|莫文蔚|2000|zh||
單人房雙人床|莫文蔚|2002|zh||
左岸,右轉|莫文蔚|2002|zh||
如果你是李白|莫文蔚|2002|zh||
愛情|莫文蔚|1998|zh||
不散,不見|莫文蔚|2014|zh||
時間裡的飛人|莫文蔚|2014|zh||
再見自己|莫文蔚|2014|zh||
寶貝|莫文蔚|2010|zh||
完美孤獨|莫文蔚|2010|zh||
執子之手|莫文蔚|2010|zh||
黑雨|莫文蔚|2003|zh||
如初之光|莫文蔚|2018|zh||
半生緣 (我們在這裡相遇)|莫文蔚|2018|zh||
黑白配|范瑋琪|2006|zh||
I Think I|范瑋琪|2005|zh||
一比一|范瑋琪|2005|zh||
鞦韆|范瑋琪|2005|zh||
最重要的決定|范瑋琪|2011|zh||
暮光|范瑋琪|2011|zh||
左上角的心跳|范瑋琪|2011|zh||
我不愛了|范瑋琪|2011|zh||
因為|范瑋琪|2000|zh||
我們是朋友|范瑋琪|2000|zh||
我的愛|范瑋琪|2003|zh||
天使的翅膀|范瑋琪|2001|zh||
那些花兒|范瑋琪|2003|zh||
有你真好|范瑋琪|2002|zh||
好寂寞|范瑋琪|2003|zh||
很久很久以後|范瑋琪|2016|zh||
大風吹|范瑋琪|2016|zh||
最親愛的你|范瑋琪|2012|zh||
路|范瑋琪|2012|zh||
灰色的彩虹|范瑋琪|2009|zh||
傻的可以|范瑋琪|2009|zh||
你是答案|范瑋琪|2007|zh||
如果愛|范瑋琪|2001|zh||
太陽|范瑋琪|2001|zh||
悄悄告訴你|范瑋琪|2013|zh||
傷痕|林憶蓮|1995|zh||
這些那些|林憶蓮|1995|zh||
有所謂|林憶蓮|1995|zh||
不愛的理由|林憶蓮|1995|zh||
失蹤|林憶蓮|2000|zh||
我坐在這裡|林憶蓮|2000|zh||
飛的理由|林憶蓮|2000|zh||
沒有人抽煙|林憶蓮|2000|zh||
對不起謝謝你|林憶蓮|2000|zh||
情人的眼淚|林憶蓮|1990|zh||
走在大街的女子|林憶蓮|1990|zh||
哈囉寂寞|林憶蓮|1990|zh||
寂寞流星群|林憶蓮|2000|zh||
聽說愛情回來過|林憶蓮|1995|zh||
誘惑的街|林憶蓮|1996|zh||
不許哭|林憶蓮|1996|zh||
不必在乎我是誰|林憶蓮|1993|zh||
鏗鏘玫瑰|林憶蓮|1999|zh||
紙飛機|林憶蓮|2001|zh||
無言歌|林憶蓮|2012|zh||
玫瑰香|林憶蓮|1994|zh||
幸福的風|楊宗緯|2008|zh||
讓|楊宗緯|2008|zh||
對愛渴望|楊宗緯|2008|zh||
重來好不好|楊宗緯|2008|zh||
回憶沙漠|楊宗緯|2008|zh||
存愛|楊宗緯|2008|zh||
忘了我|楊宗緯|2013|zh||
底細|楊宗緯|2011|zh||
想對你說|楊宗緯|2013|zh||
給未來的自己|楊宗緯|2008|zh||
我變了 我沒變|楊宗緯|2015|zh||
說給你聽|楊宗緯|2021|zh|ost|陸劇:你是我的榮耀
城外|蔡旻佑|2006|zh||
翻不完的夏天|蔡旻佑|2006|zh||
旋轉門|蔡旻佑|2006|zh||
熱氣球|蔡旻佑|2006|zh||
超人不在家|蔡旻佑|2006|zh||
夢不落帝國|蔡旻佑|2006|zh||
簡單|蔡旻佑|2006|zh||
我回來了|蔡旻佑|2008|zh||
阿姆斯壯|蔡旻佑|2008|zh||
The Love I Know|蔡旻佑|2008|zh||
沒有人要的孩子|蔡旻佑|2008|zh||
老地方|蔡旻佑|2008|zh||
我用一首Demo跟你告白XD|蔡旻佑|2008|zh||
台北21度C|蔡旻佑|2008|zh||
發光的簡訊|蔡旻佑|2009|zh||
打不倒男孩|蔡旻佑|2009|zh||
小乖乖|蔡旻佑|2009|zh||
你講的話|江蕙|2013|tw||
你著忍耐|江蕙|1983|tw||
人生的滋味|蔡佳麟、郭婷筠|2021|tw||
還鄉|江蕙|1984|tw||
不想伊|江蕙|1985|tw||
傷心的所在|江蕙|1986|tw||
褪色的戀情|江蕙|1987|tw||
雙面人|伍佰|2005|tw|rock|
釘子花|伍佰|2016|tw|rock|
蹦孔/磅空|伍佰|2016|tw|rock|
阿嬤的背影|許富凱|2011|tw||
癡心等待你|許富凱|2013|tw||
寫故事的人|許富凱|2015|tw||
心愛的別人的|許富凱|2012|tw||
愛情露水|許富凱|2013|tw||
住在阮心肝|許富凱|2025|tw||
無依無偎|許富凱|2017|tw||
港邊男兒|盧廣仲|2011|tw||
媽媽的背影|翁立友|2005|tw||
孤單才知痛|翁立友|2005|tw||
散場的空虛|翁立友|2005|tw||
自由自在|翁立友|2005|tw||
愛一回傷一回|翁立友|2005|tw||
雙人的舞步|翁立友|2005|tw||
痴情有啥意義|翁立友|2006|tw||
媽媽的話|翁立友|2006|tw||
情海茫茫|翁立友|2006|tw||
彩色人生|翁立友|2006|tw||
手中情|翁立友|2007|tw||
人心|翁立友|2007|tw||
思念的咖啡|翁立友|2007|tw||
暗相思|翁立友|2007|tw||
阮的心聲|翁立友|2007|tw||
愛情時鐘|翁立友|2007|tw||
熱戀時|翁立友|2007|tw||
尚水的伴|翁立友|2010|tw||
切仔麵|許富凱|2014|tw||
惦我身邊|許富凱|2014|tw||
鴨霸情歌|許富凱|2015|tw||
阿里加多|許富凱|2013|tw||
秋天的雨|許富凱|2014|tw||
縫夢|許富凱|2017|tw||
雄雄想起你|許富凱|2017|tw||
同款|許富凱|2017|tw||
熱傷風|許富凱|2018|tw||
愛到坎站|孫淑媚|2004|tw||
傷心車站|孫淑媚|2004|tw||
愈愛心愈重|孫淑媚|2004|tw||
無緣的花|孫淑媚|2004|tw||
破洞的雨衣|孫淑媚|2004|tw||
放你去|孫淑媚|2005|tw||
高雄港之戀|孫淑媚|2005|tw||
愛情的專線|孫淑媚|2005|tw||
多情猶原傷心|孫淑媚|2006|tw||
一步一錯|孫淑媚|2006|tw||
風中的誓言|孫淑媚|2007|tw||
風吹的暗暝|孫淑媚|2007|tw||
無聲的情歌|孫淑媚|2007|tw||
愛到絕望|孫淑媚|2007|tw||
最後的舞伴|孫淑媚|2007|tw||
三人世界|孫淑媚|2007|tw||
傷心傷一半|孫淑媚|2009|tw||
風中的思念|孫淑媚|2009|tw||
感情攏無退路|孫淑媚|2009|tw||
鴛鴦一場|蔡小虎|1996|tw||
愛你無罪|蔡小虎|1996|tw||
無緣的祝福|蔡小虎|2000|tw||
酒杯情|蔡小虎|2000|tw||
傷心小巷|蔡小虎|2000|tw||
賭情搏愛|蔡小虎|2001|tw||
疼你若生命|蔡小虎|2002|tw||
山盟海誓|蔡小虎|2002|tw||
一個人恰自由|蔡小虎|2002|tw||
春風陣陣吹|蔡小虎|2002|tw||
鄉土情|蔡小虎|2002|tw||
吃苦當作吃補|蔡小虎|2003|tw||
寂寞的蠟燭|蔡小虎|2003|tw||
無名戀歌|蔡小虎|2003|tw||
最癡情的人|蔡小虎|2003|tw||
鑽石手指|蔡小虎|2003|tw||
愛河戀歌|蔡小虎|2003|tw||
心痛的戀情|蔡小虎|2003|tw||
舊相片|蔡小虎|2003|tw||
愛情新天地|蔡小虎|2003|tw||
癡情男兒|蔡小虎|2003|tw||
天若光|蕭煌奇|2004|tw||
黑色吉他|蕭煌奇|2004|tw||
愛情雨|蕭煌奇|2004|tw||
一定要成功|蕭煌奇|2004|tw||
甲我跳舞好否|蕭煌奇|2007|tw||
愛這首歌|蕭煌奇|2007|tw||
愛你一世人|蕭煌奇|2007|tw||
唱歌乎恁聽|蕭煌奇|2007|tw||
國民學校|蕭煌奇|2007|tw||
袂做憨人|蕭煌奇|2007|tw||
小姐免歹勢|蕭煌奇|2007|tw||
板橋純情曲|蕭煌奇|2007|tw||
愛作夢的人|蕭煌奇|2009|tw||
阿母的情歌|蕭煌奇|2009|tw||
台灣味|蕭煌奇|2009|tw||
愛情卒仔|蕭煌奇|2009|tw||
囝仔伴|蕭煌奇|2009|tw||
斷線的吉他|蕭煌奇|2009|tw||
思念會驚|蕭煌奇|2011|tw||
情路無尾巷|蕭煌奇|2011|tw||
疼惜|蕭煌奇|2011|tw||
相思海岸|蕭煌奇|2011|tw||
出運啦|蕭煌奇|2011|tw||
你置佗|蕭煌奇|2011|tw||
阿爸的虱目魚|蕭煌奇|2011|tw||
命運點歌|蕭煌奇|2014|tw||
銀角仔|蕭煌奇|2014|tw||
阿公的舊皮衫|蕭煌奇|2014|tw||
感謝你愛我|蕭煌奇|2014|tw||
無人熟識的彼個人|蕭煌奇|2014|tw||
感情無地換|蕭煌奇|2014|tw||
人生我敬你一杯|蕭煌奇|2017|tw||
無聲的約束|蕭煌奇|2017|tw||
心愛冤仇人|蕭煌奇|2017|tw||
最美的路|蕭煌奇|2017|tw||
送予你的歌|蕭煌奇|2021|tw||
為愛做戇人|蕭煌奇|2021|tw||
朋友你現在好無|蕭煌奇|2021|tw||
虛華|蕭煌奇|2021|tw||
查某囡仔|蕭煌奇|2022|tw||
縫補傷的人|蕭煌奇|2024|tw||
做一個惜情軟心的人|蕭煌奇|2025|tw||
你攏無咧看|蕭煌奇|2025|tw||
阿爸彼是啥|蕭煌奇|2025|tw||
酒中月|王識賢|1995|tw||
抹擱愛別人|王識賢|1995|tw||
愛著一個無情的人|王識賢|1995|tw||
啊!傷心的話|王識賢|1995|tw||
你的心內寫著別人的名|王識賢|1995|tw||
多情的悲哀|王識賢|1995|tw||
悲歡夢|王識賢|1995|tw||
酒醉的恰恰|王識賢|1996|tw||
豬屠口的春天|王識賢|1996|tw||
青春的戀夢|王識賢|1996|tw||
離別的錄音帶|王識賢|1996|tw||
你是我的泊岸|王識賢|1996|tw||
頭殼疼|王識賢|1996|tw||
只要你越頭|王識賢|1998|tw||
惦惦離開你|王識賢|1998|tw||
等你倒返來|王識賢|1998|tw||
飲者之歌|王識賢|1998|tw||
我愛你最多|王識賢|1998|tw||
永遠乎咱作伙|王識賢|1998|tw||
愛情青紅燈|王識賢|1998|tw||
尚愛的人傷我尚重|王識賢|2000|tw||
麗娜|王識賢|2000|tw||
難分難離|王識賢|2000|tw||
一條情歌|王識賢|2000|tw||
燒酒歌|王識賢|2000|tw||
心愛的媽媽|王識賢|2000|tw||
腳踏車|王識賢|2001|tw||
悔不當初|王識賢|2001|tw||
舊路|王識賢|2001|tw||
愛你愛到老|王識賢|2001|tw||
四界攏是你|王識賢|2001|tw||
悲戀的公路|王識賢|2003|tw||
望中秋|王識賢|2003|tw||
浪子情|王識賢|2003|tw||
老電影|王識賢|2003|tw||
最後的雨聲|王識賢|2003|tw||
情難忘|王識賢|2004|tw||
斷線情|王識賢|2004|tw||
愛你的批紙|王識賢|2004|tw||
男人淚|王識賢|2005|tw||
愛你無藥醫|王識賢|2005|tw||
尾班火車|王識賢|2005|tw||
春樹暮雲|王識賢|2005|tw||
誰人愛妳親像我|王識賢|2006|tw||
黃昏的故鄉|王識賢|2006|tw||
永遠行逗陣|王識賢|2006|tw||
堅強|王識賢|2007|tw||
寄袂出的批|王識賢|2007|tw||
秋風孤影|王識賢|2007|tw||
一滴目屎一滴愛|王識賢|2007|tw||
老朋友|王識賢|2007|tw||
空白紙|王識賢|2007|tw||
醉中沙|王識賢|2009|tw||
往事夢一回|王識賢|2009|tw||
夏天的思念|王識賢|2026|tw||
Hosee|五月天|1999|tw|rock|
黑白講|五月天|1999|tw|rock|
I Love You 無望|五月天|1999|tw|rock|
風若吹|五月天|1999|tw|rock|
為什麼 (今日的愛情)|五月天|2000|tw|rock|
心中無別人|五月天|2000|tw|rock|
有你的將來|五月天|2000|tw|rock|
叫我第一名|五月天|2000|tw|rock|
雨眠|五月天|2000|tw|rock|
OK啦!|五月天|2001|tw|rock|
借問眾神明|五月天|2001|tw|rock|
永遠的永遠|五月天|2001|tw|rock|
啾啾啾|五月天|2001|tw|rock|
金多蝦|五月天|2005|tw|rock|
麥來亂|五月天|2005|tw|rock|
出頭天|五月天|2008|tw|rock|
純情憨慢仔|張宇|1999|tw||
永遠袂凍親像你|張宇|1997|tw||
今夜寒風冷酸酸|張宇|2000|tw||
唱乎自己聽|張宇|1995|tw||
可愛的查某|張宇|2008|tw||
Circle of Life|Elton John|1994|en|anime|動畫電影:獅子王
Under the Sea|Samuel E. Wright|1989|en|anime|動畫電影:小美人魚
Part of Your World|Jodi Benson|1989|en|anime|動畫電影:小美人魚
Colors of the Wind|Vanessa Williams|1995|en|anime|動畫電影:風中奇緣
Reflection|Christina Aguilera|1998|en|anime|動畫電影:花木蘭
I'll Make a Man Out of You|Donny Osmond|1998|en|anime|動畫電影:花木蘭
You'll Be in My Heart|Phil Collins|1999|en|anime|動畫電影:泰山
You've Got a Friend in Me|Randy Newman|1995|en|anime|動畫電影:玩具總動員
Do You Want to Build a Snowman?|Kristen Bell|2013|en|anime|動畫電影:冰雪奇緣
Into the Unknown|Idina Menzel、AURORA|2019|en|anime|動畫電影:冰雪奇緣2
How Far I'll Go|Auliʻi Cravalho|2016|en|anime|動畫電影:海洋奇緣
Remember Me|Miguel、Natalia Lafourcade|2017|en|anime|動畫電影:可可夜總會
Try Everything|Shakira|2016|en|anime,cheer|動畫電影:動物方城市
Accidentally in Love|Counting Crows|2004|en|anime,rock|動畫電影:史瑞克2
Surface Pressure|Jessica Darrow|2021|en|anime|動畫電影:魔法滿屋
How It's Done|HUNTR/X|2025|en|anime|動畫電影:KPop 獵魔女團
In Da Club|50 Cent|2003|en|rap|
The Real Slim Shady|Eminem|2000|en|rap|
Mockingbird|Eminem|2004|en|rap|
Hot in Herre|Nelly|2002|en|rap|
Dilemma|Nelly、Kelly Rowland|2002|en|rap|
Gold Digger|Kanye West|2005|en|rap|
Stronger|Kanye West|2007|en|rap|
HUMBLE.|Kendrick Lamar|2017|en|rap|
rockstar|Post Malone、21 Savage|2017|en|rap|
SICKO MODE|Travis Scott|2018|en|rap|
Thrift Shop|Macklemore、Ryan Lewis|2012|en|rap|
Can't Hold Us|Macklemore、Ryan Lewis|2012|en|rap|
Super Bass|Nicki Minaj|2011|en|rap|
Bodak Yellow|Cardi B|2017|en|rap|
Lollipop|Lil Wayne|2008|en|rap|
Airplanes|B.o.B、Hayley Williams|2010|en|rap|
Low|Flo Rida|2007|en|rap|
California Love|2Pac、Dr. Dre|1995|en|rap|
Still D.R.E.|Dr. Dre、Snoop Dogg|1999|en|rap|
Drop It Like It's Hot|Snoop Dogg、Pharrell Williams|2004|en|rap|
Jump|Kris Kross|1992|en|rap|
Industry Baby|Lil Nas X、Jack Harlow|2021|en|rap|
Lucid Dreams|Juice WRLD|2018|en|rap|
22|Taylor Swift|2012|en||
I Knew You Were Trouble|Taylor Swift|2012|en||
Bad Blood|Taylor Swift|2014|en||
Wildest Dreams|Taylor Swift|2014|en||
Look What You Made Me Do|Taylor Swift|2017|en||
cardigan|Taylor Swift|2020|en||
Enchanted|Taylor Swift|2010|en||
Treasure|Bruno Mars|2013|en||
Count on Me|Bruno Mars|2010|en||
Finesse|Bruno Mars|2017|en||
Versace on the Floor|Bruno Mars|2016|en|wed|
It Will Rain|Bruno Mars|2011|en|ost|電影:暮光之城：破曉
Young Girls|Bruno Mars|2012|en||
Leave the Door Open|Bruno Mars、Anderson .Paak|2021|en||
Nothin' on You|B.o.B、Bruno Mars|2010|en|rap|
Sour Candy|Lady Gaga、BLACKPINK|2020|en||
Kiss and Make Up|Dua Lipa、BLACKPINK|2018|en||
Beautiful in White|Shane Filan|2010|en|wed|
Fight Song|Rachel Platten|2015|en|cheer|
Hall of Fame|The Script、will.i.am|2012|en|cheer,sport|
Kiss Me|Ed Sheeran|2011|en||
Give Me Love|Ed Sheeran|2012|en||
Don't|Ed Sheeran|2014|en||
All of the Stars|Ed Sheeran|2014|en|ost|電影:生命中的美好缺憾
Galway Girl|Ed Sheeran|2017|en||
Happier|Ed Sheeran|2017|en||
Dive|Ed Sheeran|2017|en||
Supermarket Flowers|Ed Sheeran|2017|en||
Afterglow|Ed Sheeran|2020|en||
Eyes Closed|Ed Sheeran|2023|en||
Trouble|Coldplay|2000|en|rock|
Shiver|Coldplay|2000|en|rock|
Speed of Sound|Coldplay|2005|en|rock|
Talk|Coldplay|2005|en|rock|
Every Teardrop Is a Waterfall|Coldplay|2011|en|rock|
Charlie Brown|Coldplay|2011|en|rock|
Princess of China|Coldplay、Rihanna|2011|en|rock|
Magic|Coldplay|2014|en|rock|
Up&Up|Coldplay|2015|en|rock|
Higher Power|Coldplay|2021|en|rock|
Rock with You|Michael Jackson|1979|en||
Human Nature|Michael Jackson|1982|en||
Wanna Be Startin' Somethin'|Michael Jackson|1982|en||
Dirty Diana|Michael Jackson|1987|en||
Will You Be There|Michael Jackson|1991|en||
They Don't Care About Us|Michael Jackson|1995|en||
You Rock My World|Michael Jackson|2001|en||
Love Never Felt So Good|Michael Jackson|2014|en||
Hakuna Matata|Nathan Lane、Ernie Sabella|1994|en|anime|動畫電影:獅子王
Friend Like Me|Robin Williams|1992|en|anime|動畫電影:阿拉丁
Be Our Guest|Jerry Orbach、Angela Lansbury|1991|en|anime|動畫電影:美女與野獸
Kiss the Girl|Samuel E. Wright|1989|en|anime|動畫電影:小美人魚
The Bare Necessities/Bare Necessities|Phil Harris、Bruce Reitherman|1967|en|anime|動畫電影:森林王子
Supercalifragilisticexpialidocious|Julie Andrews、Dick Van Dyke|1964|en|anime|電影:歡樂滿人間
Strangers Like Me|Phil Collins|1999|en|anime|動畫電影:泰山
Life Is a Highway|Rascal Flatts|2006|en|anime|動畫電影:汽車總動員
Almost There|Anika Noni Rose|2009|en|anime|動畫電影:公主與青蛙
I See the Light|Mandy Moore、Zachary Levi|2010|en|anime|動畫電影:魔髮奇緣
For the First Time in Forever|Kristen Bell、Idina Menzel|2013|en|anime|動畫電影:冰雪奇緣
Love Is an Open Door|Kristen Bell、Santino Fontana|2013|en|anime|動畫電影:冰雪奇緣
You're Welcome|Dwayne Johnson|2016|en|anime|動畫電影:海洋奇緣
Speechless|Naomi Scott|2019|en|anime|電影:阿拉丁
Show Yourself|Idina Menzel、Evan Rachel Wood|2019|en|anime|動畫電影:冰雪奇緣2
Moon River|Audrey Hepburn|1961|en|ost|電影:第凡內早餐
Mrs. Robinson|Simon & Garfunkel|1968|en|ost|電影:畢業生
Up Where We Belong|Joe Cocker、Jennifer Warnes|1982|en|ost|電影:軍官與紳士
Footloose|Kenny Loggins|1984|en|ost|電影:渾身是勁
City of Stars|Ryan Gosling、Emma Stone|2016|en|ost|電影:樂來越愛你
What Was I Made For?|Billie Eilish|2023|en|ost|電影:芭比
Better Together|Jack Johnson|2005|en|wed|
Everything|Michael Bublé|2007|en|wed|
Make You Feel My Love|Adele|2008|en|wed|
Marry Me|Train|2010|en|rock,wed|
You Are the Reason|Calum Scott|2018|en|wed|
He's a Pirate/Pirates of the Caribbean/加勒比海盜|Klaus Badelt|2003|en|score|電影:神鬼奇航
Star Wars Main Title/Star Wars (Main Title)/Main Title (Star Wars)/Star Wars Main Theme/Star Wars/星球大戰|John Williams|1977|en|score|電影:星際大戰
Hedwig's Theme/Harry Potter|John Williams|2001|en|score|電影:哈利波特
Theme from Jurassic Park/Jurassic Park|John Williams|1993|en|score|電影:侏羅紀公園
Mission: Impossible Theme/Mission: Impossible/Theme from Mission: Impossible/Mission Impossible/碟中諜|Lalo Schifrin|1967|en|score|電影:不可能的任務
James Bond Theme|Monty Norman|1962|en|score|電影:007
Love Theme from The Godfather/Speak Softly Love/The Godfather Waltz/The Godfather|Nino Rota|1972|en|score|電影:教父
Gonna Fly Now/Theme from Rocky/Rocky|Bill Conti|1976|en|score|電影:洛基
Chariots of Fire/Titles|Vangelis|1981|en|score|電影:火戰車
The Pink Panther Theme/Pink Panther/粉紅豹|Henry Mancini|1963|en|score|電影:頑皮豹
Theme from Schindler's List/Schindler's List|John Williams|1993|en|score|電影:辛德勒的名單
The Avengers/Avengers|Alan Silvestri|2012|en|score|電影:復仇者聯盟
Cornfield Chase/Interstellar/星際穿越|Hans Zimmer|2014|en|score|電影:星際效應
Mia & Sebastian's Theme/La La Land/愛樂之城|Justin Hurwitz|2016|en|score|電影:樂來越愛你
Comptine d'un autre été, l'après-midi/Comptine d'un autre été/Amélie/天使愛美麗|Yann Tiersen|2001|en|score|電影:艾蜜莉的異想世界
Forrest Gump Suite/Feather Theme/Forrest Gump/阿甘正傳|Alan Silvestri|1994|en|score|電影:阿甘正傳
Back to the Future/Back to the Future Theme/回到未來|Alan Silvestri|1985|en|score|電影:回到未來
Flying Theme/E.T. Flying Theme/E.T.|John Williams|1982|en|score|電影:E.T.外星人
Raiders March/Indiana Jones Theme/Indiana Jones|John Williams|1981|en|score|電影:法櫃奇兵
Now We Are Free/Gladiator/角鬥士|Hans Zimmer、Lisa Gerrard|2000|en|score|電影:神鬼戰士
Time/Inception/盜夢空間|Hans Zimmer|2010|en|score|電影:全面啟動
Concerning Hobbits/The Shire/The Lord of the Rings/指環王|Howard Shore|2001|en|score|電影:魔戒
Theme from Jaws/Main Title (Theme from Jaws)/Jaws|John Williams|1975|en|score|電影:大白鯊
Top Gun Anthem/Top Gun/壯志凌雲|Harold Faltermeyer、Steve Stevens|1986|en|score|電影:捍衛戰士
Axel F/Beverly Hills Cop/比佛利山警探|Harold Faltermeyer|1984|en|score|電影:比佛利山超級警探
Cinema Paradiso/Love Theme from Cinema Paradiso/Nuovo Cinema Paradiso/天堂電影院|Ennio Morricone|1988|en|score|電影:新天堂樂園
The Good, the Bad and the Ugly/Il buono, il brutto, il cattivo/黃金三鏢客|Ennio Morricone|1966|en|score|電影:黃昏三鏢客
Game of Thrones Main Title/Main Title/Game of Thrones/冰與火之歌|Ramin Djawadi|2011|en|score|影集:權力遊戲
Stranger Things/怪奇物語|Kyle Dixon、Michael Stein|2016|en|score|影集:怪奇物語
Married Life/Up/飛屋環遊記|Michael Giacchino|2009|en|score|動畫電影:天外奇蹟
Legends Never Die|Against The Current|2017|en|game|遊戲:英雄聯盟
RISE|The Glitch Mob、Mako、The Word Alive|2018|en|game|遊戲:英雄聯盟
Ignite|Zedd|2016|en|edm,game|遊戲:英雄聯盟
Phoenix|Cailin Russo、Chrissy Costanza|2019|en|game|遊戲:英雄聯盟
Take Over|Jeremy McKinnon、MAX、Henry|2020|en|game|遊戲:英雄聯盟
Burn It All Down|PVRIS|2021|en|game|遊戲:英雄聯盟
Star Walkin'|Lil Nas X|2022|en|game,rap|遊戲:英雄聯盟
Heavy Is the Crown|Linkin Park|2024|en|game,rock|遊戲:英雄聯盟
POP／STARS/POP STARS|K/DA|2018|en|game|遊戲:英雄聯盟
MORE|K/DA|2020|en|game|遊戲:英雄聯盟
What Could Have Been|Sting、Ray Chen|2021|en|game|動畫:英雄聯盟：雙城之戰
Simple and Clean|宇多田ヒカル|2002|en|game|遊戲:王國之心
Eyes on Me|王菲|1999|en|game|遊戲:Final Fantasy VIII
Melodies of Life|白鳥英美子|2000|en|game|遊戲:Final Fantasy IX
Still Alive|Jonathan Coulton|2007|en|game|遊戲:Portal
Snake Eater|Cynthia Harrell|2004|en|game|遊戲:潛龍諜影3
The Cup of Life/La Copa de la Vida|Ricky Martin|1998|en|sport|
La La La (Brazil 2014)/La La La|Shakira、Carlinhos Brown|2014|en|sport|
We Are One (Ole Ola)/We Are One|Pitbull、Jennifer Lopez、Claudia Leitte|2014|en|sport|
Live It Up|Nicky Jam、Will Smith、Era Istrefi|2018|en|sport|
Hayya Hayya (Better Together)/Hayya Hayya|Trinidad Cardona、Davido、Aisha|2022|en|sport|
Remember the Name|Fort Minor|2005|en|sport|
Jump Around|House of Pain|1992|en|sport|
Rise|Katy Perry|2016|en|cheer,sport|
When You Wish Upon a Star|Cliff Edwards|1940|en|anime|動畫電影:木偶奇遇記
Un Poco Loco|Anthony Gonzalez、Gael García Bernal|2017|en|anime|動畫電影:可可夜總會
Dos Oruguitas|Sebastián Yatra|2021|en|anime|動畫電影:魔法滿屋
This Wish|Ariana DeBose|2023|en|anime|動畫電影:星願
Beyond|Auli'i Cravalho|2024|en|anime|動畫電影:海洋奇緣2
Mother Knows Best|Donna Murphy|2010|en|anime|動畫電影:魔髮奇緣
When Will My Life Begin|Mandy Moore|2010|en|anime|動畫電影:魔髮奇緣
Poor Unfortunate Souls|Pat Carroll|1989|en|anime|動畫電影:小美人魚
I Just Can't Wait to Be King|Jason Weaver|1994|en|anime|動畫電影:獅子王
Real Gone|Sheryl Crow|2006|en|anime|動畫電影:汽車總動員
Lost in the Woods|Jonathan Groff|2019|en|anime|動畫電影:冰雪奇緣2
Shiny|Jemaine Clement|2016|en|anime|動畫電影:海洋奇緣
Hand in Hand|Koreana|1988|en|sport|
Levels|Avicii|2011|en|edm|
Hey Brother|Avicii|2013|en|edm|
The Nights|Avicii|2014|en|edm|
Waiting for Love|Avicii|2015|en|edm|
Sing Me to Sleep|Alan Walker|2016|en|edm|
The Spectre|Alan Walker|2017|en|edm|
Darkside|Alan Walker|2018|en|edm|
On My Way|Alan Walker、Sabrina Carpenter|2019|en|edm|
Friends|Marshmello、Anne-Marie|2018|en|edm|
Silence|Marshmello、Khalid|2017|en|edm|
Animals|Martin Garrix|2013|en|edm|
Scared to Be Lonely|Martin Garrix、Dua Lipa|2017|en|edm|
In the Name of Love|Martin Garrix、Bebe Rexha|2016|en|edm|
Firestone|Kygo|2014|en|edm|
It Ain't Me|Kygo、Selena Gomez|2017|en|edm|
Stole the Show|Kygo|2015|en|edm|
Higher Love|Kygo、Whitney Houston|2019|en|edm|
Clarity|Zedd|2012|en|edm|
The Middle|Zedd、Maren Morris、Grey|2018|en|edm|
Summer|Calvin Harris|2014|en|edm|
Feel So Close|Calvin Harris|2011|en|edm|
One Kiss|Calvin Harris、Dua Lipa|2018|en|edm|
When Love Takes Over|David Guetta|2009|en|edm|
Hey Mama|David Guetta|2015|en|edm|
I'm Good (Blue)|David Guetta、Bebe Rexha|2022|en|edm|
One More Time|Daft Punk|2000|en|edm|
Harder, Better, Faster, Stronger|Daft Punk|2001|en|edm|
Cold Water|Major Lazer、Justin Bieber|2016|en|edm|
Turn Down for What|DJ Snake、Lil Jon|2013|en|edm,party|
Taki Taki|DJ Snake|2018|en|edm|
Don't You Worry Child|Swedish House Mafia|2012|en|edm|
Symphony|Clean Bandit、Zara Larsson|2017|en|edm|
Rockabye|Clean Bandit|2016|en|edm|
Are You with Me|Lost Frequencies|2014|en|edm|
Better Off Alone|Alice Deejay|1999|en|edm|
Paris|The Chainsmokers|2017|en|edm|
Chasing Pavements|Adele|2008|en||
Daydreamer|Adele|2008|en||
Cold Shoulder|Adele|2008|en||
Melt My Heart to Stone|Adele|2008|en||
Right As Rain|Adele|2008|en||
Set Fire to the Rain|Adele|2011|en||
Don't You Remember|Adele|2011|en||
Turning Tables|Adele|2011|en||
Rumour Has It|Adele|2011|en||
One and Only|Adele|2011|en||
Take It All|Adele|2011|en||
I'll Be Waiting|Adele|2011|en||
Love in the Dark|Adele|2015|en||
When We Were Young|Adele|2015|en||
All I Ask|Adele|2015|en||
Remedy|Adele|2015|en||
I Miss You|Adele|2015|en||
River Lea|Adele|2015|en||
Water Under the Bridge|Adele|2015|en||
Sweetest Devotion|Adele|2015|en||
Oh My God|Adele|2021|en||
I Drink Wine|Adele|2021|en||
To Be Loved|Adele|2021|en||
LoveGame|Lady Gaga|2008|en||
Summerboy|Lady Gaga|2008|en||
Beautiful, Dirty, Rich|Lady Gaga|2008|en||
Brown Eyes|Lady Gaga|2008|en||
The Fame|Lady Gaga|2008|en||
Paper Gangsta|Lady Gaga|2008|en||
Alejandro|Lady Gaga|2009|en||
Speechless|Lady Gaga|2009|en||
So Happy I Could Die|Lady Gaga|2009|en||
Monster|Lady Gaga|2009|en||
Born This Way|Lady Gaga|2011|en||
Judas|Lady Gaga|2011|en||
The Edge of Glory|Lady Gaga|2011|en||
Bloody Mary|Lady Gaga|2011|en||
Marry the Night|Lady Gaga|2011|en||
Yoü and I|Lady Gaga|2011|en||
Hair|Lady Gaga|2011|en||
Americano|Lady Gaga|2011|en||
Government Hooker|Lady Gaga|2011|en||
Applause|Lady Gaga|2013|en||
ARTPOP|Lady Gaga|2013|en||
Gypsy|Lady Gaga|2013|en||
Perfect Illusion|Lady Gaga|2016|en||
Joanne|Lady Gaga|2016|en||
Always Remember Us This Way|Lady Gaga|2018|en||
Before I Fall In Love|李玟|1999|en||
Do You Want My Love|李玟|1999|en||
Just No Other Way (To Love Me)|李玟|1999|en||
All Tied Up In You|李玟|1999|en||
Can We Talk About It|李玟|1999|en||
Wherever You Go|李玟|1999|en||
Magic Words|李玟|2005|en||
Touch|李玟|2005|en||
Fly|Epik High|2005|kr|rap|
Not Today|BTS|2017|kr||
ON|BTS|2020|kr||
Black Swan|BTS|2020|kr||
Yet To Come|BTS|2022|kr||
Euphoria|BTS|2018|kr||
STAY|BLACKPINK|2016|kr||
Don't Know What to Do|BLACKPINK|2019|kr||
Typa Girl|BLACKPINK|2022|kr||
Ready for Love|BLACKPINK|2022|kr||
Ice Cream|BLACKPINK、Selena Gomez|2020|kr||
Hold My Hand/내 손을 잡아|IU|2011|kr|ost|韓劇:最佳愛情
The Red Shoes/분홍신|IU|2013|kr||
Friday/금요일에 만나요|IU|2014|kr||
Meaning of You/너의 의미|IU|2014|kr||
Knees/무릎|IU|2015|kr||
Autumn Morning/가을 아침|IU|2017|kr||
Love poem|IU|2019|kr||
Give You My Heart/마음을 드려요|IU|2020|kr|ost|韓劇:愛的迫降
Strawberry Moon|IU|2021|kr||
Coin|IU|2021|kr||
Signal|TWICE|2017|kr||
Heart Shaker|TWICE|2017|kr||
MORE & MORE|TWICE|2020|kr||
SCIENTIST|TWICE|2021|kr||
SET ME FREE|TWICE|2023|kr||
Sunset Glow/붉은 노을|BIGBANG|2008|kr||
Love Song|BIGBANG|2011|kr||
Monster|BIGBANG|2012|kr||
Let's Not Fall in Love/우리 사랑하지 말아요|BIGBANG|2015|kr||
If You|BIGBANG|2015|kr||
Sober/맨정신|BIGBANG|2015|kr||
We Like 2 Party|BIGBANG|2015|kr||
Last Dance|BIGBANG|2016|kr||
Fxxk It/에라 모르겠다|BIGBANG|2016|kr||
Flower Road/꽃 길|BIGBANG|2018|kr||
Paradise|T-Max|2009|kr|ost|韓劇:花樣男子
That Man/그 남자|Hyun Bin|2010|kr|ost|韓劇:秘密花園
My Destiny|LYn|2014|kr|ost|韓劇:來自星星的你
Don't Worry/걱정말아요 그대|Lee Juck|2015|kr|ost|韓劇:請回答1988
This Love|Davichi|2016|kr|ost|韓劇:太陽的後裔
Talk Love|K.Will|2016|kr|ost|韓劇:太陽的後裔
You Are My Everything|Gummy|2016|kr|ost|韓劇:太陽的後裔
I Miss You|Soyou|2017|kr|ost|韓劇:孤單又燦爛的神－鬼怪
Done For Me|Punch|2019|kr|ost|韓劇:德魯納酒店
Can You See My Heart/내 마음이 보이니|Heize|2019|kr|ost|韓劇:德魯納酒店
All About You/그대라는 시|Taeyeon|2019|kr|ost|韓劇:德魯納酒店
Flower|Yoon Mi-rae|2020|kr|ost|韓劇:愛的迫降
Aloha/아로하|Cho Jung-seok|2020|kr|ost|韓劇:機智醫生生活
Christmas Tree|V|2021|kr|ost|韓劇:那年，我們的夏天
A Little Girl/소녀|Oh Hyuk|2015|kr|ost|韓劇:請回答1988
Hyehwadong (or Ssangmun-dong)/혜화동|Park Boram|2015|kr|ost|韓劇:請回答1988
Grown Ups/어른|Sondia|2018|kr|ost|韓劇:我的大叔
It's You|Jeong Sewoon|2018|kr|ost|韓劇:金秘書為何那樣
We All Lie|Ha Jin|2019|kr|ost|韓劇:天空之城
Starlight|Taeil|2022|kr|ost|韓劇:二十五，二十一
Back in Time|LYn|2012|kr|ost|韓劇:擁抱太陽的月亮
From the Beginning Until Now/처음부터 지금까지|Ryu|2002|kr|ost|韓劇:冬季戀歌
GODS|NewJeans|2023|kr|game|遊戲:英雄聯盟
Dreamers|Jung Kook|2022|kr|sport|
History|EXO|2012|kr||
Unfair/불공평해|EXO|2015|kr||
Lightsaber|EXO|2015|kr||
For Life|EXO|2016|kr||
Hear Me Out|EXO|2023|kr||
BOOMBOOM/붐붐|SEVENTEEN|2016|kr||
Darl+ing/Darling|SEVENTEEN|2022|kr||
Forever/약속|aespa|2021|kr||
Lucid Dream|aespa|2021|kr||
aenergy|aespa|2021|kr||
YEPPI YEPPI|aespa|2021|kr||
Life's Too Short|aespa|2022|kr||
Welcome To MY World|aespa|2023|kr||
Trick or Trick|aespa|2023|kr||
Live My Life|aespa|2024|kr||
Mine|aespa|2024|kr||
Yes or No|Jung Kook|2023|kr||
Hate You|Jung Kook|2023|kr||
Closer to You|Jung Kook|2023|kr||
Please Don't Change|Jung Kook|2023|kr||
Somebody|Jung Kook|2023|kr||
Too Sad to Dance|Jung Kook|2023|kr||
Shot Glass of Tears|Jung Kook|2023|kr||
TOO MUCH|The Kid LAROI、Jung Kook、Central Cee|2023|kr||
I wonder...|j-hope、Jung Kook|2024|kr||
My Time/시차|BTS、Jung Kook|2020|kr||
Begin|BTS、Jung Kook|2016|kr||
Baby I Like You Like That|SE7EN|2003|kr||
Crazy|SE7EN|2004|kr||
I Just Wanna Be|SE7EN|2004|kr||
Come Back to Me Part 2/와줘 PART2|SE7EN|2006|kr||
밤새도록/All Night Long|SE7EN|2006|kr||
Run|SE7EN|2006|kr||
Love Story|SE7EN|2006|kr||
Girl Friend|SE7EN|2006|kr||
Be Good to You|SE7EN|2006|kr||
Digital Bounce|SE7EN|2010|kr||
Money Can't Buy Me Love|SE7EN|2010|kr||
Somebody Else|SE7EN|2012|kr||
Understand|SE7EN|2012|kr||
Hellevator|Stray Kids|2017|kr||
BEWARE|Stray Kids|2018|kr||
Spread My Wings|Stray Kids|2018|kr||
District 9|Stray Kids|2018|kr||
Grow Up|Stray Kids|2018|kr||
My Pace|Stray Kids|2018|kr||
Insomnia|Stray Kids|2018|kr||
Voices|Stray Kids|2018|kr||
I am YOU|Stray Kids|2018|kr||
Get Cool|Stray Kids|2018|kr||
MIROH|Stray Kids|2019|kr||
Victory Song|Stray Kids|2019|kr||
Boxer|Stray Kids|2019|kr||
Side Effects|Stray Kids|2019|kr||
Double Knot|Stray Kids|2019|kr||
Levanter|Stray Kids|2019|kr||
Sunshine|Stray Kids|2019|kr||
Easy|Stray Kids|2020|kr||
Blueprint|Stray Kids|2020|kr||
Phobia|Stray Kids|2020|kr||
DOMINO|Stray Kids|2021|kr||
Silent Cry|Stray Kids|2021|kr||
Secret Secret|Stray Kids|2021|kr||
CHEESE|Stray Kids|2021|kr||
Charmer|Stray Kids|2022|kr||
VENOM|Stray Kids|2022|kr||
Going Crazy|EXO|2017|kr||
Walk On Memories|EXO|2017|kr||
Chill|EXO|2017|kr||
Touch It|EXO|2017|kr||
Diamond|EXO|2017|kr||
Forever|EXO|2017|kr||
What U do?|EXO|2017|kr||
Boomerang|EXO|2017|kr||
Sweet Lies|EXO|2017|kr||
Trouble|EXO|2019|kr||
Gravity|EXO|2018|kr||
Ooh La La La|EXO|2018|kr||
Damage|EXO|2018|kr||
Getting Closer|SEVENTEEN|2019|kr||
Shhh|SEVENTEEN|2019|kr||
Chilli|SEVENTEEN|2019|kr||
Hug|SEVENTEEN|2019|kr||
Good to Me|SEVENTEEN|2019|kr||
Same Dream, Same Mind, Same Night|SEVENTEEN|2021|kr||
Wave|SEVENTEEN|2021|kr||
GAM3 BO1|SEVENTEEN|2021|kr||
Anyone|SEVENTEEN|2021|kr||
Heaven's Cloud|SEVENTEEN|2021|kr||
Imperfect love|SEVENTEEN|2021|kr||
PANG!|SEVENTEEN|2021|kr||
To you|SEVENTEEN|2021|kr||
Shadow|SEVENTEEN|2022|kr||
Domino|SEVENTEEN|2022|kr||
March|SEVENTEEN|2022|kr||
Don Quixote|SEVENTEEN|2022|kr||
Circles|SEVENTEEN|2022|kr||
Lingo|aespa|2022|kr||
'Til We Meet Again|aespa|2023|kr||
I'm Unhappy|aespa|2023|kr||
Salty & Sweet|aespa|2023|kr||
You|aespa|2023|kr||
YOLO|aespa|2023|kr||
Hot Air Balloon|aespa|2023|kr||
Don't Blink|aespa|2023|kr||
Jingle Bell Rock|aespa|2023|kr||
Pirate King/해적왕|ATEEZ|2018|kr||
Treasure|ATEEZ|2018|kr||
HALA HALA|ATEEZ|2019|kr||
Wave|ATEEZ|2019|kr||
Illusion|ATEEZ|2019|kr||
THANXX|ATEEZ|2020|kr||
Eternal Sunshine|ATEEZ|2021|kr||
The Real/멋|ATEEZ|2021|kr||
Turbulence/야간비행|ATEEZ|2021|kr||
Not Okay|ATEEZ|2024|jp||
Cyberpunk|ATEEZ|2022|kr||
Arriba|ATEEZ|2023|kr||
In Your Fantasy|ATEEZ|2025|kr||
Let Me In (20 CUBE)|ENHYPEN|2020|kr||
Flicker|ENHYPEN|2020|kr||
10 Months|ENHYPEN|2020|kr||
Upper Side Dreamin'|ENHYPEN|2021|kr||
Go Big or Go Home|ENHYPEN|2021|kr||
Mixed Up|ENHYPEN|2021|kr||
Shout Out|ENHYPEN|2022|kr||
Karma|ENHYPEN|2023|kr||
Chaconne|ENHYPEN|2023|kr||
Moonstruck|ENHYPEN|2024|kr||
Serenade|BOYNEXTDOOR|2023|kr||
Crying|BOYNEXTDOOR|2023|kr||
ABCDLOVE|BOYNEXTDOOR|2023|kr||
Fadeaway|BOYNEXTDOOR|2023|kr|ost|
OUR|BOYNEXTDOOR|2024|kr||
Amnesia|BOYNEXTDOOR|2024|kr||
So let's go see the stars|BOYNEXTDOOR|2024|kr||
Dear. My Darling|BOYNEXTDOOR|2024|kr||
Lucky Charm|BOYNEXTDOOR|2024|kr|ost|韓劇:晝與夜不同的她
Dangerous/부모님 관람불가|BOYNEXTDOOR|2024|kr||
Gonna Be A Rock/돌멩이|BOYNEXTDOOR|2024|kr||
Call Me|BOYNEXTDOOR|2024|kr||
123-78|BOYNEXTDOOR|2025|kr||
Step By Step|BOYNEXTDOOR|2025|kr||
Is That True?/장난쳐?|BOYNEXTDOOR|2025|kr||
Next Mistake|BOYNEXTDOOR|2025|kr||
Live In Paris|BOYNEXTDOOR|2025|kr||
JAM!|BOYNEXTDOOR|2025|kr||
As Time Goes By/있잖아|BOYNEXTDOOR|2025|kr||
SAY CHEESE!|BOYNEXTDOOR|2025|kr||
ddok ddok ddok/똑똑똑|BOYNEXTDOOR|2026|kr||
VIRAL|BOYNEXTDOOR|2026|kr||
ADIOS!|BOYNEXTDOOR|2026|kr||
ANIMAL|BOYNEXTDOOR|2026|kr||
Butterflies|Hearts2Hearts|2025|kr||
Pretty Please|Hearts2Hearts|2025|kr||
Apple Pie|Hearts2Hearts|2025|kr||
Flutter|Hearts2Hearts|2025|kr||
Blue Moon|Hearts2Hearts|2025|kr||
15-LOVE|Hearts2Hearts|2026|kr||
Baby steps/처음투성이|Hearts2Hearts|2026|kr||
heart emoji (♡)|Hearts2Hearts|2026|kr||
Secret Recipe|Hearts2Hearts|2026|kr||
ICONIC HEART|Hearts2Hearts|2026|kr||
Moonride|Hearts2Hearts|2026|kr||
Candy Box Lover|Hearts2Hearts|2026|kr||
DEBUT SONG|KiiiKiii|2025|kr||
GROUNDWORK|KiiiKiii|2025|kr||
THERE THEY GO|KiiiKiii|2025|kr||
ONE OFF/한 개뿐인|KiiiKiii|2025|kr||
Strawberry Cheesegame/딸기게임|KiiiKiii|2025|kr||
To Me From Me|KiiiKiii|2025|kr|ost|
Delulu|KiiiKiii|2026|kr||
UNDERDOGS|KiiiKiii|2026|kr||
MUNGNYANG/멍냥|KiiiKiii|2026|kr||
Dizzy|KiiiKiii|2026|kr||
Go On|KiiiKiii|2026|kr|ost|
Ever2Late!|KiiiKiii|2026|kr||
Hey Hi|KiiiKiii|2026|kr||
Pop Off Pop Off|KiiiKiii|2026|kr||
SWEET SOUR|KiiiKiii|2026|kr||
Candy Pink Magic Hole Flip Phone|KiiiKiii|2026|kr||
Blue Hour|KiiiKiii|2026|kr||
君の知らない物語|supercell|2009|jp|anime|動畫:化物語
愛にできることはまだあるかい|RADWIMPS|2019|jp|anime,rock|動畫電影:天氣之子
Cry Baby|Official髭男dism|2021|jp|anime,rock|動畫:東京復仇者
晴る|ヨルシカ|2024|jp|anime|動畫:葬送的芙莉蓮
オトノケ|Creepy Nuts|2024|jp|anime,rap|動畫:膽大黨
オレンジ|SPYAIR|2024|jp|anime,rock|動畫電影:排球少年!! 垃圾場的決戰
スパークル|RADWIMPS|2016|jp|anime,rock|動畫電影:你的名字。
一途|King Gnu|2021|jp|anime,rock|動畫電影:咒術迴戰 0
逆夢|King Gnu|2021|jp|anime,rock|動畫電影:咒術迴戰 0
廻廻奇譚|Eve|2020|jp|anime|動畫:咒術迴戰
第ゼロ感|10-FEET|2022|jp|anime,rock|動畫電影:THE FIRST SLAM DUNK
ムーンライト伝説/Moonlight Legend|DALI|1992|jp|anime|動畫:美少女戰士
GO!!!|FLOW|2004|jp|anime,rock|動畫:火影忍者
only my railgun|fripSide|2009|jp|anime|動畫:科學超電磁砲
シルエット|KANA-BOON|2014|jp|anime,rock|動畫:火影忍者疾風傳
青春コンプレックス|結束バンド|2022|jp|anime,rock|動畫:孤獨搖滾！
ドラえもんのうた|大杉久美子|1979|jp|anime|動畫:哆啦A夢
夢をかなえてドラえもん|mao|2007|jp|anime|動畫:哆啦A夢
アンパンマンのマーチ|ドリーミング|1988|jp|anime|動畫:麵包超人
風になる|つじあやの|2002|jp|anime|動畫電影:貓的報恩
おどるポンポコリン|B.B.クィーンズ|1990|jp|anime|動畫:櫻桃小丸子
タッチ|岩崎良美|1985|jp|anime|動畫:鄰家女孩
愛をとりもどせ!!|クリスタルキング|1984|jp|anime|動畫:北斗神拳
摩訶不思議アドベンチャー!|高橋洋樹|1986|jp|anime|動畫:七龍珠
ゆずれない願い|田村直美|1994|jp|anime|動畫:魔法騎士雷阿斯
創聖のアクエリオン|AKINO|2005|jp|anime|動畫:創聖的大天使
光るなら|Goose house|2014|jp|anime|動畫:四月是你的謊言
勇気100%|光GENJI|1993|jp|anime|動畫:忍者亂太郎
1／3の純情な感情|SIAM SHADE|1997|jp|anime,rock|動畫:神劍闖江湖
そばかす|JUDY AND MARY|1996|jp|anime,rock|動畫:神劍闖江湖
祝福|YOASOBI|2022|jp|anime|動畫:機動戰士鋼彈 水星的魔女
Grateful Days|Dragon Ash|1999|jp|rap,rock|
時の流れに身をまかせ/Tokino Nagareni Miwo Makase|鄧麗君|1986|jp||
Summer/菊次郎之夏|久石譲|1999|jp|score|電影:菊次郎的夏天
あの夏へ/One Summer's Day/千與千尋|久石譲|2001|jp|score|動畫電影:神隱少女
人生のメリーゴーランド/Merry-Go-Round of Life/Merry Go Round|久石譲|2004|jp|score|動畫電影:霍爾的移動城堡
風のとおり道/The Path of the Wind|久石譲|1988|jp|score|動畫電影:龍貓
海の見える街/A Town with an Ocean View|久石譲|1989|jp|score|動畫電影:魔女宅急便
ハトと少年/Pigeons and a Boy|久石譲|1986|jp|score|動畫電影:天空之城
アシタカせっ記/The Legend of Ashitaka|久石譲|1997|jp|score|動畫電影:魔法公主
名探偵コナン メイン・テーマ/名探偵コナン メインテーマ/Detective Conan Main Theme/名偵探柯南|大野克夫|1996|jp|score|動畫:名偵探柯南
ゴジラ メインタイトル/ゴジラ/Godzilla Main Title/Godzilla/哥斯拉|伊福部昭|1954|jp|score|電影:哥吉拉
僕の戦争|神聖かまってちゃん|2020|jp|anime|動畫:進擊的巨人
イマジネーション|SPYAIR|2014|jp|anime,rock|動畫:排球少年!!
ひこうき雲|荒井由実|1973|jp|anime|動畫電影:風起
世界の約束|倍賞千恵子|2004|jp|anime|動畫電影:霍爾的移動城堡
アスタリスク|ORANGE RANGE|2004|jp|anime|動畫:BLEACH 死神
曇天|DOES|2008|jp|anime|動畫:銀魂
departure!|小野正利|2011|jp|anime|動畫:獵人 HUNTER×HUNTER
コネクト|ClariS|2011|jp|anime|動畫:魔法少女小圓
Don't say "lazy"|桜高軽音部|2009|jp|anime|動畫:K-ON! 輕音部
COLORS|FLOW|2006|jp|anime,rock|動畫:Code Geass 反叛的魯路修
オラはにんきもの|のはらしんのすけ|1993|jp|anime|動畫:蠟筆小新
Redo|鈴木このみ|2016|jp|anime|動畫:Re：從零開始的異世界生活
カオスが極まる|UNISON SQUARE GARDEN|2022|jp|anime|動畫:藍色監獄
Sleep Walking Orchestra|BUMP OF CHICKEN|2024|jp|anime,rock|動畫:迷宮飯
遥か彼方|ASIAN KUNG-FU GENERATION|2003|jp|anime|動畫:火影忍者
ウィーゴー!|きただにひろし|2011|jp|anime|動畫:航海王
3月9日|レミオロメン|2004|jp|ost,rock|日劇:一公升的眼淚
Sign|Mr.Children|2004|jp|ost,rock|日劇:Orange Days
POISON|反町隆史|1998|jp|ost|日劇:麻辣教師GTO
The Rumbling|SiM|2022|jp|anime|動畫:進擊的巨人
明け星|LiSA|2021|jp|anime|動畫:鬼滅之刃
ADAMAS|LiSA|2018|jp|anime|動畫:刀劍神域
oath sign|LiSA|2011|jp|anime|動畫:Fate／Zero
あのバンド|結束バンド|2022|jp|anime,rock|動畫:孤獨搖滾！
謎|小松未歩|1997|jp|anime|動畫:名偵探柯南
Every Heart -ミンナノキモチ-|BoA|2002|jp|anime|動畫:犬夜叉
グランドエスケープ|RADWIMPS|2019|jp|anime,rock|動畫電影:天氣之子
カナタハルカ|RADWIMPS|2022|jp|anime,rock|動畫電影:鈴芽之旅
夢灯籠|RADWIMPS|2016|jp|anime,rock|動畫電影:你的名字。
変わらないもの|奥華子|2006|jp|anime|動畫電影:跳躍吧！時空少女
ガーネット|奥華子|2006|jp|anime|動畫電影:跳躍吧！時空少女
ロマンティックあげるよ|橋本潮|1986|jp|anime|動畫:七龍珠
Catch You Catch Me|グミ|1998|jp|anime|動畫:庫洛魔法使
プラチナ|坂本真綾|1999|jp|anime|動畫:庫洛魔法使
空に歌えば|amazarashi|2017|jp|anime|動畫:我的英雄學院
Sincerely|TRUE|2018|jp|anime|動畫:紫羅蘭永恆花園
Hacking to the Gate|いとうかなこ|2011|jp|anime|動畫:命運石之門
もう少しだけ/Mou Sukoshi Dake|YOASOBI|2021|jp||
ラブレター/Love Letter|YOASOBI|2021|jp||
大正浪漫/Taisho Roman|YOASOBI|2021|jp||
ツバメ/Tsubame|YOASOBI|2021|jp||
好きだ/Suki da|YOASOBI|2022|jp||
ミスター/Mr.|YOASOBI|2022|jp||
海のまにまに/Umi no Manimani|YOASOBI|2022|jp||
セブンティーン/Seventeen|YOASOBI|2023|jp||
アドベンチャー/Adventure|YOASOBI|2023|jp||
Biri-Biri|YOASOBI|2023|jp||
HEART BEAT|YOASOBI|2023|jp||
舞台に立って/Butai ni Tatte|YOASOBI|2024|jp||
有心人|鄧紫棋|2016|yue||
愛是永恆|張學友|1997|yue||
獨自去偷歡|劉德華|1994|yue||
開心的馬騮|劉德華|1995|yue||
愛不完|劉德華|1993|yue||
這些年來|張國榮|1989|yue||
紅|張國榮|1996|yue||
側面|張國榮|1996|yue||
陪你倒數|張國榮|1999|yue||
左右手|張國榮|1999|yue||
大熱|張國榮|2000|yue||
再見理想|Beyond|1986|yue|rock|
舊日的足跡|Beyond|1987|yue|rock|
午夜怨曲|Beyond|1988|yue|rock|
真的見証/真的見證|Beyond|1989|yue|rock|
抗戰二十年|Beyond|1990|yue|rock|
不可一世|Beyond|1992|yue|rock|
我是憤怒|Beyond|1993|yue|rock|
世間始終你好|羅文、甄妮|1983|yue|ost|港劇:射鵰英雄傳
京華春夢|汪明荃|1980|yue|ost|港劇:京華春夢
睡公主|鄧紫棋|2008|yue||
Where Did U Go|鄧紫棋|2008|yue||
等一個他|鄧紫棋|2008|yue||
All About U|鄧紫棋|2009|yue||
煙燻妝|鄧紫棋|2009|yue||
Get Over You|鄧紫棋|2010|yue||
睡皇后|鄧紫棋|2018|yue||
Good Time|張天賦|2021|yue||
反對無效|張天賦|2021|yue||
時候不早|張天賦|2021|yue||
小心地滑|張天賦|2022|yue||
乾|張天賦|2022|yue||
乖乖報到|張天賦|2023|yue||
最低保障|張天賦|2023|yue||
花海|張天賦|2023|yue||
第二人格|張天賦|2023|yue||
隔牆有耳|張天賦|2023|yue||
與我無關|張天賦|2023|yue||
救命稻草|張天賦|2023|yue||
七點半鐘的陽光|張天賦|2023|yue||
百萬大道|張天賦|2024|yue||
小心碰頭|張天賦|2024|yue||
筆友|張天賦|2024|yue|ost|電影:我談的那場戀愛
一百個未老先衰的方法|張天賦|2024|yue||
說謊者|張天賦|2025|yue||
懷疑人生|張天賦|2025|yue||
東邪|張天賦|2025|yue||
168.5|張天賦|2025|yue||
無名氏|張天賦|2026|yue||
男人怎可以|張天賦|2026|yue||
至少相擁沒錯|張天賦|2026|yue||
我有我愛你|陳奕迅|2000|yue||
打回原形|陳奕迅|2001|yue||
天使的禮物|陳奕迅|2002|yue||
Lonely Christmas|陳奕迅|2002|yue||
十面埋伏|陳奕迅|2003|yue||
阿牛|陳奕迅|2005|yue||
白玫瑰|陳奕迅|2006|yue||
於心有愧|陳奕迅|2009|yue||
今天只做一件事|陳奕迅|2009|yue||
無人之境|陳奕迅|2009|yue||
笑死朕|陳奕迅|2012|yue||
完|陳奕迅|2012|yue||
任我行|陳奕迅|2013|yue||
斯德哥爾摩情人|陳奕迅|2013|yue||
黑洞|陳奕迅|2015|yue||
一個靈魂的獨白|陳奕迅|2015|yue||
盲婚啞嫁|陳奕迅|2023|yue||
社交恐懼癌|陳奕迅|2023|yue||
與我常在|陳奕迅|1997|yue||
幸福摩天輪|陳奕迅|1999|yue||
低等動物|陳奕迅|2000|yue||
大開眼戒|陳奕迅|2001|yue||
不是偶然|古巨基|1995|yue||
想說笑|古巨基|1995|yue||
歡樂今宵|古巨基|1998|yue||
愛神|古巨基|2003|yue||
在這離別時候|古巨基|2003|yue||
任天堂流淚|古巨基|2003|yue||
悟空|古巨基|2003|yue||
心跳回憶|古巨基|2003|yue||
大雄|古巨基|2004|yue||
傷追人|古巨基|2004|yue||
鐵男|古巨基|2004|yue||
美雪 美雪|古巨基|2004|yue||
飄流教室|古巨基|2004|yue||
天才與白痴|古巨基|2005|yue||
愛美麗|古巨基|2006|yue||
愛得太遲|古巨基|2006|yue||
重複犯錯|古巨基|2006|yue||
花灑|古巨基|2006|yue||
獨男|古巨基|2010|yue||
告別我的戀人們|古巨基|2012|yue||
兩小無猜|古巨基|2012|yue||
初初|古巨基|2012|yue||
幸福方舟|古巨基|2012|yue||
亂世情侶|古巨基|2018|yue||
真的想見你|李玟|1997|yue||
憂傷天使|李玟|1997|yue||
灰色|林憶蓮|1987|yue||
依然|林憶蓮|1990|yue||
滴汗|林憶蓮|1988|yue||
微涼|林憶蓮|1991|yue||
破曉|林憶蓮|1991|yue||
野花|林憶蓮|1991|yue||
沒有你 還是愛你|林憶蓮|1991|yue||
分分鐘需要你|林憶蓮|2016|yue||
你是我的男人|林憶蓮|1988|yue||
匆匆|林憶蓮|1986|yue||
一分鐘都市一分鐘戀愛|林憶蓮|1988|yue||
再見悲哀|林憶蓮|2005|yue||
My Way|張敬軒|2002|yue||
不吐不快|張敬軒|2007|yue||
迷失表參道|張敬軒|2008|yue||
我的天|張敬軒|2007|yue||
男孩最痛|張敬軒|2007|yue||
騷靈情歌|張敬軒|2006|yue||
酩酊天使|張敬軒|2008|yue||
他的故事|張敬軒|2008|yue||
過雲雨|張敬軒|2006|yue||
留低鎖匙|張敬軒|2009|yue||
Yumeji's Theme/夢二のテーマ|梅林茂|2000|ot|score|電影:花樣年華
The Eternal Vow|譚盾|2000|ot|score|電影:臥虎藏龍
在你耳邊說|周興哲|2014|zh||
跟鋼琴說話|周興哲|2014|zh||
怎麼好意思|周興哲|2014|zh||
愛情導演|周興哲|2014|zh||
會飛的想念|周興哲|2014|zh||
再愛你|周興哲|2014|zh||
負一分鐘|周興哲|2016|zh||
明明|周興哲|2016|zh||
我愛的那種|周興哲|2016|zh||
愛情教會我們的事|周興哲|2016|zh||
Old Days|周興哲|2019|zh||
Nobody But Me|周興哲|2018|zh||
Without Her|周興哲|2017|zh||
易碎品|周興哲|2017|zh||
快樂一次擁有|周興哲|2017|zh||
我知道要微笑|周興哲|2017|zh||
我們沒開始|周興哲|2024|zh||
幾乎是愛情|周興哲|2024|zh||
槍聲/鎗聲|5566|2002|zh||
神話|5566|2002|zh||
哇沙米|5566|2002|zh||
Without Your Love|5566|2002|zh||
愛情漫遊|5566|2002|zh||
跟他拼|5566|2002|zh||
勇士們|5566|2002|zh||
Easy come easy go|5566|2004|zh||
最後一秒|5566|2004|zh||
綻放|5566|2004|zh||
For You|5566|2004|zh||
One More Try|5566|2004|zh||
冷風過境|5566|2004|zh||
偷心/偷心 Yes I Love You|5566|2005|zh||
一起冒險|5566|2005|zh||
白色花漾|5566|2005|zh||
世界最美的風景|5566|2005|zh||
微涼的你|陳綺貞|1998|zh||
會不會|陳綺貞|1998|zh||
和你在一起|陳綺貞|1998|zh||
孩子|陳綺貞|1998|zh||
漫漫長夜|陳綺貞|1998|zh||
越洋電話|陳綺貞|2000|zh||
我的驕傲無可救藥|陳綺貞|2000|zh||
下午三點|陳綺貞|2000|zh||
溫室花朵|陳綺貞|2000|zh||
慢歌 3/慢歌3|陳綺貞|2000|zh||
告訴我|陳綺貞|2000|zh||
我親愛的偏執狂|陳綺貞|2002|zh||
1234567|陳綺貞|2002|zh||
黑眼圈|陳綺貞|2002|zh||
小塵埃|陳綺貞|2002|zh||
花的姿態|陳綺貞|2005|zh||
80%完美的日子/百分之八十完美的日子|陳綺貞|2005|zh||
表面的和平|陳綺貞|2005|zh||
煙火|陳綺貞|2009|zh||
小船|陳綺貞|2018|zh||
# ---- 12/26 KKBOX 年度新歌榜 2018–2026 補齊
走不知路|蔡秋鳳|2017|tw|
不得已|李明洋|2018|tw|
牡丹花開|孫淑媚|2017|tw|
為情所害|張蓉蓉|2018|tw|
風花雪月|翁立友|2018|tw|
女人命|謝宜君|2018|tw|
有你陪伴|蕭煌奇|2017|tw|
心碎愛情戲|喬幼|2018|tw|
時代佳人|龍千玉|2018|tw|
溪中月|談詩玲|2018|tw|
莎喲娜拉再會啦|林姍|2018|tw|
沒你我沒差|搖擺叔叔DJ CK、玖壹壹|2018|tw|
英雄夢|袁小迪|2018|tw|
心愛的別走|吳俊宏|2018|tw|
溫柔的傷悲|向蕙玲|2018|tw|
後山癡情花|喬幼|2018|tw|
倔強的愛|張秀卿|2018|tw|
掛念|李千娜|2018|tw|
無人比我卡堅強|喬幼|2018|tw|
離水的魚|蔡秋鳳|2018|tw|
風風雨雨作陣行|詹曼鈴|2019|tw|
拜託月娘|喬幼|2018|tw|
膨紗衫|李千娜|2018|tw|
我在你心裡|陳隨意|2019|tw|
風雨情路|鄔兆邦|2018|tw|
等待幸福|陳淑萍|2019|tw|
你甘會記|吳淑敏|2018|tw|
少年仔|LC|2019|tw|
憨憨|李千娜|2018|tw|
月娘的情話|謝金晶|2018|tw|
將心比心|唐儷|2019|tw|
愛你的一切|林良歡|2018|tw|
牽著你的手|袁小迪|2019|tw|
我們的月亮|謝宜君|2019|tw|
閒話無目睭|邱賢桂|2019|tw|
心痛無藥醫|王中平|2018|tw|
何必留戀|林姍|2019|tw|
大阪小雨|談詩玲|2019|tw|
女人的心願|楊靜|2019|tw|
點敬妳/你的菸|Theseus 忒修斯|2020|tw|
我想和你瞎 ft. 馬念先|李英宏|2020|tw|
漏電的插頭|鄭人碩、劉冠廷、納豆、施名帥|2020|tw|
錯愛的人|唐儷|2020|tw|
將你放心肝|袁小迪|2020|tw|
風中浮沉的花蕊|董事長樂團|2019|tw|
緣份薄是咱的命|喬幼|2019|tw|
愛甲這堅持|林姍|2020|tw|
問心肝|李明洋|2020|tw|
思念的日子|張秀卿|2020|tw|
滿星閃爍|嚴正嵐|2020|tw|
善良的歹人|蘇明淵|2019|tw|
鏡中花|向蕙玲|2019|tw|
無心石|談詩玲|2020|tw|
阮用生命來愛你|蔡以真|2020|tw|
軟土深掘|喬幼|2019|tw|
放你孤單飛|陳隨意|2020|tw|
我愛你袂凍想你|翁立友|2020|tw|
暝那會這呢長|許富凱|2020|tw|
純情青春夢|許富凱|2020|tw|
一夜情|黃浩庭|2021|tw|
牡丹雨|陳隨意|2021|tw|
情路放我過|詹雅雯|2020|tw|
天公疼憨人|許富凱|2020|tw|
切切咧|李明洋|2021|tw|
放你飛|翁立友|2021|tw|
同心鳥|楊欣樺|2021|tw|
我愛的就是你|蕭煌奇|2021|tw|
寫乎啥米人|許富凱|2020|tw|
歲月的腳步|唐儷|2021|tw|
等愛的女人|劉信明|2021|tw|
一線牽|謝宜君|2021|tw|
胭脂花|陳淑萍|2021|tw|
有閒|蔡昌憲|2021|tw|
無情話|翁立友|2021|tw|
北海道之戀|謝宜君|2021|tw|
若是我愛你|向蕙玲|2021|tw|
共度一生|陳隨意|2022|tw|
愛老虎油|董育君|2022|tw|
永遠仝款|彭正|2022|tw|
傷心無名|黃妃|2021|tw|
雪花淚|鄔兆邦|2022|tw|
一生圓滿|彭正|2022|tw|
刻心痕|謝宜君|2022|tw|
That's All My Fault|黃浩庭|2022|tw|
踅啊踅|江惠儀|2022|tw|
風中的情花|袁小迪|2022|tw|
無巢的燕仔|楊靜|2022|tw|
街仔路|臭屁嬰仔|2022|tw|
春天一聲雷|麗蓉|2022|tw|
疼惜這個家|曹雅雯|2022|tw|
將心交換|向蕙玲|2022|tw|
都蘭情歌|唐儷|2022|tw|
彼岸花|楊靜|2022|tw|
贏過人生|談詩玲|2022|tw|
給爸爸|朱海君|2021|tw|
七夜雪|陳淑萍|2022|tw|
一生的伴|郭婷筠|2022|tw|
風中的水花蕊|李翊君|2022|tw|
八面玲瓏|唐儷|2022|tw|
潤少專屬|潤少|2022|tw|
你最重要|洪榮宏|2022|tw|
情人沙|林姍|2023|tw|
返來啦咱的愛|談詩玲|2023|tw|
愛情跟麵包抱歉我選|質感流氓|2023|tw|
傷心的地圖|莊振凱|2023|tw|
夢千年|陳隨意|2023|tw|
水水點胭脂|吳俊宏|2023|tw|
傷心尾班車|陳思安|2022|tw|
心愛的謝謝|阿吉仔|2022|tw|
墾丁初戀|張秀卿|2023|tw|
戇戇相對看|蔡昌憲|2023|tw|
想你點煙|琳誼 Ring|2023|tw|
愛唱歌的人|翁立友|2023|tw|
網望茫|曹雅雯|2022|tw|
搏感情|翁立友|2023|tw|
相逢的列車|鄔兆邦|2023|tw|
酒醉的月亮|向蕙玲|2023|tw|
月下再相逢|唐儷|2023|tw|
是咧吹啥貨|曹雅雯|2022|tw|
回想|黃妃|2022|tw|
鳳求凰|楊靜|2023|tw|
傷心專門店|黃妃|2022|tw|
威士忌|詹雅雯|2023|tw|
世界直直行|陳威全|2023|tw|
一擔男人米|陳隨意|2023|tw|
借酒膽|詹雅雯|2023|tw|
再回頭|翁立友|2023|tw|
開始鑼|董事長樂團|2023|tw|
男子漢一匹|阿跨面|2024|tw|
相愛有影|陳謙文|2024|tw|
該怎麼愛|KING CHAIN|2023|tw|
愛無相欠|謝宜君|2024|tw|
從今以後|郭婷筠|2024|tw|
心竭|阿跨面|2024|tw|
天地之間|林良歡|2024|tw|
用命甲天換|張秀卿|2024|tw|
天就要光|麗小花|2023|tw|
今世情來世還|楊哲|2024|tw|
愛你每一工|麗小花|2023|tw|
彩虹花|龍千玉|2023|tw|
無償|蔡振南|2023|tw|
傷心情人橋|廖婉君|2024|tw|
一夜夫妻百世恩|吳俊宏|2024|tw|
平凡甲平安|曾心梅、林俊吉、莊振凱|2024|tw|
上戇的人|郭婷筠|2024|tw|
別問你會怕|阿跨面|2024|tw|
無情火|蕭玉芬|2023|tw|
風光妖惡武|阿跨面|2024|tw|
愛的獨行俠|楊景涵|2024|tw|
作陣看月圓|蕭玉芬|2023|tw|
想起你|荒山亮|2024|tw|
一字千金|林良歡|2024|tw|
鴛鴦露水夢|蕭玉芬|2025|tw|
愛你我驕傲|林琇琪|2025|tw|
阿桃|張秀卿|2025|tw|
心刻你名字|龍千玉|2025|tw|
若有來世|翁立友|2025|tw|
荷爾蒙|李竺芯|2024|tw|
阿美蝶|李竺芯|2024|tw|
一人一款命|翁立友|2025|tw|
老天放我過|林姍|2025|tw|
拄拄仔離開|李竺芯|2024|tw|
問情|陳怡婷|2025|tw|
花開彼一暝|林琇琪|2025|tw|
Sakura Gansha|李竺芯|2024|tw|
懸踏仔咬跤|李竺芯|2024|tw|
伍冬拾冬|李竺芯|2024|tw|
會記得喔|許富凱|2025|tw|
人生如紙|李明洋|2024|tw|
留佇咱的血內底|鄭宜農、Chunho|2025|tw|
無情夜快車|陳淑萍|2024|tw|
思念你的時|曾瑋中|2025|tw|
目睛有沙|吳木|2025|tw|
真罕得想起來|鄭宜農|2025|tw|
必尋|曾瑋中|2025|tw|
酒醒剩我一個|李明洋|2024|tw|
苦心茶|麗小花|2024|tw|
神蝶戀|楊靜|2025|tw|
我是你的天|沈建豪|2025|tw|
純情玫瑰|蕭玉芬|2025|tw|
若無你|蕭煌奇|2026|tw|
最後的記持|蕭景鴻|2026|tw|
無情風|陳怡婷|2026|tw|
尪仔物|許富凱|2026|tw|
等天光|范逸臣|2026|tw|
綴我飛|黃妃|2026|tw|
你咁擱愛我|林琇琪|2026|tw|
做陣來去看電影|蕭煌奇|2026|tw|
神鵰俠侶|談詩玲|2025|tw|
淚深深情深深|楊哲|2026|tw|
我的心肝寶貝|許富凱|2026|tw|
ㄧ吋相思一吋淚|麗小花|2025|tw|
萬般皆是命|楊哲|2026|tw|
甘願一生|郭婷筠|2026|tw|
今生無怨悔|林良歡|2025|tw|
阮愛你袂起|郭婷筠|2026|tw|
咱一定贏|林吟蔚|2026|tw|
星伴月|鄔兆邦|2026|tw|
毋甘|CJ MiT|2025|tw|
夢中的聲音|林良歡|2025|tw|
戲夢|龍千玉|2026|tw|
江湖女俠|黃妃|2026|tw|
歌壇|張秀卿|2026|tw|
重逢|林琇琪|2026|tw|
心落雨|吳申梅|2026|tw|
你是我的全世界|麗小花|2025|tw|
一生的心痛|楊哲|2026|tw|
雲中花|洪榮宏|2018|tw|
千金|一綾|2017|tw|
PUMA|大支|2018|tw|
西施|向蕙玲|2018|tw|
雙面多情|翁立友|2018|tw|
人生車站|洪榮宏|2018|tw|
一生所求|喬幼|2018|tw|
若問|張秀卿|2018|tw|
毋通忘記我|楊哲|2018|tw|
幸福作伴|詹曼鈴|2018|tw|
我是香蕉|蕭煌奇|2017|tw|
愛你勝過我|林良歡|2018|tw|
過路情|陳百潭|2018|tw|
紅葉|蕭煌奇|2017|tw|
才知我的痛|喬幼|2018|tw|
冷酸風|陳百潭|2018|tw|
你若嘸愛我|阿吉仔|2018|tw|
回來我身邊|搖擺叔叔DJ CK、玖壹壹|2018|tw|
愛就不免驚|蕭煌奇|2017|tw|
小橋流水|陳淑萍|2018|tw|
愛珍惜|龍千玉|2017|tw|
癡情的淚|林俊吉|2018|tw|
將愛放水流|唐儷|2018|tw|
花蕊女人心|陳淑萍|2018|tw|
醉萬年|陳百潭|2018|tw|
愛情啊|詹曼鈴|2018|tw|
手心|龍千玉|2017|tw|
看乎開|唐儷|2018|tw|
無期徒刑|袁小迪|2018|tw|
情路過站|陳思安|2018|tw|
天袂辜負阮|詹雅雯|2019|tw|
女人的勇氣|唐儷|2019|tw|
愛情的酒|喬幼|2018|tw|
風中女人花|董育君|2019|tw|
五月雪|董育君|2019|tw|
過去的|李明洋|2019|tw|
一生放抹開|謝宜君|2019|tw|
愛  無卡紙|蘇宥蓉|2019|tw|
Jajambo|李千娜|2018|tw|
浪子淚|袁小迪|2019|tw|
塔提雅娜|莊振凱|2019|tw|
相逢十里亭|江志豐|2018|tw|
三生緣|楊靜|2019|tw|
感情騙子|張秀卿|2019|tw|
樹枝孤鳥 feat. 伍佰|徐佳瑩|2019|tw|
問緣份|陳淑萍|2019|tw|
等待再相見|朱海君|2018|tw|
難忘的情人|向蕙玲|2018|tw|
烏牛欄大護法|閃靈|2019|tw|
拼命的堅持|翁立友|2019|tw|
過宮星|張涵雅|2018|tw|
透秋風|陳百潭|2019|tw|
地久天長|張秀卿|2019|tw|
風雨攪相思|喬幼|2018|tw|
情緣|蔡秋鳳|2018|tw|
女人的選擇|林良歡|2018|tw|
甘願|張秀卿|2019|tw|
男子漢加油|洪榮宏|2019|tw|
醉情花|謝宜君|2020|tw|
給五十歲自己的備忘錄|流氓阿德|2019|tw|
虛情假意|唐儷|2020|tw|
夢成雙|潘佩莉|2020|tw|
敢愛敢恨|陳淑萍|2020|tw|
若有一天|李明洋|2020|tw|
田橋仔問西施|謝宜君|2020|tw|
學眉角Omega Ft. Gambler, ED Lin|臭屁嬰仔|2020|tw|
今生一段情|蔡小虎|2019|tw|
花開的時|朱海君|2019|tw|
女人的名字|楊欣樺|2020|tw|
風中淚|黃思婷|2020|tw|
鴛鴦一場戲|楊哲|2020|tw|
袂慣習|王中平|2019|tw|
舊情又綿綿|方千玉|2020|tw|
愈愛愈堅強|林良歡|2020|tw|
甜甜甜|傅薇|2020|tw|
送你到這|潘佩莉|2020|tw|
姻緣燈|唐儷|2020|tw|
咱的笑容|打倒三明治|2020|tw|
往事阿|袁小迪|2020|tw|
霧中情|陳百潭|2020|tw|
離別之夜|林俊吉|2020|tw|
全世界最亮的光|流氓阿德|2019|tw|
大不了就分手|李英宏|2020|tw|
鬥牛舞|謝金晶|2019|tw|
人生有幾年|江志豐|2020|tw|
酒女夢|陳思安|2020|tw|
燒酒斟雙杯|林姍|2020|tw|
女人的愛情|陳淑萍|2020|tw|
心頭鎖|向蕙玲|2019|tw|
佮你牽手|李婭莎|2019|tw|
思戀愛河邊|喬幼|2019|tw|
愛的Tempo|王中平|2020|tw|
一生憨一回|鄔兆邦|2021|tw|
男人酒女人淚|陳隨意|2021|tw|
故鄉置這|詹雅雯|2020|tw|
今生愛一回|陳淑萍|2021|tw|
心愛別離開|陳淑萍|2021|tw|
再見的彼端|許富凱|2020|tw|
攪擾|蕭煌奇|2021|tw|
無情的夜都市|蔡以真|2021|tw|
雨夜相思淚|董育君|2021|tw|
愛是因為你|蘇宥蓉|2021|tw|
無妳的我|張燕清|2021|tw|
星兒亮晶晶|謝金晶|2021|tw|
你哪會不識我|楊哲|2021|tw|
幸福過敏|詹雅雯|2020|tw|
讓愛飛翔|豪記之星|2021|tw|
可愛的人心愛的人|蕭煌奇|2021|tw|
九份情歌|鄔兆邦|2021|tw|
紅顏女人花|一綾|2021|tw|
Darling 來跳舞|蕭煌奇|2021|tw|
三個愛人|小熱唱 王彥之|2021|tw|
夢見蘇西|朱海君|2020|tw|
賢妻|楊哲|2021|tw|
癡心石|蔡以真|2021|tw|
雨中的煙花|謝金晶|2021|tw|
咱的緣咱的命|張燕清|2021|tw|
衝過情關|劉信明|2021|tw|
漂泊的眼淚|袁小迪|2021|tw|
紅塵一場夢|陳隨意|2021|tw|
問你敢不敢|袁小迪|2021|tw|
愛你無分寸|林良歡|2022|tw|
傷心夢|張秀卿|2022|tw|
愛情真偉大|向蕙玲|2022|tw|
天賜良緣|吳俊宏|2022|tw|
自古多情|談詩玲|2022|tw|
醉沉香|龍千玉|2022|tw|
體會|白冰冰|2022|tw|
風中玫瑰|蔡以真|2022|tw|
夢中的情歌|彭正|2022|tw|
英雄膽來陪|郭婷筠|2022|tw|
幸福乾杯|謝宜君|2022|tw|
挽月|江志豐vs.甲子慧|2022|tw|
愛作夢的貓|黃妃|2021|tw|
老公|張秀卿|2022|tw|
明知影|琳誼 Ring|2022|tw|
一生等待你|蔡以真|2022|tw|
日頭花|蔡義德|2022|tw|
一筆抹銷|張秀卿|2022|tw|
幸福滿滿|麗蓉|2022|tw|
癡心花|張秀卿|2022|tw|
夢中的思念|龍千玉|2022|tw|
愈愛心愈痛|林良歡|2022|tw|
千里共嬋娟|陳淑萍|2022|tw|
人生海波浪|魏暉倪|2022|tw|
愛著同齊飛|蔡義德|2022|tw|
戀戀難捨|郭婷筠|2022|tw|
愛受罪|謝宜君|2022|tw|
火車站|朱德寶|2022|tw|
傷心的人唱傷心的歌|袁小迪|2022|tw|
男人的背後|洪榮宏|2022|tw|
停同站|麗蓉|2022|tw|
流金歲月|龍千玉|2022|tw|
無情人我問你|謝宜君|2022|tw|
情義|彭正|2022|tw|
寫予你的批|張淨|2021|tw|
酒是咱的朋友|方千玉|2023|tw|
若是拄著落雨天|賴慧如|2023|tw|
月下姻緣|向蕙玲|2023|tw|
好歹二運|莊振凱|2023|tw|
無你的未來|羊米人 YUMMY MAN|2023|tw|
一齣愛情戲|張秀卿|2023|tw|
醉中情|陳子賢|2023|tw|
一把癡情|張秀卿|2023|tw|
真心等待你|吳俊宏|2023|tw|
舊衫|阿吉仔|2022|tw|
阮的愛人哪|陳思安|2022|tw|
真鬆勢|謝宜君|2023|tw|
愛遠走高飛|翁立友|2023|tw|
阿列克謝|張三李四|2023|tw|
還劍湖畔|楊靜|2023|tw|
雪花舞|林琇琪|2023|tw|
情長紙短|林琇琪|2023|tw|
中秋月圓情|楊哲|2023|tw|
冬天一把火|洪榮宏|2023|tw|
雙腳踏雙船|謝宜君|2023|tw|
我是女王|張秀卿|2023|tw|
思念放袂記|謝宜君|2023|tw|
愛過的朋友啊|曾昱嘉|2023|tw|
護國山|閃靈|2023|tw|
我的寶貝|洪榮宏|2023|tw|
布袋港之戀|方千玉|2023|tw|
食菜的刀|曹雅雯|2022|tw|
早慢的代誌|詹雅雯|2023|tw|
憐朱安|蔡秋鳳|2022|tw|
啉啦啉啦 feat. Matzka瑪斯卡|林俊逸|2023|tw|
我的憂愁|翁立友|2023|tw|
一生為你來等待|蔡佳麟|2023|tw|
回魂|曹雅雯|2022|tw|
甘露|蔡佳麟|2023|tw|
思念暝|麗蓉|2023|tw|
勉強的愛|陳思安|2022|tw|
情花夢|林姍|2023|tw|
牡丹情|唐儷|2023|tw|
穩穩地走|朱康|2024|tw|
聽槍聲|荒山亮|2024|tw|
運將的後照鏡|許富凱|2023|tw|
油桐花之戀|林姍|2024|tw|
感情旅途|林琇琪|2024|tw|
桃花舞春風|陳淑萍|2024|tw|
緣淺如冰|陳淑萍|2024|tw|
三八兄弟|小春Kenzy|2023|tw|
七夕情|葉諾帆|2024|tw|
舊情再綿綿|陳隨意|2024|tw|
烏貓|林美秀|2024|tw|
愛有罪|謝宜君|2024|tw|
東港溫王爺|柯大堡|2024|tw|
情歌唱祙透|翁立友|2024|tw|
若無你佇阮身邊|曾瑋中|2024|tw|
江湖路|血肉果汁機|2024|tw|
猜謎|黃妃|2023|tw|
為愛求天|林姍|2024|tw|
請你放袂記|翁立友|2024|tw|
軟心|麗小花|2023|tw|
幸福甘甜|翁立友|2024|tw|
來世做情人|翁立友|2024|tw|
月光燈塔|張秀卿|2024|tw|
傷一半|郭婷筠|2024|tw|
一雙箸|洪榮宏|2024|tw|
好歹攏是命|阿吉仔|2024|tw|
今後怎樣活|陳思安|2024|tw|
愛到失去記憶|麗蓉|2024|tw|
比你卡幸福|林姍|2024|tw|
我喜歡你|唐儷|2024|tw|
幸福為我留|廖婉君|2024|tw|
City Lights|謝青燁|2024|tw|
完美人生|蔡佳麟|2024|tw|
情海無崁蓋|張秀卿|2024|tw|
四季雨|楊哲|2024|tw|
中正路口分東西|黃新皓|2025|tw|
大風|吳美琳|2025|tw|
情深緣盡|王瑞霞|2025|tw|
演歌|詹雅雯|2024|tw|
勇敢向前衝|翁立友|2025|tw|
過暝的相思|王瑞霞|2025|tw|
九級龍捲風|彭正|2025|tw|
若是我回頭來牽你的手|李千娜|2025|tw|
圓缺|鄭宜農|2025|tw|
牽我|鄭宜農|2025|tw|
心心相連|謝宜君|2025|tw|
AJ兄擱愛你一次|AJ哥|2025|tw|
一八六六七|張秀卿|2025|tw|
戀戀琵琶聲|謝宜君|2025|tw|
思念已經滇|麗小花|2024|tw|
女人也有夢|林琇琪|2025|tw|
掌上明珠|翁立友|2025|tw|
胭脂馬拄到關老爺|李千娜|2025|tw|
我毋對|詹雅雯|2024|tw|
你尚好膽|張秀卿|2025|tw|
幾落冬|黃妃|2024|tw|
莎喲娜拉心愛的再會啦|歐巴尚青|2025|tw|
望月想你彼一暝|江志豐|2025|tw|
心換心|柯俊傑|2025|tw|
讓步|張秀卿|2025|tw|
青花姐仔|黃妃|2024|tw|
姊啊|蕭煌奇|2025|tw|
只有孤單陪伴我|李千娜|2025|tw|
浴火鳳凰|楊靜|2025|tw|
真正有Sunny|黃路梓茵|2025|tw|
手中棋|翁立友|2025|tw|
傷心的城市|葉諾帆|2025|tw|
愛情研究院|李千娜|2025|tw|
花有情水無意|陳淑萍|2024|tw|
一眼千年|柯俊傑|2025|tw|
前世我欠你|陳淑萍|2026|tw|
愛你袂孤單|葉諾帆|2026|tw|
無你的情歌|曾瑋中|2026|tw|
大富大貴|鄭喻升|2026|tw|
五月二十一彼暗暝|李科賜|2026|tw|
紅桃姐姐|大芭 安苡葳|2026|tw|
慢開的花蕊|許富凱|2026|tw|
愛在黃昏時|張秀卿|2026|tw|
好額 Hó-gia̍h|林吟蔚|2026|tw|
Need your body|健志|2025|tw|
為你疼心肝|黃新皓|2026|tw|
人生青紅燈|白吉勝|2026|tw|
陪你到老|吳申梅|2026|tw|
雨傘下|劉家榮|2025|tw|
今生緣未盡|鄔兆邦|2026|tw|
失戀雨袂停|郭婷筠|2026|tw|
有情人 佗一位|吳美琳|2026|tw|
青春就是現此時|一隻阿圓|2026|tw|
貪戀你的心|廖婉君|2026|tw|
感情十字路|廖婉君|2026|tw|
一見鍾情|翁立友|2026|tw|
無情花|麗小花|2025|tw|
鹹圓仔湯|鄺澤東|2026|tw|
合適|沈雅雯|2026|tw|
同甘共苦|沈建豪|2026|tw|
查埔人的喙 騙人的鬼|賴慧如|2026|tw|
粉紅轎影千里行-白沙屯拱天宮媽祖徒步聖行曲|黃子宇|2026|tw|
心刻盤|劉家榮|2025|tw|
離岸|陳謙文|2026|tw|
一生情願|林姍|2026|tw|
愛甲心無留|謝宜君|2026|tw|
千里共明月|陳淑萍|2026|tw|
祝你馬到成功|龍千玉|2026|tw|
一杯茶|蘇明淵|2026|tw|
感情你無愛讓我過|楊哲|2026|tw|
憑啥物|大芭 安苡葳|2026|tw|
長恨曲|翁立友|2026|tw|
酒甕破|賴慧如|2026|tw|
惜惜|荒山亮|2026|tw|
另一個童話|鄧紫棋|2018|zh|
就這樣|李榮浩|2017|zh|
走到飛|熊仔、大支、呂士軒、ØZI、吳卓源、Barry|2017|zh|
聊傷|畢書盡|2018|zh|
你會在哪呢|蕭敬騰|2018|zh|
凡人|蕭秉治|2018|zh|
飆高速 BIAOGAOSU|頑童MJ116|2017|zh|
沒那麼脆弱|李玉璽|2018|zh|
我依然是我|王笠人|2018|zh|
幸褔路上|蔡依林|2017|zh|
脫罪 ACQUITTAL|頑童MJ116|2017|zh|
因為曾經愛過|Ariel Tsai|2018|zh|
耳朵|李榮浩|2018|zh|
王牌冤家|李榮浩|2018|zh|
什麼什麼|蔡依林|2017|zh|
風衣|孫燕姿|2017|zh|
眉飛色舞PLUS|鄭秀文、八三夭|2017|zh|
恐怖情人|玖壹壹|2018|zh|
一愛難求|徐佳瑩|2018|zh|
早應該|李毓芬|2018|zh|
一樣的是|李佳薇|2018|zh|
Black Out|ØZI|2018|zh|
如果我是你|邱鋒澤|2018|zh|
王妃 2.0|蕭敬騰|2018|zh|
當每顆星星 阿信版|五月天 阿信|2018|zh|
No Play|高爾宣|2019|zh|
遺書|蔡健雅|2018|zh|
心跳的證明|劉人語|2019|zh|
我們不像我們|丁噹|2019|zh|
一半人生|五月天 阿信|2019|zh|
直到我遇見了你|李友廷|2019|zh|
你朝我的方向走來|馬念先、9m88|2019|zh|
天亮請睜眼|陳零九、邱鋒澤|2019|zh|
Old Me|高爾宣|2019|zh|
流浪狗|黃明志|2019|zh|
愛的羅曼死|蔡依林|2018|zh|
紅衣女孩|蔡依林|2018|zh|
Coconut Tree|CHING G SQUAD|2019|zh|
一千個晚安|方烱彬|2019|zh|
Benz Booty|高爾宣|2019|zh|
毒蘋果|鄧紫棋|2018|zh|
#敢 有色眼光|高爾宣 OSN|2019|zh|
何妨|家家|2019|zh|
Watermelon|CHING G SQUAD|2019|zh|
羅志祥|羅志祥|2019|zh|
Follow You|瘦子E.SO|2020|zh|
刪拾|楊丞琳|2019|zh|
全放空 feat. 鼓鼓 呂思緯|文慧如|2020|zh|
迷人的危險|蔡黃汝|2020|zh|
不敢聽的歌|李千娜|2020|zh|
幸福藏在哪裡|鄭沐晴|2019|zh|
Don’t Wanna Lie|派偉俊|2020|zh|
像是一顆星星|楊丞琳|2020|zh|
希望你回來|TRASH|2019|zh|
時間的輪|陳忻玥|2020|zh|
Things Things Things|吳卓源|2019|zh|
Am I Who I Am|陳忻玥|2020|zh|
偽裝|李友廷|2019|zh|
有一種悲傷叫蠢蛋|八三夭|2019|zh|
女士優先|老莫 ILL MO|2020|zh|
Better|吳卓源|2020|zh|
節日快樂|楊丞琳|2019|zh|
你存在|梁文音|2020|zh|
逃|孫盛希|2019|zh|
星星|陳零九|2020|zh|
Tides|Dizzy Dizzo|2021|zh|
用破碎的心修好破碎的心|持修|2021|zh|
小心翻閱|孫盛希|2021|zh|
甘蔗掰掰|艾薇|2021|zh|
與海無關|告五人|2020|zh|
你好嗎|魏嘉瑩|2021|zh|
絕美|艾薇|2021|zh|
跟自己對話|李千娜|2020|zh|
要怎麼告訴你我多喜歡|魏嘉瑩|2021|zh|
淪陷|王靖雯|2021|zh|
無間鳥|童雲晞|2021|zh|
抱一抱一下|八三夭|2021|zh|
遺失的靈魂|陳勢安|2021|zh|
我常常想起你|棉花糖|2021|zh|
請你嫁給我|韋禮安|2020|zh|
郵票|陳芳語|2020|zh|
Bring you to life|木曜4超玩|2021|zh|
迷失幻境|IN-K、王忻辰|2020|zh|
最後一秒鐘|九澤CP|2021|zh|
假如我是你|九九|2021|zh|
Don't Be Afraid|文慧如|2021|zh|
Amazing|瘦子E.SO|2022|zh|
聊聊天|A-Lin|2022|zh|
顛倒世界|八三夭|2021|zh|
Hold Me Tight|陳忻玥、張粹方|2022|zh|
Fake|Juice Boy|2022|zh|
來不及的告白|柏霖PoLin|2022|zh|
我反芻著你留下的寂寞|理想混蛋|2021|zh|
自己來|宇宙人|2022|zh|
長大了以後|琳誼 Ring|2021|zh|
妳是我寶貝ㄟ|王ADEN|2022|zh|
11|黃禮格|2021|zh|
不如我們今天見|品冠|2022|zh|
不想你了|陳零九、婁峻碩|2022|zh|
分手吧-滾石40 滾石撞樂隊 40團拚經典|孫盛希|2021|zh|
Married To The Game|瘦子E.SO|2022|zh|
Mr. ME|麋先生|2022|zh|
不完美不後悔|魏嘉瑩|2022|zh|
末日將至|戴愛玲|2022|zh|
第一千零一顆流星|Ariel Tsai|2022|zh|
一直都在|韋禮安|2023|zh|
Someday, Somewhere|蔡依林|2023|zh|
離別總是那麼突然|張惠妹|2023|zh|
雪 Distance|Capper|2023|zh|
真心話|李浩瑋|2023|zh|
都是浪漫害的|麋先生|2023|zh|
也許是愛情|李榮浩|2022|zh|
可不可以別做他的情人|蕭秉治|2023|zh|
Fire Fighter|FEniX|2022|zh|
不愛自己了|Marz23|2023|zh|
Purple Days|Ozone|2023|zh|
小缺點|陳芳語|2023|zh|
Song About Life|九九|2023|zh|
塔莉亞|U:NUS|2023|zh|
修理偶|U:NUS|2023|zh|
Take Me|高爾宣|2022|zh|
咖啡+交換餘生|林俊傑|2023|zh|
查無此心|A-Lin|2023|zh|
餘人節快樂|施語庭|2023|zh|
不介意|鶴|2022|zh|
O.A.O.|Ozone|2022|zh|
短痛不如長痛|梁文音|2024|zh|
青春要用幾行詩來寫|周興哲|2024|zh|
知己 feat. 九澤CP|動力火車|2024|zh|
最最靠近愛情的那天|Ozone|2024|zh|
非你莫屬|晨悠CHENYO|2024|zh|
就說你想說的|告五人|2024|zh|
慣老闆|J.Sheon|2024|zh|
A-TOWN|U:NUS|2023|zh|
Running Running Running|Ozone|2024|zh|
不愛自己現在的樣子|徐若瑄|2024|zh|
催眠|動力火車|2024|zh|
World Top|Ozone|2024|zh|
如果愛忘了|en王翊恩|2024|zh|
破風|陳勢安|2024|zh|
分手信|高翔、AuZTIN、LCY呂植宇|2024|zh|
SEX TAPE|ØZI、落日飛車|2024|zh|
誰之後沒走|徐暐翔|2024|zh|
Goodbye|TRASH|2024|zh|
把手給我|Energy|2024|zh|
1個不小心|Shawn尚融|2024|zh|
過期的記憶|Bettii 杯緹|2024|zh|
The Guide|U:NUS|2023|zh|
心還是熱的|晨悠CHENYO|2024|zh|
你在哪裡|宇宙人|2024|zh|
有點愛|羅志祥|2023|zh|
嘿，凌晨三點還醒著的人|貝克小姐Miss Bac.|2023|zh|
隔著螢幕想念你|派偉俊|2025|zh|
High 5|Energy|2025|zh|
左轉燈|派偉俊|2025|zh|
十二月的天|Ozone|2024|zh|
光陰副本|林俊傑|2024|zh|
無名的人|張韶涵|2025|zh|
如果你還愛著他|張若凡|2024|zh|
可以是朋友|丁噹|2025|zh|
It's About Time|頑童MJ116|2025|zh|
跟自己說再見|畢書盡|2025|zh|
去你的再見|AuZTIN|2025|zh|
我不配快樂|魏嘉瑩|2025|zh|
去飛翔|麋先生|2025|zh|
傷心不行嗎|張若凡|2025|zh|
癒合|告五人|2025|zh|
Here We Are|頑童MJ116|2025|zh|
Pillow|蔡依林|2025|zh|
到底我算什麼|麋先生|2024|zh|
你不必無時無刻維持完美的笑容|魏嘉瑩|2025|zh|
不簡單的歌|Marz23|2025|zh|
嗨到臉紅紅|U:NUS|2025|zh|
超人披風|GX|2025|zh|
我的i|周湯豪|2025|zh|
可惜嗎|張若凡|2025|zh|
鬆餅|AuZTIN、高胥崴|2025|zh|
You Should Know My Name|C.Y蔡承祐|2025|zh|
花季|陳芳語|2025|zh|
我已不是那個誰|ANDY王崇睿|2025|zh|
沒開成的花|徐暐翔|2025|zh|
`;
