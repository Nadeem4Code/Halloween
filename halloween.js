let select = (e) => document.querySelector(e);
let selectAll = (e) => document.querySelectorAll(e);

const body = select("body"),
  moon = select("#moon"),
  moon1 = select("#moon1").getAttribute("d"),
  ditherMap = select("#dither #map"),
  stage = select("#stage"),
  edwardB = select("#edwardB"),
  kimTint = select("#kimTint"),
  forestBg = select("#forestBg"),
  forestFg = select("#forestFg"),
  forestFg2 = select("#forestFg2"),
  houseBg = select("#houseBg"),
  houseFg = select("#houseFg"),
  houseTrees = select("#houseTrees");

(listOfChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"),
  (text1Array = [
    "a film by",
    "starring",
    "starring",
    "with",
    "with",
    "with",
    "with",
    "special guest star",
  ]),
  (text2Array = [
    "Tim Burton",
    "Johnny Depp",
    "Winona Ryder",
    "Alan Arkin",
    "Dianne Wiest",
    "Anthony Michael Hall",
    "Kathy Baker",
    "Vincent Price",
  ]),
  (text1 = select("#text1")),
  (text2 = select("#text2"));

var textArrayCounter = -1;
let currentText1 = "";

var animBladesTl;
var forestAndHouseTl = gsap.timeline();

if (self.innerWidth > 700) {
  /* setup desktop initial stage to start positions then make visible. */

  gsap.set(stage, { scale: 0.09, transformOrigin: "50% 50%" });
  gsap.set(edwardB, { rotate: 80, transformOrigin: "50% 50%" });
  gsap.set(kimTint, { opacity: 0 });

  gsap.set(forestFg, {
    opacity: 0.75,
    transform: "translateZ(-400px) translateY(100px)",
    filter: "blur(2px)",
  });
  gsap.set(forestFg2, {
    opacity: 0.5,
    transform: "translateZ(-800px) translateY(200px)",
    filter: "blur(5px)",
  });
  gsap.set([houseTrees, houseBg, houseFg], {
    opacity: 0.75,
    filter: "blur(5px)",
    y: 70,
  });

  gsap.set("#gsapWrapper", { autoAlpha: 1 });

  animBladesTl = gsap.timeline({
    repeat: -1,
    repeatDelay: 4,
    onStart: () => {
      changeText();
    },
    onRepeat: () => {
      changeText();
    },
    defaults: { duration: 0.3, repeat: 1, yoyo: true, ease: "bounce" },
  });

  /* main desktop timeline */
  var mainTl = gsap
    .timeline({ defaults: { duration: 5, ease: "none", ease: "sine.inOut" } })
    .delay(0.5)
    .to(moon, { morphSVG: moon1 })
    .to(ditherMap, { attr: { scale: 250 }, ease: "power3.in" }, "<")
    .to(
      stage,
      { scale: 1, transformOrigin: "50% 50%", ease: "sine.inOut" },
      "<"
    )
    .add(forestAndHouseTl, 0)
    .to(kimTint, { opacity: 0.4 }, 2)

    .to(edwardB, { duration: 1, rotate: 0, ease: "sine.out" }, 6)
    .add(animBladesTl, 7.5);
} else {
  /* setup mobile initial stage to start positions then make visible. */

  gsap.set(moon, { morphSVG: moon1 });
  gsap.set(ditherMap, { attr: { scale: 250 } });
  gsap.set(stage, { scale: 0.09, transformOrigin: "50% 50%" });
  gsap.set(kimTint, { opacity: 0 });

  gsap.set(forestFg, { opacity: 0.75, filter: "blur(2px)" });
  gsap.set(forestFg2, { opacity: 0.5, filter: "blur(5px)" });
  gsap.set([houseTrees, houseBg, houseFg], {
    opacity: 0.75,
    filter: "blur(5px)",
    y: 70,
  });

  gsap.set("#gsapWrapper", { autoAlpha: 1 });

  animBladesTl = gsap.timeline({
    repeat: -1,
    repeatDelay: 4,
    onStart: () => {
      changeText();
    },
    onRepeat: () => {
      changeText();
    },
    defaults: { duration: 0.3, repeat: 1, yoyo: true, ease: "bounce" },
  });

  /* main mobile timeline */
  var mainTl = gsap
    .timeline({ defaults: { duration: 2.5, ease: "none" } })
    .delay(0.5)
    .to(
      stage,
      { scale: 1, transformOrigin: "50% 50%", ease: "sine.inOut" },
      "<"
    )
    .set(kimTint, { opacity: 0.4 })
    .set([forestBg, forestFg, forestFg2], { opacity: 0 })
    .set("#houseBgPath", { duration: 1, fill: "#e88717" })
    .set("#gsapWrapper", { autoAlpha: 1 })
    .add(animBladesTl, 2);
}

/* sub timeline - animate the forest and house. */
forestAndHouseTl
  .to([houseBg, houseFg, houseTrees], {
    duration: 4,
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  })
  .to(".htLight", { fill: "#fae141", ease: "power4.in" }, "<")
  .to(
    [forestBg, forestFg, forestFg2],
    {
      duration: 3,
      transform: "translateZ(800px) translateY(-100px)",
      transformOrigin: "100% 50%",
      filter: "blur(10px)",
      stagger: 0.15,
    },
    "<"
  )
  .to(
    [forestBg, forestFg, forestFg2],
    { duration: 1.5, opacity: 1, stagger: 0.15 },
    "<"
  )
  .to(
    [forestBg, forestFg, forestFg2],
    { duration: 1.5, opacity: 0, stagger: 0.5 },
    1.5
  )
  .to("#houseBgPath", { duration: 1, fill: "#e88717" }, 5);

/* sub timeline - animate the scissor blades. */
animBladesTl
  .to("#scissors1a", { morphSVG: "#scissors1aV2" })
  .to("#scissors1b", { morphSVG: "#scissors1bV2" }, "<")
  .to("#scissors2a", { morphSVG: "#scissors2aV2" }, "<")
  .to("#scissors2b", { morphSVG: "#scissors2bV2" }, "<");

function changeText() {
  textArrayCounter++;
  if (textArrayCounter >= text1Array.length) textArrayCounter = 0;

  if (text1Array[textArrayCounter] != currentText1) {
    currentText1 = text1Array[textArrayCounter];
    gsap
      .timeline({
        defaults: {
          duration: 1.5,
          chars: listOfChars,
          speed: 0.1,
          rightToLeft: true,
        },
      })
      .delay(0.5)
      .to(text1, { scrambleText: text1Array[textArrayCounter] })
      .to(text2, { scrambleText: text2Array[textArrayCounter] }, 0.5);
  } else {
    gsap
      .timeline({
        defaults: {
          duration: 1.5,
          chars: listOfChars,
          speed: 0.1,
          rightToLeft: true,
        },
      })
      .delay(0.5)
      .to(text2, { scrambleText: text2Array[textArrayCounter] });
  }
}
