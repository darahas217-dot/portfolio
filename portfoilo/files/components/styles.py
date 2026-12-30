CSS = """<style>
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=DM+Sans:wght@400;700&display=swap');
header[data-testid="stHeader"]{display:none}
.stMainBlockContainer{max-width:1180px;padding:0 clamp(18px,4vw,48px) 32px}
.stMain{scroll-behavior:smooth}
.pf{font:17px/1.65 'DM Sans',sans-serif;color:#A3ADA5}
.pf h1,.pf h2,.pf h3,.pf b,.pf dt{font-family:'Bricolage Grotesque',sans-serif;color:#F2F4F1;letter-spacing:-.02em}
.pf a{color:#F2F4F1;text-decoration:none;transition:.2s}
.pf a:focus-visible{outline:2px solid #64D6A0;outline-offset:4px}
.pf nav{position:sticky;top:0;z-index:9;background:#0B0D0C;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:16px 0;border-bottom:1px solid #243029}
.pf nav div{display:flex;flex-wrap:wrap;gap:4px 20px;font-size:15px}
.pf nav a:hover,.pf .quiet{text-decoration:underline;text-underline-offset:6px;text-decoration-color:#64D6A0}
.pf header{display:grid;grid-template-columns:1.35fr 1fr;gap:32px;align-items:center;min-height:82vh;padding:40px 0}
.pf h1{font-size:clamp(48px,7.5vw,96px);line-height:.98;margin:16px 0 24px;padding:0}
.pf .label{font-size:13px;color:#64D6A0}
.pf .lead{font-size:20px;max-width:56ch}
.pf figure{margin:0}.pf img{width:100%}.pf figcaption,.pf small{font-size:13px}
.pf .status::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#64D6A0;margin-right:10px}
.pf .btn{display:inline-block;padding:11px 20px;border:1px solid #2E3D35;border-radius:4px;margin:0 12px 12px 0;overflow-wrap:anywhere}
.pf .btn:hover{border-color:#64D6A0;transform:translateY(-2px)}
.pf .solid{background:#64D6A0;color:#0B0D0C;font-weight:700}
.pf section{display:grid;grid-template-columns:1fr 2fr;gap:32px;padding:80px 0;border-top:1px solid #243029;scroll-margin-top:72px}
.pf section.wide{display:block}
.pf h2{font-size:clamp(28px,3.5vw,42px);margin:0 0 24px;padding:0;line-height:1.1}
.pf h2.big{font-size:clamp(38px,6vw,76px);max-width:14ch}
.pf dl{display:grid;grid-template-columns:150px 1fr;gap:10px 20px;margin:12px 0 32px}.pf dt,.pf dd{margin:0;padding:0}
.pf article{display:grid;grid-template-columns:1fr 1.4fr;background:#171D19;border:1px solid #243029;border-radius:8px;margin-bottom:32px;overflow:hidden}
.pf article:hover{border-color:#3E6B55}
.pf article>div{padding:32px;min-width:0}
.pf article:nth-of-type(even) .viz{order:2}
.pf .viz{background:#121715;display:flex;flex-wrap:wrap;gap:10px;align-content:center}
.pf .viz small,.pf .viz p{width:100%;margin:0}
.pf .viz i{display:block;height:10px;background:#64D6A0;margin:4px 0}
.pf .viz span{border:1px solid #2E3D35;padding:6px 12px;border-radius:99px;font-size:14px;color:#F2F4F1}
.pf .tags{font-size:14px;color:#64D6A0}
.pf footer{border-top:1px solid #243029;padding-top:24px;font-size:14px}
@media(max-width:760px){.pf header,.pf section,.pf article{grid-template-columns:1fr}.pf header{min-height:0}.pf section{padding:56px 0;gap:0;scroll-margin-top:150px}.pf article:nth-of-type(even) .viz{order:0}.pf dl{grid-template-columns:1fr;gap:2px}.pf dd{margin-bottom:12px}}
@media(prefers-reduced-motion:reduce){.stMain{scroll-behavior:auto}.pf *{transition:none!important}.pf .btn:hover{transform:none}}
#fx{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:0}
.pf{position:relative;z-index:1}
.pf canvas{display:block;width:100%;height:460px;touch-action:pan-y;cursor:grab}
.pf figcaption{font:italic 15px Cambria,Georgia,serif;text-align:center;white-space:pre-wrap}
@media(max-width:760px){.pf canvas{height:340px}}
.stMain{background:radial-gradient(60% 50% at 85% 10%,#64D6A01f,transparent),radial-gradient(50% 40% at 0% 75%,#6FE3F017,transparent),linear-gradient(#64D6A00d 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,#64D6A00d 1px,transparent 1px) 0 0/48px 48px,#0B0D0C}
.pf h1 span{display:inline-block;animation:rise .8s cubic-bezier(.2,.7,.2,1) both}
@keyframes rise{from{opacity:0;transform:translateY(.5em) rotate(3deg)}}
.pf .kw{background:linear-gradient(90deg,#64D6A0,#6FE3F0,#F2F4F1,#64D6A0) 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:700;animation:flow 6s linear infinite}
@keyframes flow{to{background-position:200% 0}}
.pf .rv{opacity:0;translate:0 28px;transition:opacity .7s,translate .7s}
.pf .rv.in{opacity:1;translate:0 0}
.pf h2::after{content:"";display:block;width:64px;height:2px;margin-top:12px;background:#64D6A0;box-shadow:0 0 10px #64D6A0;transition:width 1s .3s}
.pf h2.rv:not(.in)::after{width:0}
.pf #net{height:320px}
@media(prefers-reduced-motion:reduce){.pf h1 span,.pf .kw{animation:none}}
.pf p,.pf dd,.pf h1,.pf h2{text-shadow:0 0 10px #0B0D0C,0 0 4px #0B0D0C}.pf .kw,.pf .btn{text-shadow:none}
</style>"""
