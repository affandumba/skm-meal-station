import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def shell(active, title, body, desc, loader=True):
    links = [("index.html","Home"),("menu.html","Menu"),("about.html","About"),("contact.html","Contact")]
    nav = "".join(f'<li><a href="{h}"{" class=active" if h==active else ""}>{t}</a></li>' for h,t in links)
    L = '''<div id="loader" aria-hidden="true"><div class="in"><img src="images/logo.png" alt=""><b>SKM Meal Station</b><div class="bar"><i></i></div></div></div>''' if active=="index.html" else ""
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | SKM Meal Station</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#14173A">
<link rel="icon" href="images/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,800;1,9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
{L}
<div id="progress"></div>
<div class="cursor"></div><div class="cursor-dot"></div>
<header class="site">
  <div class="container nav">
    <a class="brand" href="index.html">
      <img src="images/logo.png" alt="SKM Meal Station logo">
      <span><b>SKM Meal Station</b><small>The Ultimate Soul Food</small></span>
    </a>
    <nav id="nav" aria-label="Main"><ul>{nav}</ul></nav>
    <div class="tools">
      <button class="icon-btn" id="themeBtn" aria-label="Toggle night mode">🌙</button>
      <button class="icon-btn" id="trayBtn" aria-label="Open pre-order tray">🛒<span class="badge" id="trayBadge">0</span></button>
      <button class="icon-btn menu-btn" id="menuBtn" aria-label="Toggle menu" aria-expanded="false">☰</button>
    </div>
  </div>
</header>

<div id="scrim"></div>
<aside id="tray" aria-label="Pre-order tray">
  <header><h3>Your tray</h3><button class="icon-btn" id="trayClose" aria-label="Close tray" style="background:var(--surface-2);color:var(--head)">✕</button></header>
  <div id="trayList"></div>
  <footer>
    <input id="trayName" placeholder="Your name" autocomplete="name">
    <input id="trayRoom" placeholder="Room / block">
    <button class="btn" id="traySend" type="button">Send order on WhatsApp</button>
    <button class="link-btn" id="trayClear" type="button">Clear tray</button>
  </footer>
</aside>
<div id="toast" role="status" aria-live="polite"></div>
<button id="toTop" aria-label="Back to top">↑</button>

<main>
{body}
</main>

<footer class="site">
  <div class="container">
    <div class="cols">
      <div><h4>SKM Meal Station</h4><p>The Ultimate Soul Food, served at the PES University Boys Hostel, Ring Road, Bengaluru.</p></div>
      <div><h4>Explore</h4><a href="index.html">Home</a><a href="menu.html">Menu</a><a href="about.html">About</a><a href="contact.html">Contact</a></div>
      <div><h4>Hours</h4><p>Every day<br>9:00 AM – 11:00 PM<br>Later during exams</p></div>
    </div>
    <div class="big" aria-hidden="true">SKM</div>
    <div class="copy">Student project for Web Development · Built with the owner's permission · &copy; <span id="year"></span></div>
  </div>
</footer>
<script src="js/vendor/gsap.min.js"></script>
<script src="js/vendor/ScrollTrigger.min.js"></script>
<script src="js/vendor/lenis.min.js"></script>
<script src="js/script.js"></script>
</body>
</html>
'''

def head(h1, p):
    return f'''<div class="page-head">
  <div class="blob b1" style="opacity:.35"></div><div class="blob b2" style="opacity:.3"></div><div class="grain"></div>
  <div class="container"><span class="eyebrow" style="color:var(--orange-l)">SKM Meal Station</span><h1>{h1}</h1><p>{p}</p></div>
</div>'''

marq = "".join(f"<span>{x}</span>" for x in ["Maggi","Rolls","Sandwiches","Bread Omelette","Peri Peri Noodles","Peri Peri Fries","Puffs","Donuts","Cream Buns","Chips","Biscuits","Gems","Ice Creams","Softies","Cold Drinks","Cup Noodles"])
cats = [
 ("g1","🍜","Maggi &amp; Noodles","Maggi, peri peri noodles and cup noodles for the 2 AM study session.","Maggi & Noodles"),
 ("g2","🌯","Rolls &amp; Sandwiches","Rolls, sandwiches and bread omelette, made fresh.","Rolls & Sandwiches"),
 ("g3","🍟","Fries &amp; Chips","Peri peri fries and your favourite chips.","Fries & Chips"),
 ("g4","🥐","Bakery","Puffs, donuts and soft cream buns.","Bakery"),
 ("g5","🍫","Chocolates &amp; Biscuits","Gems chocolate, biscuits and jams.","Chocolates & Biscuits"),
 ("g6","🍦","Ice Creams &amp; Softies","Ice creams and softies to beat the heat.","Ice Creams & Softies"),
 ("g7","🥤","Cold Drinks","Chilled cold drinks, always ready.","Cold Drinks"),
]
catHtml = "".join(f'<a class="cat {g}" href="menu.html?cat={q.replace("&","%26").replace(" ","%20")}" data-reveal><span class="em">{e}</span><h3>{t}</h3><p>{d}</p><span class="go">Explore →</span></a>' for g,e,t,d,q in cats)

home = f'''
<section class="hero">
  <div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="grain"></div>
  <div class="container grid">
    <div>
      <div class="status" id="status"><i class="dot"></i><span>Checking hours…</span></div>
      <h1>Hot bites &amp; cold treats, <em>right in your hostel.</em></h1>
      <p class="lead">From steaming Maggi and rolls to ice creams and Gems chocolate, SKM Meal Station keeps the hostel fed from morning till late night, and even later during exams.</p>
      <div class="cta">
        <a class="btn" href="menu.html">Explore the menu →</a>
        <a class="btn ghost" href="contact.html">Pre-order / enquire</a>
      </div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="plate"></div>
      <img class="logo" src="images/logo.png" alt="">
      <span class="float" style="top:2%;left:12%">🍜</span>
      <span class="float" style="top:8%;right:2%">🍩</span>
      <span class="float" style="top:44%;left:-6%">🍟</span>
      <span class="float" style="bottom:12%;left:8%">🍦</span>
      <span class="float" style="bottom:2%;right:14%">🌯</span>
      <span class="float" style="top:46%;right:-6%">🍫</span>
    </div>
  </div>
  <div class="scroll-hint">Scroll<i></i></div>
</section>

<div class="marquee" aria-hidden="true"><div class="track">{marq}{marq}</div></div>

<section>
  <div class="container">
    <div class="split">
      <div data-reveal>
        <span class="eyebrow">The counter</span>
        <h2 style="margin:.8rem 0 1rem">A small counter that never lets you go hungry.</h2>
        <p class="lead">Two people run SKM Meal Station in shifts, so students can grab something hot, sweet or cold from the start of the day until late night. Exam week? The shutters stay up longer.</p>
        <div class="cta" style="margin-top:1.8rem"><a class="btn dark" href="about.html">Our story →</a></div>
      </div>
      <div class="photo" data-reveal style="aspect-ratio:4/3"><img src="images/sign.jpg" alt="SKM Meal Station signboard above the counter"></div>
    </div>
    <div class="stats">
      <div class="stat" data-reveal><b data-stat="items" data-count="0">0</b><span>Items on the menu</span></div>
      <div class="stat" data-reveal><b data-stat="cats" data-count="0">0</b><span>Food categories</span></div>
      <div class="stat" data-reveal><b data-count="14" data-suffix="h">0</b><span>Open every day</span></div>
      <div class="stat" data-reveal><b data-count="2">0</b><span>People on shift</span></div>
    </div>
  </div>
</section>

<section style="background:var(--surface-2)">
  <div class="container">
    <div class="sec-head">
      <div data-reveal><span class="eyebrow">What we serve</span><h2 style="margin-top:.8rem">Pick your craving</h2></div>
      <a class="btn dark" href="menu.html" data-reveal>Full menu →</a>
    </div>
    <div class="cats" id="catGrid"></div>
  </div>
</section>

<section>
  <div class="container">
    <div style="text-align:center" data-reveal><span class="eyebrow">A day at SKM</span><h2 style="margin-top:.8rem">From first bell to last bite</h2></div>
    <div class="timeline">
      <div class="rail"></div><div class="fill"></div>
      <div class="t-item"><time>9:00 AM</time><h3>Shutters up</h3><p>The counter opens and the first Maggi of the day hits the pan.</p></div>
      <div class="t-item"><time>MIDDAY</time><h3>Between-class bites</h3><p>Rolls, sandwiches and bread omelettes for quick refuels.</p></div>
      <div class="t-item"><time>EVENING</time><h3>Treat o'clock</h3><p>Ice creams, softies, puffs, donuts and cream buns after a long day.</p></div>
      <div class="t-item"><time>NIGHT</time><h3>Late-night fuel</h3><p>Peri peri fries and noodles, cup noodles and cold drinks for the night owls.</p></div>
      <div class="t-item"><time>11:00 PM+</time><h3>Closing time (later in exams)</h3><p>Timings stretch during exam weeks, because revision runs late.</p></div>
    </div>
  </div>
</section>

<section class="night">
  <div class="stars" aria-hidden="true">{"<i></i>"*40}</div>
  <div class="container" style="position:relative">
    <span class="moon" aria-hidden="true">🌙</span>
    <h2 data-reveal>Exam week? We've got you.</h2>
    <p class="lead" data-reveal>Build a pre-order tray from the menu and send it to the counter on WhatsApp, so your Maggi is ready when your chapter ends.</p>
    <div class="cta" style="justify-content:center" data-reveal><a class="btn" href="menu.html">Start a pre-order →</a><a class="btn ghost" href="contact.html">Ask a question</a></div>
  </div>
</section>
'''

menu = head("Our <em>Menu</em>", "Filter by category, search for a favourite and add items to your pre-order tray.") + '''
<section style="padding-top:3rem">
  <div class="container">
    <div class="toolbar">
      <div class="filters" id="filters" role="group" aria-label="Menu categories"></div>
      <input class="search" id="search" type="search" placeholder="🔍 Search e.g. Maggi, donuts…" aria-label="Search the menu">
    </div>
    <div class="items" id="items" aria-live="polite"></div>
    <p class="empty" id="empty">😕 No items match your search. Try another word.</p>
    <p class="note">💡 Tap <b>+ Add</b> to build your tray, then open the 🛒 and send it to the counter on WhatsApp. Prices and daily availability can change, so please check at the counter.</p>
  </div>
</section>
'''

about = head("About <em>SKM</em>", "The Ultimate Soul Food, for the people who live in the hostel.") + '''
<section>
  <div class="container split">
    <div class="photo" data-reveal style="aspect-ratio:1/1"><img src="images/sign.jpg" alt="SKM Meal Station signboard with logo and tagline"></div>
    <div data-reveal>
      <span class="eyebrow">Our story</span>
      <h2 style="margin:.8rem 0 1rem">A small counter with a big following</h2>
      <p class="lead">SKM Meal Station is the snack and meal counter at the PES University Boys Hostel on Ring Road. Two people run it in shifts so students can grab something hot, sweet or cold from the start of the day until late night.</p>
      <p class="lead" style="margin-top:1rem">From a quick Maggi between classes to peri peri fries during exams, the idea is simple: good food, close by, whenever you need it.</p>
    </div>
  </div>
</section>
<section style="background:var(--surface-2)">
  <div class="container">
    <div style="text-align:center" data-reveal><span class="eyebrow">What we stand for</span><h2 style="margin-top:.8rem">Made for hostel life</h2></div>
    <div class="values">
      <div class="value" data-reveal><div class="ico">🔥</div><h3>Hot &amp; fresh</h3><p>Maggi, rolls, sandwiches and omelettes made on the spot.</p></div>
      <div class="value" data-reveal><div class="ico">⏰</div><h3>Always nearby</h3><p>No leaving the hostel. Open from 9 AM to around 11 PM.</p></div>
      <div class="value" data-reveal><div class="ico">📚</div><h3>Exam-ready</h3><p>Extended hours when the books come out.</p></div>
      <div class="value" data-reveal><div class="ico">🤝</div><h3>By students, for students</h3><p>A two-person team that knows exactly what you crave.</p></div>
    </div>
  </div>
</section>
<section>
  <div class="container split">
    <div data-reveal>
      <span class="eyebrow">Opening hours</span>
      <h2 style="margin:.8rem 0 1rem">When to find us</h2>
      <table class="hours">
        <tr id="hoursToday"><td>Every day</td><td>9:00 AM – 11:00 PM</td></tr>
        <tr><td>Exam weeks</td><td>Extended hours</td></tr>
      </table>
      <p class="note">Timings can vary slightly with shifts. Please confirm at the counter.</p>
    </div>
    <div data-reveal style="text-align:center"><div style="font-size:7rem">👨‍🍳</div><p class="lead" style="margin:0 auto">Two people. Two shifts. One goal: keep the hostel happy and fed.</p></div>
  </div>
</section>
'''

contact = head("Say <em>hello</em>", "Ask a question or send a pre-order. It opens WhatsApp with your message ready to send.") + '''
<section style="padding-top:4rem">
  <div class="container contact-grid">
    <div data-reveal>
      <span class="eyebrow">Find us</span>
      <h2 style="margin:.8rem 0 0">Visit the counter</h2>
      <ul class="info-list">
        <li><div class="ic">📍</div><div><b>Location</b><span>PES University Boys Hostel, Ring Road, Bengaluru</span></div></li>
        <li><div class="ic">⏰</div><div><b>Hours</b><span>9:00 AM – 11:00 PM · longer during exams</span></div></li>
        <li><div class="ic">💬</div><div><b>WhatsApp / Call</b><span><a href="https://wa.me/918861157806" target="_blank" rel="noopener">+91 88611 57806</a> · or use the form below</span></div></li>
      </ul>
      <p class="note">Walk-ins are always welcome. Use the form to pre-order or ask about an item.</p>
    </div>
    <form class="card" id="orderForm" novalidate data-reveal>
      <div class="field"><input id="name" name="name" type="text" placeholder=" " autocomplete="name"><label for="name">Your name</label><div class="err" id="eName">Please enter your name.</div></div>
      <div class="field"><input id="room" name="room" type="text" placeholder=" "><label for="room">Room number / block</label><div class="err" id="eRoom">Please enter your room or block.</div></div>
      <div class="field"><select id="kind" name="kind"><option>Pre-order</option><option>Question about the menu</option><option>Feedback</option></select><label for="kind">What is this about?</label></div>
      <div class="field"><textarea id="message" name="message" placeholder=" "></textarea><label for="message">Message (e.g. 2 Maggi and a cold drink at 9 PM)</label><div class="err" id="eMsg">Please write a short message.</div></div>
      <button class="btn" type="submit">Send on WhatsApp →</button>
      <div class="ok" id="ok">Thanks! WhatsApp should open with your message. Just press send.</div>
    </form>
  </div>
</section>
'''
pages = {
 "index.html": shell("index.html","Home",home,"SKM Meal Station: hot snacks, bakery items, ice creams and more at the PES University Boys Hostel, Ring Road."),
 "menu.html": shell("menu.html","Menu",menu,"Full menu of SKM Meal Station: Maggi, rolls, sandwiches, puffs, donuts, ice creams, chips and more."),
 "about.html": shell("about.html","About",about,"About SKM Meal Station, the hostel snack counter at PES University Boys Hostel, Ring Road."),
 "contact.html": shell("contact.html","Contact",contact,"Contact SKM Meal Station or send a pre-order request."),
}
for f,h in pages.items(): open(f,"w",encoding="utf-8").write(h)
print("built", list(pages))
