# Keep the Ball Up (HTML5 build from rc-car-sumo-web/keep-html5) for other portals: the CrazyGames SDK loader is replaced by a small
# stand-in with the same calls (window.CrazyGames.SDK) that sends ad requests to the portal's own SDK. The live game is not touched.
# Run: python3 tools/make_ktbu.py <gd|gm|gpx> <gameId> <out.zip>   (gpx: gameId unused, pass -)
# gpx (GamePix): online mode removed (photon.js and net.js left out, Photon app id blanked), GamePix SDK v3 loaded first      (source: /home/claude/erencakmakhtc-art/rc-car-sumo-web/keep-html5)
import os, re, shutil, sys, zipfile
P, GID, Z = sys.argv[1], sys.argv[2], sys.argv[3]
SRC = '/home/claude/erencakmakhtc-art/rc-car-sumo-web/keep-html5'; OUT = f'/tmp/ktbu-{P}'
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(SRC, OUT)
p = os.path.join(OUT, 'index.html'); s = open(p, encoding='utf-8').read()
a = s.index('      (function () {\n        var crazy = false;'); b = s.index('      // oyun dosyaları paralel iner')
if P == 'gd':
    load = ('window["GD_OPTIONS"] = { gameId: "' + GID + '", onEvent: function (e) { var f = window.__pEv; if (f) f(e.name); } };\n'
            "(function (d, s, id) { var js, fjs = d.getElementsByTagName(s)[0]; if (d.getElementById(id)) return; js = d.createElement(s); js.id = id; js.src = 'https://html5.api.gamedistribution.com/main.min.js'; fjs.parentNode.insertBefore(js, fjs); }(document, 'script', 'gamedistribution-jssdk'));\n"
            "function showAd(rw) { var S = window.gdsdk; if (!S || typeof S.showAd !== 'function') return null; return S.showAd(rw ? 'rewarded' : undefined); }\n")
elif P == 'gpx':
    load = ("var muteL = [], own = false;\n"
            "function setMute(m) { SDKO.game.settings.muteAudio = m; for (var i = 0; i < muteL.length; i++) try { muteL[i](); } catch (e) {} }\n"
            "function showAd(rw) { var G = window.GamePix; if (!G || !G.ads) return null; return (rw ? G.ads.reward() : G.ads.interstitial()).then(function (r) { if (!(r && r.success)) throw r; return r; }); }\n"
            "try { window.GamePix.events.on('pause', function () { setMute(true); if (cur) { if (cur.adStarted) try { cur.adStarted(); } catch (e) {} } else { var K = window.kkPortal; if (K && !K.ad) { K.ad = 2; own = true; } } });\n"
            "  window.GamePix.events.on('resume', function () { setMute(false); if (own) { own = false; var K = window.kkPortal; if (K && K.ad === 2) K.ad = 0; } });\n"
            "  window.GamePix.soundOff = function () { setMute(true); }; window.GamePix.soundOn = function () { setMute(false); }; } catch (e) {}\n"
            "function gpx(f) { try { f(window.GamePix); } catch (e) {} }\n")
else:
    load = ('window["SDK_OPTIONS"] = { gameId: "' + GID + '", onEvent: function (a) { var f = window.__pEv; if (f) f(a.name); } };\n'
            "(function (a, b, c) { var d = a.getElementsByTagName(b)[0]; if (a.getElementById(c)) return; a = a.createElement(b); a.id = c; a.src = 'https://api.gamemonetize.com/sdk.js'; d.parentNode.insertBefore(a, d); }(document, 'script', 'gamemonetize-sdk'));\n"
            "function showAd(rw) { var S = window.sdk; if (rw || !S || typeof S.showBanner !== 'function') return null; S.showBanner(); return 'sent'; }\n")
shim = '''      // portal SDK in place of the CrazyGames one: the game keeps calling window.CrazyGames.SDK, and its ad requests go to this portal
      (function () {
        var cur = null, SDKO;
''' + load + '''
        function end(ok) { var c = cur; cur = null; if (!c) return; try { (ok ? c.adFinished : c.adError) && (ok ? c.adFinished() : c.adError()); } catch (e) {} }
        window.__pEv = function (n) { if (n === 'SDK_GAME_PAUSE') { if (cur && cur.adStarted) try { cur.adStarted(); } catch (e) {} } else if (n === 'SDK_GAME_START') end(true); };
        var noop = function () {};
        window.CrazyGames = { SDK: SDKO = {
          environment: 'local', init: function () { return Promise.resolve(); }, data: null,
          game: { settings: { muteAudio: false }, addSettingsChangeListener: P_ADDL, isInstantMultiplayer: false, gameplayStart: P_START, gameplayStop: noop, happytime: P_HAPPY },
          user: { getUser: function () { return Promise.resolve(null); }, addAuthListener: noop },
          ad: { requestAd: function (type, cb) {
            cb = cb || {}; if (cur) { try { cb.adError && cb.adError(); } catch (e) {} return; }
            cur = cb; var r = null; try { r = showAd(type === 'rewarded'); } catch (e) { r = null; }
            if (!r) { cur = null; try { cb.adError && cb.adError(); } catch (e) {} return; }
            if (r && r.then) r.then(function () { setTimeout(function () { end(true); }, 300); }, function () { end(false); });
            setTimeout(function () { if (cur === cb) end(false); }, 60000);
          } } } };
        window.kkCrazyInit = Promise.resolve();
      })();
'''
G = P == 'gpx'
shim = shim.replace('P_ADDL', "function (f) { muteL.push(f); }" if G else 'noop')
shim = shim.replace('P_START', "function () { gpx(function (G) { G.lifecycle.gameStart(); }); }" if G else 'noop')
shim = shim.replace('P_HAPPY', "function () { gpx(function (G) { G.happyMoment(); }); }" if G else 'noop')
s = s[:a] + shim + s[b:]
if P == 'gd':
    # GameDistribution asks for a midroll on every non-gameplay button between sessions (Replay, Next, Menu); its SDK caps the frequency itself,
    # so the game's own throttles are dropped and the menu / map exits ask for an ad too. Only this copy changes; the live game is untouched.
    g = os.path.join(OUT, 'game.min.js'); t = open(g, encoding='utf-8').read()
    reps = [
        ('!this.rcOnline&&Kick.Portal.Sdk&&(this.sinceAd>=2||this.adClock>150)&&Kick.Portal.Ad()', '!this.rcOnline&&Kick.Portal.Sdk&&Kick.Portal.Ad()'),
        ('Kick.Portal.Sdk&&this.mPlayed>=2&&(this.sinceAd>=2||this.adClock>150)&&Kick.Portal.Ad()', 'Kick.Portal.Sdk&&Kick.Portal.Ad()'),
        ('Kick.Portal.Sdk&&this.runs>=2&&(this.sinceAd>=3||this.adClock>150)&&Kick.Portal.Ad()', 'Kick.Portal.Sdk&&Kick.Portal.Ad()'),
        ('NextLevel:function(){this.sinceAd=this.sinceAd+1|0;Kick.Portal.Sdk&&(this.sinceAd>=2||this.adClock>150)&&Kick.Portal.Ad()', 'NextLevel:function(){this.sinceAd=this.sinceAd+1|0;Kick.Portal.Sdk&&Kick.Portal.Ad()'),
        ('if(a===Kick.Game.UiHub){Kick.Game.ArenaOn&&this.gMode!==0&&(this.QuitAskNeeded?(this.quitAsk=this.quitAsk>0?0:7,Kick.Sfx.Play("tick",.6)):(this.aOver=!1,',
         'if(a===Kick.Game.UiHub){Kick.Game.ArenaOn&&this.gMode!==0&&(this.QuitAskNeeded?(this.quitAsk=this.quitAsk>0?0:7,Kick.Sfx.Play("tick",.6)):(Kick.Portal.Sdk&&Kick.Portal.Ad(),this.aOver=!1,'),
        ('}this.OpenMap();return}if(this.state===Kick.State.Over){', '}Kick.Portal.Sdk&&Kick.Portal.Ad();this.OpenMap();return}if(this.state===Kick.State.Over){'),
        ('this.aOver&&!this.rcOnline&&(this.aOver=!1,this.RaceBegin(this.rcSeed))', 'this.aOver&&!this.rcOnline&&(Kick.Portal.Sdk&&Kick.Portal.Ad(),this.aOver=!1,this.RaceBegin(this.rcSeed))'),
        ('if(a===Kick.Game.UiTryGame){this.state===Kick.State.Over&&this.Mode===0&&this.TryGame()', 'if(a===Kick.Game.UiTryGame){this.state===Kick.State.Over&&this.Mode===0&&(Kick.Portal.Sdk&&Kick.Portal.Ad(),this.TryGame())'),
        ('if(a===Kick.Game.UiQuitYes){Kick.Game.ArenaOn&&this.gMode!==0&&(this.quitAsk=0,', 'if(a===Kick.Game.UiQuitYes){Kick.Game.ArenaOn&&this.gMode!==0&&(Kick.Portal.Sdk&&Kick.Portal.Ad(),this.quitAsk=0,'),
    ]
    for a_, b_ in reps:
        assert t.count(a_) == 1, a_[:60]
        t = t.replace(a_, b_)
    open(g, 'w', encoding='utf-8').write(t)
if P == 'gpx':
    s = s.replace("<title>Keep the Ball Up</title>", '<title>Keep the Ball Up</title>\n    <script>window.GamePixConfig = { lifecycle: "manual" };</script>\n    <script src="https://integration.gamepix.com/sdk/v3/gamepix.sdk.js"></script>', 1)
    s = s.replace("'host.js', 'photon.js', 'net.js', 'game.min.js'", "'host.js', 'game.min.js'")
    # manual lifecycle: loading progress from the file loader, loaded when the game boots
    a1 = "function bar() { fill.style.strokeDashoffset = 300 * (1 - done / list.length); }"
    assert a1 in s; s = s.replace(a1, a1[:-1] + " try { GamePix.lifecycle.loading(Math.round(100 * done / list.length)); } catch (e) {} }")
    a2 = "KH.start(); else setTimeout(wait, 20); })();"
    assert a2 in s; s = s.replace(a2, "{ KH.start(); try { GamePix.lifecycle.loaded(); } catch (e) {} } else setTimeout(wait, 20); })();")
    assert 'photon.js' not in s and 'gamepix.sdk.js' in s
    for f in ('photon.js', 'net.js'): os.remove(os.path.join(OUT, f))
    g = os.path.join(OUT, 'game.min.js'); t = open(g, encoding='utf-8').read()
    t2 = re.sub(r'this\.AppId="[0-9a-f-]{36}"', 'this.AppId=""', t); assert t2 != t
    open(g, 'w', encoding='utf-8').write(t2)
open(p, 'w', encoding='utf-8').write(s)
with zipfile.ZipFile(Z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, dirs, files in os.walk(OUT):
        dirs.sort(); rel = os.path.relpath(root, OUT)
        if rel != '.': zf.write(root, rel + '/')
        for f in sorted(files):
            fp = os.path.join(root, f); zf.write(fp, os.path.relpath(fp, OUT))
print('ok', os.path.getsize(Z))
