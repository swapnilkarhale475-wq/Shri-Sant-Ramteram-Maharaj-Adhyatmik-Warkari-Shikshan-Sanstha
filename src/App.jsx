@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Tiro+Devanagari+Marathi:wght@400&display=swap');
:root {
  --saffron:#F28C00; --maroon:#A51F2B; --cream:#FFF8E8; --gold:#D4A017;
  --ink:#30241f; --muted:#75665f; --line:#eadbc7; --white:#fff;
  font-family:'Noto Sans Devanagari','Segoe UI',sans-serif;color:var(--ink);background:var(--white);
  font-synthesis:none;text-rendering:optimizeLegibility;
}
*{box-sizing:border-box} html{scroll-behavior:smooth} body{margin:0;min-width:320px} button,input,textarea,select{font:inherit} button,a{cursor:pointer} a{text-decoration:none;color:inherit} img{max-width:100%}
.container{width:min(1180px,calc(100% - 40px));margin:auto}.site-shell{min-height:100vh}.topbar{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);box-shadow:0 1px 0 var(--line);backdrop-filter:blur(12px)}
.announcement{height:34px;background:var(--maroon);color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13px}
.nav-wrap{height:82px;display:flex;align-items:center;gap:20px}.brand{display:flex;align-items:center;gap:11px;min-width:290px}.brand-mark{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;flex:none;background:linear-gradient(145deg,var(--gold),var(--saffron));color:#fff;font-family:'Tiro Devanagari Marathi',serif;font-size:29px;border:3px solid #fff4d6;box-shadow:0 4px 18px #a51f2b22}.brand strong,.brand span{display:block}.brand strong{font-size:15px;line-height:1.25}.brand span{font-size:11px;color:var(--muted);margin-top:3px}.nav-links{display:flex;align-items:center;justify-content:flex-end;gap:16px;flex:1}.nav-links a{font-size:14px;font-weight:600;padding:28px 0;border-bottom:3px solid transparent}.nav-links a.active{color:var(--maroon);border-bottom-color:var(--saffron)}.language-button,.menu-button{border:1px solid var(--line);background:#fff;color:var(--maroon);border-radius:999px;display:flex;align-items:center;gap:6px;padding:8px 12px;font-weight:700}.menu-button{display:none}
.brand-logo{width:48px;height:48px;object-fit:contain;flex:none;border-radius:50%;border:2px solid #fff4d6;background:#fff;box-shadow:0 4px 18px #a51f2b22}
.hero-section{position:relative;overflow:hidden;background:linear-gradient(110deg,#fffaf0 0%,#fff8e8 58%,#f7e0bc 100%);min-height:570px}.hero-pattern{position:absolute;inset:0;opacity:.15;background-image:radial-gradient(circle at 1px 1px,var(--gold) 1px,transparent 0);background-size:26px 26px}.hero-grid{position:relative;display:grid;grid-template-columns:1.08fr .92fr;align-items:center;min-height:570px}.hero-copy{padding:56px 30px 56px 0}.eyebrow{display:inline-flex;color:var(--maroon);font-weight:800;text-transform:uppercase;letter-spacing:.12em;font-size:12px}.hero-copy h1{font-family:'Tiro Devanagari Marathi',serif;font-size:62px;line-height:1.12;margin:18px 0 20px;letter-spacing:-1px}.hero-copy h1 em{color:var(--maroon);font-style:normal}.hero-copy>p{max-width:620px;font-size:20px;line-height:1.75;color:#63544c}.hero-actions{display:flex;gap:12px;margin-top:30px}.btn{min-height:48px;border-radius:7px;padding:12px 20px;border:1px solid transparent;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:800;transition:.2s}.btn.primary{background:var(--maroon);color:#fff;box-shadow:0 10px 24px #a51f2b24}.btn.primary:hover{background:#871825;transform:translateY(-2px)}.btn.outline{border-color:var(--maroon);color:var(--maroon);background:#fff}.hero-visual{position:relative;height:440px}.visual-frame{position:absolute;inset:36px 0 36px 30px;border:1px solid #d4a01766;border-radius:210px 210px 24px 24px;padding:14px;background:#fff9eb;box-shadow:0 30px 70px #7c351c1c}.temple-placeholder{height:100%;border-radius:190px 190px 12px 12px;background:linear-gradient(155deg,#ead0a5,#fff3d4);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;padding:44px 36px;color:var(--maroon);border:1px solid #d4a01755}.temple-placeholder strong{margin-top:12px;font-size:22px}.temple-placeholder span{max-width:300px;margin-top:8px;color:var(--muted);font-size:13px}
.section{padding:82px 0}.cream{background:var(--cream)}.section-heading h2,.split-section h2,.prose h2{font-family:'Tiro Devanagari Marathi',serif;font-size:42px;margin:10px 0 20px}.centered{text-align:center}.highlight-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:36px}.highlight-card{border:1px solid var(--line);border-radius:12px;padding:30px;background:#fff;box-shadow:0 12px 40px #7b4d2310}.icon-box{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#fff1d7;color:var(--maroon)}.highlight-card h3{font-size:19px;margin:18px 0 8px}.highlight-card p{color:var(--muted);line-height:1.7}.split-section{display:grid;grid-template-columns:.85fr 1.15fr;gap:70px;align-items:center}.split-section>div:first-child p{color:var(--muted);line-height:1.8}.text-link{display:inline-flex;align-items:center;color:var(--maroon);font-weight:800;margin-top:12px}.feature-list{display:grid;grid-template-columns:1fr 1fr;gap:12px}.feature-list div{background:#fff;border:1px solid var(--line);border-radius:8px;padding:16px;display:flex;align-items:center;gap:10px;font-weight:700}.feature-list svg{color:var(--saffron)}
.page-hero{min-height:260px;background:linear-gradient(120deg,#fff8e8,#f4dfb8);display:flex;align-items:center;border-bottom:1px solid var(--line)}.page-hero h1{font-family:'Tiro Devanagari Marathi',serif;font-size:46px;margin:12px 0 8px}.page-hero p{color:var(--muted);font-size:17px}.prose{max-width:980px}.prose>p{font-size:18px;line-height:1.9}.info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:38px}.info-grid article{border:1px solid var(--line);padding:24px;border-radius:10px}.info-grid svg{color:var(--maroon)}.info-grid h3{margin:14px 0 8px}.info-grid p{color:var(--muted);line-height:1.7}
.course-banner{display:flex;gap:18px;align-items:center;background:var(--maroon);color:#fff;border-radius:12px;padding:26px 30px}.course-banner svg{width:44px;height:44px}.course-banner h2{margin:0}.course-banner p{margin:5px 0 0;color:#f7d9bd}.course-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:22px}.course-grid article{border:1px solid var(--line);border-radius:9px;padding:20px;min-height:120px}.course-grid span{color:var(--gold);font-weight:800}.course-grid h3{font-size:16px;margin:14px 0 0}.facility-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.facility-grid article{border:1px solid var(--line);border-radius:10px;padding:24px}.facility-grid h3{min-height:48px;font-size:17px}.facility-grid p{color:var(--muted);line-height:1.65;font-size:14px}.empty-state{text-align:center;border:1px dashed var(--line);border-radius:12px;padding:70px 20px}.empty-state svg{color:var(--gold);width:42px;height:42px}.empty-state h2{margin:16px 0 8px}.empty-state p{color:var(--muted)}
.form-layout{display:grid;grid-template-columns:.75fr 1.25fr;gap:24px}.info-card,.form-card{border:1px solid var(--line);border-radius:12px;padding:32px;background:#fff}.info-card{background:var(--cream)}.info-card h2,.form-card h2{margin:0 0 18px;font-size:24px}.info-card ol{padding-left:22px}.info-card li{margin:12px 0;line-height:1.7}.notice-box{border-left:4px solid var(--saffron);background:#fff;padding:16px;margin-top:24px;line-height:1.7}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.form-grid label{font-size:14px;font-weight:700}.form-grid label.full{grid-column:1/-1}.form-grid input,.form-grid textarea{display:block;width:100%;border:1px solid #d9cdbb;border-radius:7px;padding:11px 12px;margin-top:7px;background:#fff}.form-grid input:focus,.form-grid textarea:focus{outline:2px solid #f28c0033;border-color:var(--saffron)}.form-card>.btn{margin-top:18px}.form-status{margin-top:14px;border-radius:7px;background:#fff4d6;border:1px solid #edca82;padding:12px;line-height:1.6}.fee-card{max-width:760px;margin:auto;border:1px solid var(--line);border-radius:14px;padding:44px;text-align:center}.fee-card>span{color:var(--muted)}.fee-card>strong{display:block;color:var(--maroon);font-size:58px;margin:8px 0 24px}.installments{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-radius:10px}.installments article{padding:22px}.installments article+article{border-left:1px solid var(--line)}.installments small,.installments b{display:block}.installments b{font-size:24px;margin-top:6px}.fee-card>p{line-height:1.7;color:var(--muted);margin:24px 0}.info-card p{display:flex;align-items:flex-start;gap:8px;line-height:1.7}.contact-actions{display:flex;gap:10px;margin:20px 0}.maps-link{display:inline-flex;align-items:center;color:var(--maroon);font-weight:800}
footer{background:#40151a;color:#fff;padding-top:54px}.footer-grid{display:grid;grid-template-columns:1.5fr .75fr .9fr;gap:50px;padding-bottom:45px}.footer-brand{display:flex;align-items:center;gap:12px}.footer-brand strong{max-width:350px}.footer-grid p{color:#dac9c5;line-height:1.7}.footer-grid h3{color:#f5bd61;margin-top:4px}.footer-grid div>a{display:flex;align-items:center;gap:8px;margin:9px 0;color:#dac9c5}.footer-bottom{border-top:1px solid #ffffff18;min-height:58px;display:flex;align-items:center;justify-content:space-between;padding:0 max(20px,calc((100% - 1180px)/2));font-size:13px;color:#dac9c5}.footer-bottom span:last-child{display:flex;align-items:center;gap:6px}.whatsapp-float{position:fixed;right:18px;bottom:18px;z-index:45;height:52px;border-radius:30px;background:#1fa855;color:#fff;display:flex;align-items:center;gap:8px;padding:0 16px;box-shadow:0 10px 30px #1fa85555;font-weight:800}
.admin-login{min-height:100vh;display:grid;place-items:center;background:linear-gradient(145deg,var(--cream),#f1d6aa)}.admin-login .form-card{width:min(430px,calc(100% - 30px));text-align:center}.admin-login .brand-mark{margin:0 auto}.admin-login h1{font-size:28px;margin:14px 0 4px}.admin-login p{color:var(--muted);margin:0 0 20px}.admin-login label{text-align:left}.admin-login input{width:100%;border:1px solid var(--line);border-radius:7px;padding:11px;margin:7px 0 14px}.admin-login .btn{width:100%}.admin-shell{min-height:100vh;display:grid;grid-template-columns:250px 1fr;background:#faf8f4}.admin-shell aside{background:#3f171b;color:#fff;padding:20px;display:flex;flex-direction:column}.admin-brand{display:flex;align-items:center;gap:10px;padding:5px 0 24px}.admin-brand .brand-mark{width:42px;height:42px}.admin-shell aside nav{display:flex;flex-direction:column}.admin-shell aside nav button{border:0;background:transparent;color:#decac6;text-align:left;padding:10px 12px;border-radius:6px;text-transform:capitalize}.admin-shell aside nav button.active{background:#fff1d7;color:var(--maroon);font-weight:800}.logout{margin-top:auto;border:1px solid #ffffff33;background:transparent;color:#fff;border-radius:6px;padding:10px}.admin-shell main{min-width:0}.admin-shell main header{height:82px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;padding:0 32px}.admin-shell main header h1{margin:2px 0;text-transform:capitalize}.admin-shell main header span{color:var(--muted);font-size:13px}.admin-content{padding:32px}.stat-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.stat-grid article{background:#fff;border:1px solid var(--line);border-radius:9px;padding:22px}.stat-grid strong,.stat-grid span{display:block}.stat-grid strong{font-size:34px;color:var(--maroon)}.stat-grid span{color:var(--muted);margin-top:8px}.manager{background:#fff;border:1px solid var(--line);border-radius:10px;padding:22px}.manager-head{display:flex;justify-content:space-between;align-items:center}.manager-head h2{text-transform:capitalize}.manager-head span{color:var(--muted)}.records{display:grid;gap:10px}.records article{border:1px solid var(--line);border-radius:8px;padding:14px;display:flex;flex-wrap:wrap;gap:12px}.records article>div{min-width:140px}.records small,.records span{display:block}.records small{color:var(--muted);text-transform:uppercase;font-size:10px}.records select{margin-left:auto;border:1px solid var(--line);border-radius:6px;padding:6px}.loading{text-align:center;padding:80px}
@media(max-width:1100px){.nav-wrap{height:auto;min-height:82px}.nav-links{position:absolute;left:20px;right:20px;top:116px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px;display:none;box-shadow:0 18px 45px #3d241322}.nav-links.open{display:grid}.nav-links a{padding:10px}.brand{margin-right:auto}.menu-button{display:flex}.hero-grid{grid-template-columns:1fr 0.8fr}.hero-copy h1{font-size:48px}.course-grid{grid-template-columns:repeat(3,1fr)}.facility-grid{grid-template-columns:repeat(2,1fr)}.stat-grid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:760px){.container{width:min(100% - 28px,1180px)}.announcement{font-size:11px}.nav-wrap{height:72px}.brand{min-width:0}.brand-mark{width:42px;height:42px}.brand strong{font-size:12px}.brand span{font-size:9px}.language-button{padding:7px}.nav-links{top:106px}.hero-section,.hero-grid{min-height:auto}.hero-grid{grid-template-columns:1fr}.hero-copy{padding:48px 0 28px}.hero-copy h1{font-size:39px}.hero-copy>p{font-size:17px}.hero-actions{flex-wrap:wrap}.hero-visual{height:320px}.visual-frame{inset:12px 20px 24px}.section{padding:58px 0}.section-heading h2,.split-section h2,.prose h2{font-size:34px}.highlight-grid,.info-grid,.split-section,.form-layout,.footer-grid{grid-template-columns:1fr}.highlight-grid{gap:12px}.split-section{gap:30px}.feature-list{grid-template-columns:1fr}.page-hero{min-height:220px}.page-hero h1{font-size:36px}.course-grid{grid-template-columns:1fr 1fr}.facility-grid{grid-template-columns:1fr}.form-grid{grid-template-columns:1fr}.form-grid label.full{grid-column:auto}.form-layout{gap:14px}.info-card,.form-card{padding:22px}.fee-card{padding:28px 18px}.fee-card>strong{font-size:44px}.installments{grid-template-columns:1fr}.installments article+article{border-left:0;border-top:1px solid var(--line)}.footer-grid{gap:28px}.footer-bottom{padding:14px 20px;gap:8px;flex-direction:column}.whatsapp-float span{display:none}.whatsapp-float{width:52px;padding:0;justify-content:center}.admin-shell{grid-template-columns:1fr}.admin-shell aside{position:sticky;top:0;z-index:20;min-height:auto;padding:10px;display:block}.admin-brand{display:none}.admin-shell aside nav{flex-direction:row;overflow:auto}.admin-shell aside nav button{white-space:nowrap}.logout{position:absolute;right:10px;top:10px}.admin-content{padding:18px}.admin-shell main header{height:70px;padding:0 18px}.stat-grid{grid-template-columns:1fr 1fr}.manager-head{align-items:flex-start}.manager-head span{display:none}}

.shorts-gallery{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(170px,210px);gap:14px;overflow-x:auto;padding:10px 2px 18px;scroll-snap-type:x mandatory}.short-card{min-height:280px;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:#fff;scroll-snap-align:start}.short-card img{width:100%;height:230px;object-fit:cover}.short-card strong{display:block;padding:12px;font-size:14px}.short-placeholder{height:230px;display:grid;place-items:center;background:#f4dfb8;color:var(--maroon);font-weight:800}.profile-grid,.gallery-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.profile-card,.gallery-grid article{border:1px solid var(--line);border-radius:10px;overflow:hidden;padding-bottom:14px}.profile-card img,.gallery-grid article img{width:100%;height:230px;object-fit:cover}.profile-card h3,.profile-card p,.profile-card small,.gallery-grid h3,.gallery-grid small{display:block;margin:10px 14px 0}.profile-card p{color:var(--muted)}.gallery-grid small{color:var(--muted)}.admin-record-form{border-top:1px solid var(--line);margin-top:18px;padding-top:18px}.admin-record-form .form-grid select{display:block;width:100%;border:1px solid #d9cdbb;border-radius:7px;padding:11px;margin-top:7px}.admin-record-form label input[type="checkbox"]{width:auto;display:inline-block;margin-left:10px}.upload-control img{display:block;width:160px;height:110px;object-fit:cover;border-radius:8px;margin-top:10px}.admin-record-list article{align-items:center}.admin-record-list .btn{margin-left:auto}.btn.danger{border:1px solid #b42318;background:#fff;color:#b42318;border-radius:7px;padding:9px 12px}.footer-grid{grid-template-columns:1.5fr .75fr .9fr .7fr}
@media(max-width:760px){.profile-grid,.gallery-grid{grid-template-columns:1fr 1fr}.profile-card img,.gallery-grid article img{height:180px}.footer-grid{grid-template-columns:1fr}.admin-record-list .btn{margin-left:0}}

.dashboard-card{width:100%;text-align:left;color:inherit;font:inherit;cursor:pointer}.dashboard-card:hover,.dashboard-card:focus-visible{border-color:var(--saffron);box-shadow:0 8px 22px #7b4d2314}.dashboard-card:focus-visible,.admin-shell button:focus-visible,.admin-record-form input:focus-visible,.admin-record-form select:focus-visible,.admin-record-form textarea:focus-visible{outline:3px solid #f28c0066;outline-offset:2px}.form-status.error{background:#fff0ee;border-color:#e8aaa4;color:#8f1b15}.admin-login .form-status{margin-top:14px}.admin-record-form .upload-control{margin-top:8px}.upload-control input[type=file]{padding:8px}.upload-control small{display:block;color:var(--muted);font-weight:400;margin-top:6px}.upload-control img{width:min(100%,240px);height:150px;object-fit:cover}.upload-progress{display:flex;align-items:center;gap:10px;margin-top:10px}.upload-progress progress{width:min(100%,280px);height:18px;accent-color:var(--maroon)}.record-preview{width:72px;height:60px;object-fit:cover;border-radius:6px}.video-preview{display:block;width:min(100%,400px);max-height:300px;margin-top:10px;border-radius:8px}.admin-record-list article .btn{min-height:44px}.manager-head .btn{min-height:48px}.notice-list{display:grid;gap:16px}.notice-list article{padding:22px;border:1px solid var(--line);border-radius:10px;background:#fff}.notice-list h2{margin:0 0 10px;color:var(--maroon);font-size:21px}.notice-list p{margin:0;color:var(--muted);line-height:1.75}.gallery-grid article .text-link{margin:10px 14px 0}.admin-content>.form-status{margin:0 0 18px}
.logo-manager-preview{display:block;width:min(100%,260px);height:180px;object-fit:contain;margin:20px 0;padding:12px;border:1px solid var(--line);border-radius:10px;background:#fff}.logo-manager-form{display:grid;justify-items:start;gap:12px;margin-top:20px}.logo-manager-form label{display:grid;gap:8px;font-weight:700}.logo-manager-form input[type=file]{max-width:100%;padding:8px;border:1px solid var(--line);border-radius:7px}.logo-manager-form p{margin:0;color:var(--muted);line-height:1.65}
@media(max-width:760px){.dashboard-card{min-height:112px}.manager{padding:16px}.admin-record-list article{align-items:flex-start}.record-preview{width:64px;height:54px}.admin-record-list article>div{flex:1 1 120px}.admin-record-list article .btn{flex:1 1 calc(50% - 8px)}.upload-control input[type=file]{max-width:100%}}

.site-shell{overflow-x:clip}
.temple-placeholder.has-photo{position:relative;overflow:hidden;padding:0;border:0}
.hero-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hero-photo-caption{position:absolute;inset:auto 0 0;padding:38px 18px 16px;background:linear-gradient(transparent,#26130dcc);color:#fff;font-weight:800;text-align:left}
.home-intro{padding:60px 0 52px}
.home-intro-inner{max-width:850px;text-align:center}
.home-intro-inner h2{font-family:'Tiro Devanagari Marathi',serif;font-size:clamp(28px,4vw,40px);line-height:1.35;color:var(--maroon);margin:12px 0}
.home-intro-inner p{font-size:18px;line-height:1.8;color:var(--muted);margin:0 auto}
.home-intro-inner .text-link{margin-top:16px}
.feature-list div>span{display:grid;gap:4px;min-width:0}
.feature-list div>span strong{line-height:1.5}
.feature-list div>span small{color:var(--muted);font-size:13px;font-weight:400;line-height:1.55}
.section-heading-row{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:24px}
.section-heading-row .section-heading h2{margin-bottom:0}
.gallery-filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}
.filter-chip{min-height:42px;padding:8px 14px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--ink);font-weight:700;transition:background .18s ease,color .18s ease,border-color .18s ease}
.filter-chip:hover,.filter-chip.active{background:var(--maroon);border-color:var(--maroon);color:#fff}
.home-gallery-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.home-gallery-card{position:relative;display:block;width:100%;aspect-ratio:4/3;padding:0;overflow:hidden;border:1px solid var(--line);border-radius:12px;background:#f4dfb8;text-align:left}
.home-gallery-card img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .35s ease}
.home-gallery-card:hover img,.home-gallery-card:focus-visible img{transform:scale(1.045)}
.home-gallery-card>span{position:absolute;inset:auto 0 0;padding:34px 14px 12px;color:#fff;font-weight:800;background:linear-gradient(transparent,#20130fc9)}
.home-empty-state{min-height:150px;display:grid;place-content:center;justify-items:center;gap:10px;padding:24px;border:1px dashed var(--line);border-radius:12px;color:var(--muted);text-align:center}
.home-empty-state svg{color:var(--gold)}
.home-empty-state p,.home-section-note{margin:0;line-height:1.7;color:var(--muted)}
.home-data-error{margin:14px 0 0;color:#8f1b15;font-size:13px}
.home-course-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.home-course-grid article{min-width:0;min-height:145px;padding:20px;border:1px solid var(--line);border-radius:11px;background:#fff;box-shadow:0 8px 24px #7b4d230a}
.home-course-grid article>span{color:var(--gold);font-weight:800}
.home-course-grid h3{margin:12px 0 6px;color:var(--maroon);font-size:17px}
.home-course-grid p{margin:0;color:var(--muted);font-size:14px;line-height:1.65}
.home-profile-sections{display:grid;grid-template-columns:1fr 1fr;gap:42px}
.home-profile-sections>div{min-width:0}
.home-profile-sections .section-heading-row{align-items:center;margin-bottom:18px}
.home-profile-sections .section-heading h2{font-size:32px}
.home-people-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.home-person-card{min-width:0;overflow:hidden;padding-bottom:12px;border:1px solid var(--line);border-radius:10px;background:#fff}
.home-person-card img{display:block;width:100%;height:150px;object-fit:cover;background:#f4dfb8}
.home-person-card h3,.home-person-card p,.home-person-card small{display:block;margin:10px 11px 0}
.home-person-card h3{font-size:15px;line-height:1.5}
.home-person-card p,.home-person-card small{color:var(--muted);font-size:13px;line-height:1.55}
.home-event-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.home-event-card{overflow:hidden;border:1px solid var(--line);border-radius:12px;background:#fff}
.home-event-card>img{display:block;width:100%;height:190px;object-fit:cover;background:#f4dfb8}
.home-event-card>div{padding:16px}
.home-event-card small,.home-video-caption small{color:var(--maroon);font-weight:800}
.home-event-card h3{margin:7px 0;font-size:18px}
.home-event-card p{margin:0;color:var(--muted);line-height:1.65;font-size:14px}
.home-video-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.home-video-card{min-width:0;padding:0;overflow:hidden;border:1px solid var(--line);border-radius:12px;background:#fff;text-align:left;transition:transform .2s ease,box-shadow .2s ease}
.home-video-card:hover{transform:translateY(-3px);box-shadow:0 12px 28px #7b4d2314}
.home-video-card>img,.home-video-placeholder{display:grid;width:100%;height:190px;object-fit:cover;background:linear-gradient(145deg,#fff1d7,#f4dfb8);color:var(--maroon);place-items:center}
.home-video-caption{display:grid;gap:7px;padding:14px}
.home-video-caption strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.home-video-caption>span{display:flex;align-items:center;gap:6px;color:var(--maroon);font-weight:800}
.home-social-links{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:22px}
.home-social-links strong{margin-right:4px}
.home-social-links a,.video-widget-socials a{padding:8px 12px;border:1px solid var(--line);border-radius:999px;color:var(--maroon);font-weight:700}
.home-social-links a:hover,.video-widget-socials a:hover{background:var(--cream)}
.home-contact-section{background:var(--cream)}
.home-contact{display:grid;grid-template-columns:1.2fr .8fr;align-items:center;gap:32px;padding:34px;border:1px solid var(--line);border-radius:16px;background:#fff}
.home-contact h2{font-family:'Tiro Devanagari Marathi',serif;font-size:clamp(28px,4vw,38px);line-height:1.35;margin:10px 0 18px}
.home-contact p{display:flex;align-items:center;gap:10px;color:var(--muted);line-height:1.7}
.home-contact p svg{flex:none;color:var(--maroon)}
.home-contact-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.home-contact-actions .text-link{width:100%}
.video-widget{position:fixed;right:18px;bottom:82px;z-index:46;display:grid;justify-items:end;gap:12px}
.video-widget-toggle{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 17px;border:0;border-radius:999px;background:var(--maroon);color:#fff;box-shadow:0 10px 28px #40151a40;font-weight:800}
.video-widget-toggle:hover{background:#871825}
.video-widget-panel{width:min(350px,calc(100vw - 28px));max-height:min(62vh,440px);overflow:auto;border:1px solid var(--line);border-radius:14px;background:#fff;box-shadow:0 18px 50px #30131038}
.video-widget-heading,.video-player-heading{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;background:#fff;border-bottom:1px solid var(--line)}
.video-widget-close,.media-modal-close{display:grid;place-items:center;flex:none;width:40px;height:40px;border:0;border-radius:50%;background:#fff1d7;color:var(--maroon)}
.video-widget-list{display:grid;padding:8px}
.video-widget-item{display:flex;align-items:center;gap:11px;padding:12px 10px;border:0;border-bottom:1px solid #f1e8dc;background:#fff;color:var(--maroon);text-align:left}
.video-widget-item:last-child{border-bottom:0}
.video-widget-item>span{display:grid;min-width:0;gap:3px}
.video-widget-item strong{overflow:hidden;color:var(--ink);text-overflow:ellipsis;white-space:nowrap}
.video-widget-item small{color:var(--muted);text-transform:capitalize}
.video-widget-empty{padding:6px 16px;color:var(--muted)}
.video-widget-socials{display:flex;flex-wrap:wrap;gap:8px;padding:12px 14px 16px;border-top:1px solid var(--line)}
.video-widget-socials a{text-transform:capitalize}
.video-player-overlay,.image-lightbox{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:20px;background:#170d0de8}
.video-player-dialog{width:min(900px,100%);overflow:hidden;border-radius:14px;background:#fff;box-shadow:0 24px 80px #0008}
.video-player-heading{position:static}
.video-player-dialog iframe{display:block;width:100%;aspect-ratio:16/9;border:0;background:#160e0e}
.video-external-link{min-height:240px;display:grid;place-content:center;justify-items:center;gap:12px;padding:24px;text-align:center}
.video-external-link p{color:var(--muted)}
.image-lightbox{grid-template-rows:auto minmax(0,1fr) auto;gap:12px}
.image-lightbox .media-modal-close{justify-self:end}
.image-lightbox img{max-width:min(100%,1100px);max-height:calc(100vh - 130px);object-fit:contain;border-radius:8px}
.image-lightbox p{margin:0;color:#fff;text-align:center;font-weight:700}
@media(max-width:1100px){.home-gallery-grid,.home-course-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.home-profile-sections{gap:26px}.home-people-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.home-intro{padding:46px 0}.home-intro-inner p{font-size:16px}.section-heading-row{align-items:flex-start}.section-heading-row>.btn{flex:none;min-height:42px;padding:9px 11px;font-size:13px}.home-gallery-grid,.home-course-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}.gallery-filters{gap:7px}.filter-chip{min-height:40px;padding:7px 11px;font-size:13px}.home-profile-sections,.home-event-grid,.home-video-grid,.home-contact{grid-template-columns:1fr}.home-profile-sections{gap:38px}.home-people-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.home-person-card img{height:170px}.home-event-card>img,.home-video-card>img,.home-video-placeholder{height:180px}.home-contact{padding:23px;gap:14px}.home-contact-actions{align-items:stretch}.home-contact-actions .btn{flex:1 1 100%}.video-widget{right:14px;bottom:82px}.video-widget-panel{max-height:58vh}.video-player-overlay,.image-lightbox{padding:12px}.video-player-dialog iframe{aspect-ratio:16/10}}
@media(max-width:380px){.section-heading-row{flex-direction:column;align-items:flex-start}.home-gallery-grid{gap:8px}.home-gallery-card>span{padding:28px 9px 9px;font-size:13px}.home-person-card img{height:140px}}
@media(prefers-reduced-motion:reduce){.home-gallery-card img,.home-video-card,.filter-chip{transition:none}}

.hero-visual{display:grid;place-items:center}
.hero-institution-image{display:block;width:min(100%,410px);aspect-ratio:1/1;padding:8px;border:1px solid #d4a01766;border-radius:22px;background:#fff;box-shadow:0 24px 56px #7c351c24}
.hero-institution-image img{display:block;width:100%;height:100%;object-fit:contain}
.hero-institution-image:focus-visible{outline:3px solid var(--saffron);outline-offset:4px}
@media(max-width:760px){.hero-institution-image{width:min(100%,310px)}}
.home-gallery-slideshow{position:relative;width:min(100%,900px);margin:0 auto;overflow:hidden;border:1px solid var(--line);border-radius:14px;background:#20130f;box-shadow:0 14px 38px #7b4d2314}
.home-gallery-slide{width:100%;height:min(58vw,520px);min-height:280px;animation:gallery-fade .55s ease}
.home-gallery-slide button{display:block;width:100%;height:100%;padding:0;border:0;background:#20130f}
.home-gallery-slide img{display:block;width:100%;height:100%;object-fit:contain}
.home-gallery-slide-caption{position:absolute;inset:auto 0 0;padding:54px 70px 18px;color:#fff;font-weight:800;text-align:center;background:linear-gradient(transparent,#20130fe6);pointer-events:none}
.home-gallery-arrow{position:absolute;top:50%;z-index:2;width:46px;height:46px;display:grid;place-items:center;transform:translateY(-50%);border:1px solid #ffffff55;border-radius:50%;background:#20130fb8;color:#fff;box-shadow:0 8px 24px #0004}
.home-gallery-arrow.previous{left:14px}.home-gallery-arrow.next{right:14px}
.home-gallery-arrow:focus-visible,.home-gallery-dots button:focus-visible{outline:3px solid var(--saffron);outline-offset:3px}
.home-gallery-dots{position:absolute;z-index:3;left:50%;bottom:12px;display:flex;gap:7px;transform:translateX(-50%)}
.home-gallery-dots button{width:9px;height:9px;padding:0;border:1px solid #fff;border-radius:50%;background:#ffffff55}
.home-gallery-dots button.active{width:24px;border-radius:999px;background:#fff}
@keyframes gallery-fade{from{opacity:.25}to{opacity:1}}
@media(max-width:760px){
  .brand-logo{width:42px;height:42px}
  .nav-wrap{gap:8px}
  .brand{gap:8px;flex:1 1 auto;align-items:center}
  .brand>div{min-width:0}
  .brand strong,.brand span{max-width:160px;white-space:normal}
  .menu-button,.language-button{flex:none}
  .home-gallery-slide{height:64vw;min-height:220px}
  .home-gallery-arrow{width:40px;height:40px}
  .home-gallery-arrow.previous{left:8px}.home-gallery-arrow.next{right:8px}
  .home-gallery-slide-caption{padding:42px 54px 14px;font-size:14px}
}
@media(max-width:380px){
  .brand strong{max-width:190px}
  .brand span{max-width:190px}
  .language-button{padding:7px 8px}
  .home-gallery-slide{min-height:200px}
}
@media(prefers-reduced-motion:reduce){.home-gallery-slide{animation:none}}
