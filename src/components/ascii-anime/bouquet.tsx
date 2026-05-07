"use client";

import React, { useEffect, useRef, useState } from "react";

const FPS = 30;
const FRAMES = [
	"                                                                                                                                  \n                                                                                                                                  \n                                                                                                                                  \n                                                                                                                                  \n                                                                                                                                  \n                                                                                                                                  \n                                                                                                                                  \n                                                                                                                                  \n                                                                                                                                  \n                                            :   !|Zkoam}                                                                          \n                                    :I O   {})uUnxunXmwww        {L{mYUfxcY                                                       \n                                  (jJ0L)L0qZkob#bwnjxvYLZ.   pwwUJpz0XqJUzUJ0j                                                    \n                                  ]hJWdncYXcaWhMWkaXYQOmmO0whkmZCkZpdqOL0mUJC0                                                    \n                       fn(){]}}}>0ZbXa*OkcnqUChbb&ddOmwpohLJ%&*&#bamwwbwZmwL0Z;                                                   \n                     `nUYrx}}][t-rrhCXJzLqpoaqd#M#mJJQOpqbqZWMWM&*okpppwZ0qobmt                                                   \n                  vzZjn|(11|]+i+Jj}{|)CnjvXzqYQ*qZ0CUJwQUvzUk#*#MMWkbqmwZwUmmzc                                                   \n                 uf(uvj1?+-1+<>{?----?/fttcYUpmWwLLLYCXunCJ0b*h**#MhqmZqQJJXJLn                                                   \n                 Cjxn/1]~>x)r!l_?_Z[_}+_UXZtx|cZwXzXcnvfbCQwQmqdkhwppaqZOOOLLLdqdX                                                \n                 !,}rj}-i>i}n+l:+<ap-<<<>vn){|/jY)ff(jf(wmCQLJ0wpbqmqOwZ0JCLkddkbpkp                                              \n               jnr([]]+!!>{i_ii<~I})f/!lll]--([}X[|[t)1)XUzzUXJ0wqwqOwZOLLhdpdao*omj                                              \n             `/t1(]_<l;Il;:IiI,^`]ii+?]~iC<(~[t{1OadUmt]xucczLJCmqqqqOQq**a*a#*ahpdmJU0~[:                                        \n :!:II'      )(1-_+>;:l!I;I,l>i,``'>lIIlll>X>+t--x0OkdpwqpmduYZwmZmLCbbhbbkbkhhaaobbdqQXv)}I                                      \n  ^i;l:'I^,   ^({?~i;,^^`:,^,,`.l;'.,I;,`;^l_(f[|YcwZZmwmpkdqnYJXYQmOmpdbkdbdqd#LZdkw0CU&&&h#                                     \n    i>II;;        >>;,^`,`'.~lI:Il]]i;:,^;!l`;ll(/vzXYCL0ZqhbtxvXCZmOwqppbddqkbbbdbkbpboooak                                      \n     !_i~li           '`''''l. ,;;<<;,^`',;:!<:I<<]->;}c/tvqapwq00OwqppbkdabkhhwmmZZwwqwwwQ                                       \n      >~I__+  .  '         ```''.''',^^```'!,!',t[_fo80<-)1rXCOpkUCQOwhohhhkkwUzXzvnuuccdZpmwwd.                                  \n .    ^!>i~?_`  .:.,        :'...  ''..  .':,`^`+'`]<|W#~_1|juYJZqOqbbwkhWMoUCCCcvxvwbhMhaqqqqpmmmOQ0LQQ                          \n       .,-iI:_  ^,I ,        ``. .-> '.'.......;`,:;i_)W-c[[)truzCmqqkodbZhddddwCU0wqbakh*wm0OwdqwmZQ0C0                          \n        .II_'`` ^:I.^!       '+-?>  .``^.. .'.'.`:I!i?1xIi[/QmQQ*pZqppak*haooohpOwbakkh*ZqhpmmkaopwqdmmmQQ!  Y                    \n         .:>!:, '^:.` `    >_[]]' :^^'^'.'...'  . ^!!+[(z]:l>+jvz~[/xzU0khkhhobmmwqd*pqpwmbppdao#wwqpqqZ0OQq  #-                  \n      ;    l^~;  `l ''    --][l--   .:.`     ..'..''`~(t|f.Il,;lIIIII;I!r~fCLQmwwdmZmwwdwwo*Mdh#dWqm0QOdMbZ0UU8o                  \n       !    i,!l !^ ^`.` 'I~~l<-~]^I.      .'''..```^^,!I^;;'IiII>>lIl!I><~+OL#ddCmQ00wdpwWB*0oM*bpmmp*hbkdowW8%8pZ               \n        l    !:: :I ::   ^<[!+-+++ '   ^'''''...'``^^:^:iII;l;:`,i<<>~{|iii>nZ*oWqwmZZLJ0bOkk*Obpobppdbhbdk*W&W*W#8o*             \n         ;    `,;^ ':<;;:I>-lli__^   .,^`'''....''`^^^^`,;^^!,,^::,:>{(|t0il!?*&*pZQUzYYvvvuvcUQqkbbdbqqqqhopdho*o#WWU            \n          `    ,' ',>I!^l<~l,I+!;    :,^'''.....'``^``.'`^`'''^^:;;::I!!><--+]_)MkhbUXJCYzXzUJCQpahdbpqqddqhkkkaapdbj   :tq'      \n                 '^I;`I':I<',~+      ,^`..........''''''''''`Iu;,:,``^:::;I!><_-])fLQLJLJUYUYUZLZqmpdpdqpddddpwZbbpCYYQXzCQZ.     \n               .`^^l`   '`l `.        ` '`'..'....'''''''''`_<+~_^`''''``^^,,;Ii~_-[{(wwwO00JLQLqqwwqp0vwqqwwZOZqmLCQJvvfrtj|0r   \n              ...`, ''' . `                '^^,,^^^^^``'':{{+-~}+' `'...'''``^^,;I>~--{f)(xa#0CLQ00Om0OO#dwwOOOLCUUXnfnfu|XLnl    \n                .^: `'   .                       .:l,!i~f}>(:i!_1XY'  ..;:`''`'``,:l><_?{?][nhhCQLQmwCuvcUZpwOQLLLtnxt/||]'       \n                'l  ,;                        ?  .^<>!i+i>~]_+?-])(1?]!:^,. .'.'.`^:Il!<_????rmp0CL0XcXU0J0OZ0JczYu/|]Oka?        \n               `.`   I                      .<+fj~,:II;I!-zii_iJYvIi-I;^,^i  .''`.',:;lli>+-~+{cQmYznnuzXzULLZCYuxwZ0QLpZ         \n                `    `           .     .   -~;<)nv,;!<)O0)~<;fcj([[iI;I`''^'`^`, .'`,,:;l!i+><~?|uJOcrncXLu1vZQYU0md**pbOXc}      \n                     `               ..       !?)xzvr|/LLQQZ[]<nrJmf`` l;, ''.     '^^::::lli<<_]|nUjtr({{1)Ytvqq0QqpdbdkZ]       \n                        :;           .   >!  .l>-)nncUQJ00pbpYcc~>_(/mdmz``,I:l  `   ....^';lii<+-[|//(/jrnvxcfnvxnvvJbwOY        \n                  i}}{f?      :l[[})    '<    :!~-(/rcQZJLOOZwCLi_+,_l?Yv!~[,;lI;+:>''      :!ii!l!>rnrvXUJUXcujj(frfxhk}         \n           +><-{_+_}(ri1}(/}<>l:''`^,>O ~   `  I<]1/xccOqmQZwmm)c+IlI-r/x/))<:^I-<-_.  .`'`   `,IlII!_{)(((vQc|/f/)mQOci          \n       ``'`':!-~~I!ft|(rzur/z0OQOL1/+)+U    '  ,>-|juXCCCLZZmqqQxi>>-)|/vqwfuuvr];l: ^;,'`       `;!<_~<-[}?-_-?}}t               \n      'I`^>[?j!;[l^:!!<+][fxvmm1frUdJII1+t    ^;>?(rcJLQO0Q0OOc1-~][}1cfvczurf~i>?+:,:,..          ^iI-[}1)/r{                    \n       :`;,l~])[/QOX^^;l;,;!i]}-<c1jZUUjUObJ/''`^;~[/rv0QOwwOLY{t_[(tjnUL]])|xcr;~11]                 :l>1)(|j                    \n       '^'I^iI:<;I1(~`^`'.. .``:[!l!1]:~]fQpZC .'`^;>?)txcp#w0c)tfC-[{1/nut1Cnj)<<I'                 !i^Ii~xrxC                   \n    ^I;;^`^....'^}<`.  ... ``^'l'i;tO;!_<{|_vo| ..'`^;l<-[{tQI<1jz>~<+}u}frJYU}1r|~;;,'              ;.  I!+C0pv                  \n   ..''`^`,^^''.'.  .. `!^.   '~_])t-{Xpbr-!>;q .''^^,;!l<~<}wi}x[_?__~!!i~?U]{~lIll!l;,                  `i}Z##00                \n      .       .I([I`^'>i^  '   ``,;!}X(Qdk:iivU'`^^^^^,:;li>~v`<~+_---]!?|xc?]{1)j?;;;;;;:                  lfJ0mpp'              \n     `^I?!,>+(-l.;;:JI^ .` `^`_^``l-'^l~zuJCnzYQm_',:::::;I!c!^. '!li?I;`:i>ItI!IIIlIl;^`~-   ' _{uLQQOmmC!i+  _U0ZOZCj           \n:       <,'   ''I~<{:,czcz`f?;~I'';]]]?[{MZYQ(CwZ(,,,;::;Ilif <^,`^`'''.'''^,;Illi>>i!`' .,   ''''^I>+[(Obvil:                    \n  '   ..  '.      l.;Iul+>;;^``''''I>|-)<#aohXcni>!!~__:I!>[(|n u :l<``````^I!><>!iiiI,:`,,  ;.`;>[rczOzr+i]xuv^                  \n   .  ' .  .,.      ' /~l_il^''.'.^' ''`}~i;>mO';,^,;l`,;ll>rUqv  1xJlI+^^^`>:^,,:;;;;II;^'.  ,|]xXCQQbW#Q!<<0ct                  \n     ...'.  _:`.     'lrn/-;`. ..:,^' '`,,l?]^,,^`^,:;:'''^<xCI.     >)jxuv?^,^:;I!><>l!.  ! .~tvcCUqmkWWM#aw0x|                  \n          `.  . '   ``:i?>`'. ' ,``.,!i+{})Ux;>,;:::Ii>.'';{.. .'  `     .I~}t),   ^!      .  `:<{nU0dwoaamOCLt-                  \n         .       .    `'_>^.    ''`^!.   .,0f_1Il!I:,`'''`>    '  '               .              .^~_?n|cxYYj1]<                  \n                 `. .    .    .`.II,`   . -Z;!'''..'''``',:.  . `    .                             `UOU/1rt)__<^                  \n                 .'. `: '`    ''     '''  td.'^`````````^: .   ` `^:,^;                   ,       :LkC_+>+~<~i                    \n                      `'``'.    `..'''    ,:`^,^^,:!-l,:I      .  . .  .               .:     `^' :_O_+>>-l^                      \n                        ''.  .'''``':      ',:;!!i` .       '           .             ``            tz1[__                        \nl`,,^                 ..'''.'''`'                .!'       '.            `          '^            '^/)?w]?fv/zX/                  \n!:'!!;:.            ....`                       '          ,       ..'  .          .,    `,;^ `:i(n(]rj-[|xUYdcCv[+               \n  ^;ll;  .           ...`.      '^.          ,           '.                       ^'     ',^.i_)))+jOC|{/jj{}(tvrUCJr[            \n       '.'.           ..'^          :!^,:I'                     '               .`~_;..`^,^;>+_][[((trQOQQC{{})trCxcwq            \n             .        '''^`                                                    .'   .<!;:^,li<i>])/xJOLLLQUCnv/)cxn,              \n                       `'^``                                                 ``  `;,''  ''ll;:i<--}1/nzQXXztnj)1Yj/JiZuxn         \n                 ''. .'^,,,                                          .      .`     ...'^.^`^;I>+-[)()tvJvXQtvmwpdbho##Wom         \n        '..                                                               ''       ...`'.`^:I!>~?{{({|jJOpUdbdqM&dwkpa-fcv        \n                                       .'                                ', ^:^..`:^,'''.^:;Ii>+_-[{[[zUYczo#MWM#aLzo&Modt        \n                                   .`  .'`,                                l^,::'',  `i  ;:;Il><<<~<~_tnncUOrftfY#WMapa0!         \n                              '`:,`^', '  `; . ^ `                    ', .'            ', `:l+-]?_<ii-1[t/()({[|jn0ahahZ0Jd.      \n                             ';;I!l^I~ ' '  ,                   ^    ', .`'            ::. .`;l!!!!!~]_<<]++?-}((//uQLCUUXv{{{    \n                              !!!>I:!_' .                           `^ '                     .':>>>ii!>>_l<<~~_]]]{1fjt|f/){__    \n                               <~_Il>~?   '  .                     '^                l<,/t:    ..`^`,,^``,;l;I!i!I;!+?++~<<<>     \n                                i+!i+<}  .`.                      `'               ^.            ,.`:^,::::,::,,,:::Il!lli>~~     \n                                 i_:~i>.                      '   .                ?`            ''  ',:::::,,:::;ll!i>!!>(       \n                                  ;I`,,>                       .      .           -l             .. .    `::::Il>_i!lli|}(>       \n                                    '  .             .                            !'  .'           .. .^,^^,,:I~><_1uQcn          \n                                                    :i;'.l;,^;^'`               :.^^:::^`'       .....'``,,:;I!Il!>-]?<           \n                                      ,       .  .^:`.I   .;;l                    II:'  .      .''`....'^,,:;`,;i;!i_~            \n                 .                      .        ` '   ` I ^                                '''      .  ^:;:i`:Ii~^{              \n              .                              '^''`                                                  ^    ,;;::,^:<}X,             \n              .'^`^                           ,`                                                          ^;iI;!lv}xYc/[^         \n     .''^,^^^^,,, ''. .                 .                                                                   l++}fvLZOLcj)]-~      \n     ,`^'`,,,'; :.'`'`, `.^ .           .   '                                                                :]jzYCOZQCXnt{_      \n     .::;I`,;.,;,,:^,l  `.`.              .              .                                                      ]      +<         \n     ^;;IllI.i!;::``l  '.`                '                                                                                       \n     .IIi!>`i<!:;l.  :                                                                                                            \n      !!ii'lI:;  '                                           .                                                                    \n          .''                                                                                                                     \n                                                                                                                                  \n                                                                                      . ^^`^ .'..         ' .                     \n                                                                          ',,:,:'``^'^  `li>^.   .' .` .                          \n                                                                        '     '` '^``. .`.                                        \n                                                                               '^'                                                \n                                                                              '                                                   \n                                                                                                                                  \n                                                                                                                                  \n                                                                                                                                  "
];
const APPEARANCE = {
	"backgroundColor": "transparent",
	"borderRadius": 0,
	"fontFamily": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
	"fontSize": 8,
	"fontWeight": "normal",
	"fontStyle": "normal",
	"letterSpacing": 0,
	"lineHeight": 0.78,
	"showFrameCounter": false,
	"textColor": "#79A4FF",
	"textEffect": "none",
	"gifUrl": "https://i.pinimg.com/originals/80/b7/5e/80b75eb774b647c67b2efa531b57ba13.gif",
	"useColors": false,
	"textEffectThreshold": 0
};
const CHARS = " .'`^,:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

export default function L4rhBouquetOfPinkPeoniesBloomingAr5191MotionHighD261decb77bc465bB5f77a54094ad39c0() {
	const [currentFrame, setCurrentFrame] = useState(0);
	const [scale, setScale] = useState(1);
	const containerRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLPreElement>(null);

	useEffect(() => {
		let animationId: number;
		let lastTime = 0;
		const frameDuration = 1000 / FPS;

		const animate = (time: number) => {
			if (!lastTime) lastTime = time;
			const delta = time - lastTime;

			if (delta >= frameDuration) {
				setCurrentFrame((current: number) => (current + 1) % FRAMES.length);
				lastTime = time - (delta % frameDuration);
			}

			animationId = requestAnimationFrame(animate);
		};

		animationId = requestAnimationFrame(animate);
		return () => cancelAnimationFrame(animationId);
	}, []);

	useEffect(() => {
		const measure = () => {
			const container = containerRef.current;
			const content = contentRef.current;
			if (!container || !content) return;

			const availableWidth = container.clientWidth;
			const naturalWidth = content.scrollWidth;

			if (availableWidth > 0 && naturalWidth > 0 && naturalWidth > availableWidth) {
				setScale(availableWidth / naturalWidth);
			} else {
				setScale(1);
			}
		};

		measure();
		const observer = new ResizeObserver(measure);
		if (containerRef.current) observer.observe(containerRef.current);
		return () => observer.disconnect();
	}, []);

	const effect = APPEARANCE.textEffect;
	const needsStyles = effect !== "none";

	return (
		<div
			ref={containerRef}
			style={{
				backgroundColor: APPEARANCE.backgroundColor,
				borderRadius: `${APPEARANCE.borderRadius}px`,
				color: APPEARANCE.textColor,
				display: "flex",
				flexDirection: "column",
				fontFamily: APPEARANCE.fontFamily,
				overflow: "hidden",
				position: "relative",
				width: "100%",
			}}
		>
			{needsStyles && (
				<style dangerouslySetInnerHTML={{ __html: `
					@keyframes ascii-rainbow { 0% { background-position: 0%; } 100% { background-position: 200%; } }
					@keyframes ascii-burn-neon { 0%, 100% { color: #ff3300; text-shadow: 0 0 20px #ff0000, 0 0 40px #ff3300; } 50% { color: #ffffff; text-shadow: 0 0 10px #ffffff, 0 0 20px #ffaa00; } }
					@keyframes ascii-neural-pulse { 0% { filter: hue-rotate(0deg); } 50% { filter: hue-rotate(180deg); } 100% { filter: hue-rotate(360deg); } }
					.ascii-effect-video { background-image: url('https://i.pinimg.com/originals/80/b7/5e/80b75eb774b647c67b2efa531b57ba13.gif'); background-size: cover; background-clip: text; -webkit-background-clip: text; color: transparent !important; }
					.ascii-effect-gradient { background-image: linear-gradient(45deg, #ff4c4c, #b3ff4c, #4c99ff, #4cc3ff, #b34cff); background-size: 200%; background-clip: text; -webkit-background-clip: text; color: transparent !important; animation: ascii-rainbow 5s linear infinite; }
					.ascii-effect-burn { animation: ascii-burn-neon 1.5s alternate infinite ease-in-out; }
					.ascii-effect-neural { animation: ascii-neural-pulse 3s linear infinite; text-shadow: 0 0 10px rgba(0, 100, 255, 0.5), 0 0 20px rgba(0, 50, 255, 0.3); }
				` }} />
			)}

			<div style={{ transform: `scale(${scale})`, transformOrigin: "left top" }}>
				{APPEARANCE.showFrameCounter && (
					<div style={{ opacity: 0.5, fontSize: "10px", marginBottom: "8px" }}>
						Frame: {currentFrame + 1}/{FRAMES.length}
					</div>
				)}
				<pre
					ref={contentRef}
					style={{
						fontFamily: "inherit",
						fontSize: `${APPEARANCE.fontSize}px`,
						lineHeight: APPEARANCE.lineHeight,
						margin: 0,
						whiteSpace: "pre",
						...(effect === "matrix" && APPEARANCE.textEffectThreshold <= 0 ? {
							color: "#00ff00",
							textShadow: "0 0 10px #00ff00, 0 0 20px #00ff00",
						} : effect === "neon" && APPEARANCE.textEffectThreshold <= 0 ? {
							color: "#ff00ff",
							textShadow: "0 0 5px #ff00ff, 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px #ff00ff",
						} : effect === "glitch" && APPEARANCE.textEffectThreshold <= 0 ? {
							textShadow: "2px 0 0 red, -2px 0 0 blue",
						} : {}),
					}}
				>
					{(() => {
						const text = FRAMES[currentFrame];
						const threshold = APPEARANCE.textEffectThreshold;

						if (!text || effect === "none" || threshold <= 0 || !CHARS) {
							return (
								<span className={effect === "none" ? "" : `ascii-effect-${effect}`}>
									{text}
								</span>
							);
						}

						const thresholdIndex = Math.floor(CHARS.length * threshold);
						const affectedChars = CHARS.slice(thresholdIndex);
						const effectClass = `ascii-effect-${effect}`;

						const effectStyle = 
							effect === "matrix" ? { color: "#00ff00", textShadow: "0 0 10px #00ff00, 0 0 20px #00ff00" } :
							effect === "neon" ? { color: "#ff00ff", textShadow: "0 0 5px #ff00ff, 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px #ff00ff" } :
							effect === "glitch" ? { textShadow: "2px 0 0 red, -2px 0 0 blue" } :
							{};

						const result = [];
						let currentBatch = "";
						let isBatchAffected = false;

						for (let i = 0; i < text.length; i++) {
							const char = text[i];
							const isAffected = affectedChars.includes(char);

							if (isAffected !== isBatchAffected && currentBatch !== "") {
								result.push(isBatchAffected ? 
									<span key={i} className={effectClass} style={effectStyle}>{currentBatch}</span> : 
									currentBatch
								);
								currentBatch = "";
							}
							currentBatch += char;
							isBatchAffected = isAffected;
						}

						if (currentBatch !== "") {
							result.push(isBatchAffected ? 
								<span key="final" className={effectClass} style={effectStyle}>{currentBatch}</span> : 
								currentBatch
							);
						}

						return result;
					})()}
				</pre>
			</div>
		</div>
	);
}